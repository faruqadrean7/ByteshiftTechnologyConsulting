import { notFound } from 'next/navigation';
export const instant = false;
import { ArticleContent } from '../../../public-pages';
import { getPublishedArticle, meta } from '@/lib/public-cms';
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) { const { slug } = await params; const article = await getPublishedArticle(slug,'en'); return article ? meta(article, `${article.title} | ByteShift Technology`, article.summary) : { title: 'Article not found | ByteShift Technology' }; }
export default async function Page({ params }: Props) { const { slug } = await params; const article = await getPublishedArticle(slug,'en'); if (!article) notFound(); return <ArticleContent locale="en" slug={slug} article={article} />; }
