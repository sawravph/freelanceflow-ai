const files = import.meta.glob<string>('../assets/covers/*.webp', { eager: true, query: '?url', import: 'default' });
import google from '../assets/google.png';

export const COVERS = { iyer: 'Buildings', crumb: 'Bakery', fieldnote: 'Nature', jazz: 'Music', pilot: 'Health', cafe: 'Cafe', clinic: 'Clinic', studio: 'Studio' } as const;
/** A cover by name. An uploaded picture is stored as its own data address and passes through. */
export function cover(name: string): string {
  if (!name) return '';
  if (name === 'google') return google;
  return files[`../assets/covers/${name}.webp`] ?? (name.startsWith('data:image/') ? name : files['../assets/covers/studio.webp']);
}
