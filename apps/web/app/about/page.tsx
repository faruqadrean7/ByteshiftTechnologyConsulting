export const instant = false;
import { AboutContent } from '../public-pages';
import { getPublishedPage, meta } from '@/lib/public-cms';
export async function generateMetadata() { return meta(await getPublishedPage('about','id'), 'Tentang | ByteShift Technology', 'Kenali identitas dan arah ByteShift Technology.'); }
export default function Page() { return <AboutContent locale="id" />; }
