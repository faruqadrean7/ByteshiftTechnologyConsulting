import { AdminApp } from "@/components/admin/admin-app";

export const instant = false;
export const metadata = { title: "CMS | ByteShift Technology", robots: { index: false, follow: false } };

export default async function AdminPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  return <AdminApp path={slug} />;
}
