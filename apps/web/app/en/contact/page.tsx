export const instant = false;
import { ContactContent } from '../../public-pages';
import { getPublishedPage, meta } from '@/lib/public-cms';
export async function generateMetadata() { return meta(await getPublishedPage('contact','en'), 'Contact | ByteShift Technology', 'Contact ByteShift Technology.'); }
export default function Page() { return <ContactContent locale="en" />; }
