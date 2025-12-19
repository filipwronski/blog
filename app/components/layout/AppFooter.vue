<template>
  <AppContainer max-width="1400px">
    <footer class="footer">
      <div class="footer__wrapper">
        <div class="footer__social">
          <span class="header-1 footer__title">Znajdź nas</span>
          <a
            class="footer__social-link"
            href="https://booksy.com/pl-pl/134750_cutmakers_fryzjer_3_warszawa"
            target="_blank"
          >
            booksy
          </a>
          <a
            class="footer__social-link"
            href="https://www.instagram.com/cutmakershair/"
            target="_blank"
          >
            instagram
          </a>
        </div>

        <div class="footer__address">
          <span class="header-1 footer__title">Kontakt</span>
          <address class="text-3">
            Sandomierska 23/u7 <br>
            02-567 Warszawa, Mokotów <br>
            (wejście od ul. Rakowieckiej)
          </address>
          <br>
          <span class="text-3">
            Pon-pt: 9-20 <br>
            Sobota: 9-17
          </span>

          <NuxtLink
            class="footer__link"
            title="Polityka prywatności"
            to="/polityka-prywatnosci"
          >
            Polityka prywatności
          </NuxtLink>
        </div>

        <div class="footer__law">
          <span class="header-1 footer__title">Dane</span>
          <span class="text-3">
            Martyna Wrońska<br>
            usługi fryzjerskie<br>
          </span>
          <br>
          <span class="text-3">
            NIP: 7182117928<br>
            <br>
            REGON: 521904511
          </span>

          <NuxtLink
            class="footer__link"
            title="Fryzjer Mokotów"
            to="/fryzjer-warszawa"
          >
            Fryzjer Warszawa
          </NuxtLink>
        </div>
      </div>
    </footer>
  </AppContainer>
</template>

<script setup lang="ts">
</script>

<style lang="scss">
.footer {
  margin-bottom: 45px;
  &__title {
      margin-bottom: 1.5rem;
  }
  &__wrapper {
      margin: 0 auto;
      display: grid;
      grid-template-columns: 7fr 3fr 2fr;
      min-height: 17rem;

      @include mobile {
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
      }
  }
  &__social {
      display: flex;
      flex-direction: column;
      margin: 0;

      @include mobile {
          grid-column: 1 / 3;
          justify-content: flex-end;
      }
  }
  &__address {
      display: flex;
      flex-direction: column;
      margin: 0;
  }
  &__law {
      display: flex;
      flex-direction: column;
      margin: 0;
  }
  &__link {
      margin-top: auto;

  }
  &__social-link {
      font-family: $font-serif;
      font-size: $font-size-footer-social;
      font-weight: $font-weight-regular;
      line-height: 1.5;
      color: $dark-01;
      display: inline-block;
      margin-bottom: 1.5rem;
  }
}
</style>
