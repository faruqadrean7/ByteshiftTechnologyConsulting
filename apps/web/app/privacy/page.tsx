export const instant = false;
import { PrivacyContent } from '../public-pages';
import { getPublishedPage, meta } from '@/lib/public-cms';
export async function generateMetadata() { return { ...meta(await getPublishedPage('privacy','id'), 'Privasi | ByteShift Technology', 'Informasi penanganan data kontak ByteShift Technology.'), robots: { index: false, follow: false } }; }
export default function Page() { return <PrivacyContent locale="id" />; }
