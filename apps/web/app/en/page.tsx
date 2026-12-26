export const instant = false;
import { HomeContent } from '../public-pages';
import { getPublishedPage, meta } from '@/lib/public-cms';
export async function generateMetadata() { return meta(await getPublishedPage('home','en'), 'ByteShift Technology', 'The direction and approach of ByteShift Technology.'); }
export default function Page() { return <HomeContent locale="en" />; }
