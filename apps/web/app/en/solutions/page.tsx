export const instant = false;
import { SolutionsContent } from '../../public-pages';
import { getPublishedPage, meta } from '@/lib/public-cms';
export async function generateMetadata() { return meta(await getPublishedPage('solutions','en'), 'Solutions | ByteShift Technology', 'The ByteShift Technology approach to digital needs.'); }
export default function Page() { return <SolutionsContent locale="en" />; }
