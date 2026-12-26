export const instant = false;
import { PrivacyContent } from '../../public-pages';
import { getPublishedPage, meta } from '@/lib/public-cms';
export async function generateMetadata() { return { ...meta(await getPublishedPage('privacy','en'), 'Privacy | ByteShift Technology', 'How ByteShift Technology handles contact information.'), robots: { index: false, follow: false } }; }
export default function Page() { return <PrivacyContent locale="en" />; }
