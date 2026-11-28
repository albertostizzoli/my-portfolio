export type TabId = 'description' | 'technologies' | 'type' | 'links'

// Le 4 schede del vecchio sito, presentate come file aperti in un editor
export const projectTabs: { id: TabId; file: string }[] = [
  { id: 'description', file: 'README.md' },
  { id: 'technologies', file: 'stack.json' },
  { id: 'type', file: 'type.txt' },
  { id: 'links', file: 'links.sh' },
]
