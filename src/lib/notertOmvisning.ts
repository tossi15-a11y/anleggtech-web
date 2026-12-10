// Omvisningen på /notert. Skjermbildene er ekte mobilskjermbilder fra Notert med oppdiktede
// demodata (~/dev/notert-video/kilder/skjerm, menyen beskåret bort). Steg 5 er e-posteksempelet
// fra 06.12.2026 i mobilbredde. Alt skal merkes «Eksempel».

export const OMVISNING_BREDDER = [360, 540, 780] as const
// Skjermen i telefonrammen: 390 × 728 CSS-px
export const SKJERM = { bredde: 1170, hoyde: 2184 } as const

export type OmvisningSteg = {
  bilde: string
  tittel: string
  tekst: string
  alt: string
  /** Bakgrunnen øverst på skjermen, over skjermbildet */
  skjermfarge?: string
  klipp?: { mp4: string; webm: string; etikett: string }
}

export const omvisningBilde = (navn: string, bredde: number, format: 'avif' | 'webp') =>
  `/images/notert/${navn}-${bredde}.${format}`

export const OMVISNING: OmvisningSteg[] = [
  {
    bilde: 'omvisning-1-start',
    tittel: 'Start møtet',
    tekst: 'Legg telefonen på bordet og trykk «Start transkribering».',
    alt: 'Skjermbilde fra Notert på mobil: møtet «Byggemøte uke 46» med kortet «Automatisk referent» og knappen «Start transkribering». Oppdiktede demodata.',
  },
  {
    bilde: 'omvisning-2-skriver',
    tittel: 'Notert skriver mens dere snakker',
    tekst: 'Teksten kommer mens møtet pågår, og talerne merkes hver for seg. Lyden lagres ikke, bare teksten.',
    alt: 'Skjermbilde fra Notert på mobil: «Automatisk referent» transkriberer byggemøtet, og direkteteksten viser talerne T0, T1 og T2. Oppdiktede demodata.',
    klipp: {
      mp4: '/videos/notert-transkriberer.mp4',
      webm: '/videos/notert-transkriberer.webm',
      etikett:
        'Lydløst klipp fra Notert på mobil: direkteteksten fra et byggemøte skrives fortløpende, og talerne er merket T0, T1 og T2. Oppdiktede demodata.',
    },
  },
  {
    bilde: 'omvisning-3-flagg',
    tittel: 'Referatutkast med kontraktsflagg',
    tekst: 'Etter møtet merker utkastet mulige endringer, fristforlengelser og vederlagsjusteringer, med punkt i kontrakten. Du kontrollerer og avgjør.',
    alt: 'Skjermbilde fra Notert på mobil: referatutkastet med «Kontraktsflagg · 3», som er mulig vederlagsjustering, mulig fristforlengelse og mulig endring, hver med punkt i NS 8405 og knappen «Marker som løst». Oppdiktede demodata.',
  },
  {
    bilde: 'omvisning-4-oppgaver',
    tittel: 'Oppgaver og frister',
    tekst: 'Oppgavene fra møtet får ansvarlig og frist, og du krysser dem av når de er gjort.',
    alt: 'Skjermbilde fra Notert på mobil: «Oppgaver» med A-02 til A-06, hver med ansvarlig, frist og en avkrysningsboks. Oppdiktede demodata.',
  },
  {
    bilde: 'omvisning-5-epost',
    tittel: 'Referatet på e-post',
    tekst: 'Utkastet kommer på e-post etter møtet. Les det over før det sendes videre.',
    alt: 'Referatutkastet fra Notert slik det ser ut på e-post på mobil: «AI-generert arbeidsutkast», møtedato og en tabell med prosjekt, kontrakt og møteleder. Oppdiktet eksempel.',
    skjermfarge: '#f4f4f5',
  },
]

// Stemningsbildet øverst på /notert: KI-laget anleggsbrakke med et ekte skjermbilde på telefonen.
export const BRAKKE = {
  navn: 'notert-brakke',
  bredder: [480, 720, 960] as const,
  bredde: 960,
  hoyde: 1200,
  alt: 'Illustrasjon: en telefon ligger på bordet i en anleggsbrakke, ved siden av hjelm, refleksvest, kaffekopp og tegninger. Skjermen viser kontraktsflaggene i Notert og er merket «Eksempel fra appen». Bakgrunnen er KI-laget, skjermbildet er ekte med oppdiktede demodata.',
  tekst: 'Illustrasjon. Bakgrunnen er KI-laget, skjermen er et ekte skjermbilde fra Notert med oppdiktede demodata.',
} as const
