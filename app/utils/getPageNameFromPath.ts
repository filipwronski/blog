export function getPageNameFromPath(path: string): string {
    const pageNames: Record<string, string> = {
      '/': 'Homepage',
      '/fryzjer/': 'Fryzjer',
      '/fryzjer-warszawa/': 'Fryzjer Warszawa',
      '/fryzjer-mokotow/': 'Fryzjer Mokotów',
      '/cennik/': 'Cennik',
      '/kontakt/': 'Kontakt',
      '/kariera/': 'Kariera',
      '/nasze-prace/': 'Nasze Prace',
      '/polityka-prywatnosci/': 'Polityka Prywatności',
      '/uslugi/': 'Usługi',
      '/uslugi/strzyzenie-damskie/': 'Strzyżenie Damskie',
      '/uslugi/koloryzacja/': 'Koloryzacja',
      '/uslugi/balejaz/': 'Balayage',
      '/uslugi/modelowanie-wlosow/': 'Modelowanie Włosów',
      '/uslugi/regeneracja-wlosow/': 'Regeneracja Włosów'
    }
    
    return pageNames[path.trimEnd()] || `Page: ${path}`
  }