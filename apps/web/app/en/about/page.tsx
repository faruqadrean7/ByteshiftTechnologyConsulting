export const instant = false;
import { AboutContent } from '../../public-pages';
import { getPublishedPage, meta } from '@/lib/public-cms';
export async function generateMetadata() { return meta(await getPublishedPage('about','en'), 'About | ByteShift Technology', 'Learn about ByteShift Technology.'); }
export default function Page() { return <AboutContent locale="en" />; }
