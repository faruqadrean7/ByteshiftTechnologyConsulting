export const instant = false;
import { SolutionsContent } from '../public-pages';
import { getPublishedPage, meta } from '@/lib/public-cms';
export async function generateMetadata() { return meta(await getPublishedPage('solutions','id'), 'Solusi | ByteShift Technology', 'Pendekatan ByteShift Technology terhadap kebutuhan digital.'); }
export default function Page() { return <SolutionsContent locale="id" />; }
