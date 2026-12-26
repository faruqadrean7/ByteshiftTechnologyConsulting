import { AdminPreview } from "@/components/admin-preview";
import { notFound } from "next/navigation";

export const metadata = { title: "Pratinjau Admin | ByteShift Technology", robots: { index: false, follow: false } };
export const instant = false;

export default async function AdminPreviewPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  if (process.env.NODE_ENV !== "development") notFound();
  const { slug = [] } = await params;
  const content = AdminPreview({ path: slug });
  if (!content) notFound();
  return content;
}
