export const instant = false;
import { ContactContent } from '../public-pages';
import { getPublishedPage, meta } from '@/lib/public-cms';
export async function generateMetadata() { return meta(await getPublishedPage('contact','id'), 'Kontak | ByteShift Technology', 'Hubungi ByteShift Technology.'); }
export default function Page() { return <ContactContent locale="id" />; }
