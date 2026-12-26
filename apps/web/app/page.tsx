export const instant = false;
import { HomeContent } from './public-pages';
import { getPublishedPage, meta } from '@/lib/public-cms';
export async function generateMetadata() { return meta(await getPublishedPage('home','id'), 'ByteShift Technology', 'Arah dan pendekatan ByteShift Technology terhadap teknologi digital.'); }
export default function Page() { return <HomeContent locale="id" />; }
