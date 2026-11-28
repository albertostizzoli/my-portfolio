export type Lang = 'it' | 'en'

export const languages: Lang[] = ['it', 'en']

/** Nome esteso di ogni lingua, mostrato nel menu (sempre nella lingua stessa) */
export const languageNames: Record<Lang, string> = {
  it: 'Italiano',
  en: 'English',
}

/** Un valore disponibile in tutte le lingue supportate */
export type Localized<T> = Record<Lang, T>
