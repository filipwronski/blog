---
title: Jak debugować kontenery Docker bez curl, ps i tcpdump? Commando w praktyce
description: Obraz distroless albo Alpine nie ma ani curl, ani ps, ani tcpdump. Zamiast go przebudowywać, podepnij pod niego narzędzia z Commando (cmd.cat). Jedno polecenie docker run i masz diagnostykę.
date: 2026-12-11
category: DevOps
tags: ['docker', 'debugowanie', 'kontenery', 'commando', 'cmd.cat', 'devops', 'distroless']
author: Filip Wroński
image: https://placehold.co/1200x600/e8f5e9/2e7d32?text=Commando+Docker
readingTime: 6
---

Kontener na produkcji przestał odpowiadać. Wchodzisz do niego:

```bash
docker exec -it api sh
```

Shell jest. Wpisujesz `curl localhost:8080/health`. Odpowiedź brzmi: `curl: not found`. Próbujesz `ps`, `netstat`, `tcpdump`. Za każdym razem to samo.

Za brak narzędzi odpowiadają dobre praktyki. Minimalne obrazy (Alpine, distroless, `scratch`) mają mniejszą powierzchnię ataku i szybciej się pobierają, a przy awarii nie masz w nich czym zajrzeć do środka.

Zwykle ratujemy się wtedy jednym z trzech sposobów. Każdy ma swoją cenę:

- **`apk add curl` w działającym kontenerze.** Zmieniasz stan, który właśnie badasz. Po restarcie wszystko znika. W obrazach read-only albo bez managera pakietów w ogóle to nie zadziała.
- **Przebudowa obrazu z narzędziami debugowymi.** Wolne, a do tego wdrażasz coś, czego nie chcesz mieć na produkcji.
- **Własny obraz "toolbox" z całym zestawem.** Ma 400 MB, a i tak zawsze brakuje w nim jednego narzędzia.

Jest czwarta droga: nie dotykać kontenera, tylko dołączyć do niego drugi, z narzędziami.

## Commando: obraz z narzędziami, który składa się na żądanie

[Commando](https://github.com/lukaszlach/commando) generuje obrazy Dockera na żądanie. Nazwy poleceń, których potrzebujesz, wpisujesz po prostu w nazwie obrazu:

```bash
docker run -it cmd.cat/curl/tcpdump/htop
```

Dostajesz powłokę Bash z `curl`, `tcpdump` i `htop`. Obraz bazuje na Alpine, a builder stara się używać istniejących warstw. Dlatego `cmd.cat/curl/wget` i `cmd.cat/wget/curl` to ten sam obraz, a dodanie kolejnego polecenia dokłada zwykle jedną warstwę.

Wystarczy Docker. Publiczna instancja działa pod adresem `cmd.cat`.

## Sztuczka: współdzielone przestrzenie nazw

Same narzędzia nie wystarczą, bo muszą działać **w środowisku badanego kontenera**. Docker pozwala dzielić z nim przestrzeń nazw sieci i procesów.

### Sieć: sprawdź, co widzi aplikacja

```bash
docker run -d --name nginx nginx

# powłoka z narzędziami sieciowymi, w sieci kontenera nginx
docker run -it --net container:nginx cmd.cat/curl/ab/ngrep
```

Flaga `--net container:nginx` sprawia, że nowy kontener ma **ten sam stos sieciowy** co `nginx`. Dla Ciebie `localhost` to `localhost` aplikacji. Sprawdzisz, czy port odpowiada, zmierzysz wydajność przez `ab` albo podsłuchasz ruch:

```bash
docker run -it --net container:nginx cmd.cat/ngrep ngrep -d any
```

Nginx nie dostał ani jednego dodatkowego pakietu i nie został zrestartowany.

### Procesy: zobacz, co naprawdę się dzieje

```bash
docker run -d --name redis redis

docker run -it --pid container:redis cmd.cat/htop htop
```

Z `--pid container:redis` widzisz procesy kontenera Redis we własnym `htop`, razem z zużyciem CPU i pamięci. Podobnie działa `strace`, gdy trzeba zajrzeć w wywołania systemowe:

```bash
docker run -it --pid container:redis cmd.cat/strace
```

Dołączanie się `strace`'em do cudzego procesu może wymagać dodatkowych uprawnień, na przykład `--cap-add SYS_PTRACE`. Domyślny profil Dockera często je blokuje.

### Cały host naraz

Gdy problem leży gdzieś poza pojedynczym kontenerem, możesz dołączyć się do hosta:

```bash
docker run -it --net host --pid host cmd.cat/htop/ngrep
```

Kontener z `--net host --pid host` widzi wszystko, co dzieje się na maszynie, więc używaj go świadomie.

## Dwa typowe scenariusze

**"Aplikacja działa, ale nie łączy się z bazą."**

```bash
docker run -it --net container:api cmd.cat/curl/nmap/ping
```

Z perspektywy sieci aplikacji sprawdzasz: czy host bazy się rozwiązuje, czy port jest otwarty i ile trwa odpowiedź. Bez zmian w obrazie `api`.

**"Kontener zjada CPU i nie wiadomo czemu."**

```bash
docker run -it --pid container:api cmd.cat/htop/strace
```

W `htop` widzisz, który proces dominuje. W `strace` widzisz, na czym się kręci.

## Własna instancja, gdy nie możesz polegać na cudzym serwerze

Autor zaznacza wprost: publiczne `cmd.cat` stoi na jego prywatnym serwerze z ograniczonymi zasobami i **nie powinieneś na nim opierać produkcyjnych procesów**. To rozsądne ostrzeżenie. Na szczęście wystarczą trzy polecenia, żeby uruchomić własną kopię:

```bash
git clone https://github.com/lukaszlach/commando.git
cd commando
docker-compose up -d
```

Potem korzystasz z niej tak samo, tylko z innym adresem:

```bash
docker run -it localhost:5050/tcpdump
docker run -it localhost:5050/strace/php
```

Pierwsze uruchomienie buduje obraz bazowy, więc trwa dłużej. Kolejne są szybkie. Jeśli firma ma politykę "żadnych obrazów z internetu", postaw to we własnej sieci i wskaż zespołowi jeden adres.

## Na co uważać

- **Uprawnienia.** Dzielenie przestrzeni nazw daje wgląd w ruch i procesy, więc traktuj to jak dostęp administracyjny. Nie każdy w zespole powinien móc to robić na produkcji.
- **Zależność od zewnętrznego serwera.** Do ćwiczeń i diagnostyki developerskiej publiczne `cmd.cat` wystarczy. Do procedur awaryjnych użyj własnej instancji.
- **To nie zastępuje obserwowalności.** Commando pomaga w doraźnym śledztwie. Logi, metryki i tracing nadal powinny być pierwszą linią obrony.

## Podsumowanie

Przestań pakować narzędzia diagnostyczne do obrazów produkcyjnych i przestań instalować je ręcznie w działających kontenerach. Zamiast tego:

1. Wybierz narzędzia, których potrzebujesz (`curl`, `tcpdump`, `htop`, `strace`).
2. Wpisz je po ukośnikach po `cmd.cat/`.
3. Dołącz kontener z narzędziami do badanego przez `--net container:NAZWA` lub `--pid container:NAZWA`.

Obraz aplikacji zostaje czysty, a narzędzia pojawiają się dopiero wtedy, gdy ich potrzebujesz.
