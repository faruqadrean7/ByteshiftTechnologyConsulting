export const instant = false;
import { InsightsContent } from '../public-pages';
import { getPublishedPage, meta } from '@/lib/public-cms';
export async function generateMetadata() { return meta(await getPublishedPage('insights','id'), 'Insights | ByteShift Technology', 'Artikel dan pembaruan ByteShift Technology.'); }
export default function Page() { return <InsightsContent locale="id" />; }
