"use client";

import { AdminLogin, AdminAccount } from "./admin-auth";
import { AdminDashboard, AdminContentList, AdminContentEditor } from "./admin-content";
import { AdminInbox, AdminReview, AdminMedia, AdminSettings, AdminUsers } from "./admin-workflow";

export function AdminApp({ path }: { path: string[] }) {
  if (path[0] === "login" && path.length === 1) return <AdminLogin />;
  if (path.length === 0) return <AdminDashboard />;
  if (path[0] === "pages" && path.length === 1) return <AdminContentList kind="page" />;
  if (path[0] === "pages" && path.length === 2) return <AdminContentEditor kind="page" slug={path[1]} />;
  if (path[0] === "articles" && path.length === 1) return <AdminContentList kind="article" />;
  if (path[0] === "articles" && path.length === 2) return <AdminContentEditor kind="article" slug={path[1]} />;
  if (path[0] === "media" && path.length === 1) return <AdminMedia />;
  if (path[0] === "inbox" && path.length === 1) return <AdminInbox />;
  if (path[0] === "review" && path.length === 1) return <AdminReview />;
  if (path[0] === "settings" && path.length === 1) return <AdminSettings />;
  if (path[0] === "users" && path.length === 1) return <AdminUsers />;
  if (path[0] === "account" && path.length === 1) return <AdminAccount />;
  return <div className="admin-auth-state">Halaman admin tidak ditemukan.</div>;
}
