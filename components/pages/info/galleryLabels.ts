// Display helpers for /gallery. Presentation only: the API data (src, folder, name) is untouched.
// The API reports folders relative to public/gallery, so catalog images arrive as "../catalog/pharmacy/gs".

const FOLDER_WORDS: Record<string, string> = {
  gs: 'GS',
  ty: 'TY',
  vb1: 'VB1',
  vb2: 'VB2',
  vb6: 'VB6',
  usa: 'USA',
  '1-color': '1 color',
  '2-color': '2 color',
  '3-color': '3 color',
  'plastic-gs': 'Plastic GS',
  'magazine-comics': 'Magazine and comics',
  minicases: 'Mini cases',
}

/** "../catalog/pharmacy/gs" -> "Pharmacy · GS"; "gallery" -> "Gallery". */
export function galleryLabel(folder: string): string {
  const parts = folder
    .split('/')
    .filter((part) => part && part !== '..' && part !== '.' && part !== 'catalog' && part !== 'gallery')
  if (!parts.length) return 'Gallery'
  return parts
    .map((part) => FOLDER_WORDS[part] ?? part.charAt(0).toUpperCase() + part.slice(1).replace(/-/g, ' '))
    .join(' · ')
}

/** Descriptive alt text from the collection, instead of the raw file name. */
export function galleryAlt(folder: string): string {
  return `Paper bag from the ${galleryLabel(folder).split(' · ').join(' ')} collection`
}
