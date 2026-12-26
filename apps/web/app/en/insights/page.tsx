export const instant = false;
import { InsightsContent } from '../../public-pages';
import { getPublishedPage, meta } from '@/lib/public-cms';
export async function generateMetadata() { return meta(await getPublishedPage('insights','en'), 'Insights | ByteShift Technology', 'Articles and updates from ByteShift Technology.'); }
export default function Page() { return <InsightsContent locale="en" />; }
