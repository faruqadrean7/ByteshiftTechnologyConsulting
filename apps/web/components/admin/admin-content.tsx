"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { adminRequest, contentPath, type ContentKind, type ContentRevision, type ContactMessage } from "@/lib/admin-api";
import { AdminNotice, AdminPanel, AdminShell, AdminTitle } from "./admin-shell";

const fixedPages = [
  { slug: "home", label: "Beranda" }, { slug: "about", label: "Tentang" },
  { slug: "solutions", label: "Solusi" }, { slug: "insights", label: "Insights" },
  { slug: "contact", label: "Kontak" }, { slug: "privacy", label: "Privasi" },
];

const pageFields: Record<string, { key: string; label: string; multiline?: boolean }[]> = {
  home: [
    { key: "heroTitle", label: "Judul hero" }, { key: "heroDescription", label: "Deskripsi hero", multiline: true },
    { key: "heroFootnote", label: "Catatan hero" },
    { key: "introTitle", label: "Judul pengantar" }, { key: "introBody", label: "Isi pengantar", multiline: true },
    { key: "approachTitle", label: "Judul pendekatan" }, { key: "approachDescription", label: "Deskripsi pendekatan", multiline: true },
    ...[1, 2, 3].flatMap((n) => [{ key: `approach${n}Title`, label: `Pendekatan ${n} — judul` }, { key: `approach${n}Description`, label: `Pendekatan ${n} — deskripsi`, multiline: true }]),
    { key: "directionTitle", label: "Judul arah perusahaan" }, { key: "directionBody", label: "Isi arah perusahaan", multiline: true },
    ...[1, 2, 3].map((n) => ({ key: `direction${n}`, label: `Arah ${n}` })),
    { key: "insightsTitle", label: "Judul Insights" }, { key: "insightsDescription", label: "Deskripsi Insights", multiline: true },
    { key: "ctaTitle", label: "Judul ajakan kontak" },
  ],
  about: [
    { key: "heroTitle", label: "Judul halaman" }, { key: "heroDescription", label: "Pengantar", multiline: true },
    { key: "profileTitle", label: "Judul profil" }, { key: "profileBody", label: "Isi profil", multiline: true },
    { key: "profileNote", label: "Catatan profil", multiline: true },
    { key: "directionTitle", label: "Judul arah" }, { key: "directionBody", label: "Isi arah", multiline: true },
    { key: "workTitle", label: "Judul cara kerja" },
    ...[1, 2, 3].flatMap((n) => [{ key: `work${n}Title`, label: `Cara kerja ${n} — judul` }, { key: `work${n}Description`, label: `Cara kerja ${n} — deskripsi`, multiline: true }]),
    { key: "ctaTitle", label: "Judul ajakan" },
  ],
  solutions: [
    { key: "heroTitle", label: "Judul halaman" }, { key: "heroDescription", label: "Pengantar", multiline: true },
    { key: "viewTitle", label: "Judul cara pandang" }, { key: "viewBody", label: "Isi cara pandang", multiline: true },
    { key: "availabilityNote", label: "Catatan ketersediaan", multiline: true },
    { key: "processTitle", label: "Judul proses" },
    ...[1, 2, 3].flatMap((n) => [{ key: `step${n}Title`, label: `Langkah ${n} — judul` }, { key: `step${n}Description`, label: `Langkah ${n} — deskripsi`, multiline: true }]),
    { key: "ctaTitle", label: "Judul ajakan kontak" }, { key: "questionDescription", label: "Deskripsi ajakan", multiline: true },
  ],
  insights: [{ key: "heroTitle", label: "Judul halaman" }, { key: "heroDescription", label: "Pengantar", multiline: true }, { key: "listTitle", label: "Judul daftar artikel" }],
  contact: [{ key: "heroTitle", label: "Judul halaman" }, { key: "heroDescription", label: "Pengantar", multiline: true }, { key: "infoTitle", label: "Judul informasi kontak" }, { key: "infoDescription", label: "Deskripsi kontak", multiline: true }, { key: "formTitle", label: "Judul formulir" }, { key: "formDescription", label: "Deskripsi formulir", multiline: true }, { key: "privacyNote", label: "Keterangan privasi", multiline: true }],
  privacy: [{ key: "heroTitle", label: "Judul halaman" }, { key: "heroDescription", label: "Pengantar", multiline: true }, { key: "policyBody", label: "Isi kebijakan privasi", multiline: true }],
};

function emptyContent(kind: ContentKind, slug: string, locale: "id" | "en"): ContentRevision {
  return { kind, slug, locale, title: "", summary: "", body: {}, seo_title: "", seo_description: "", category: "", attribution: "" };
}

export function AdminDashboard() {
  const [counts, setCounts] = useState({ pages: 0, articles: 0, review: 0, inbox: 0 });
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all([
      adminRequest<ContentRevision[]>("/content?kind=page"),
      adminRequest<ContentRevision[]>("/content?kind=article"),
      adminRequest<ContentRevision[]>("/review"),
      adminRequest<ContactMessage[]>("/inbox"),
    ]).then(([pages, articles, review, inbox]) => setCounts({ pages: pages.length, articles: articles.length, review: review.length, inbox: inbox.filter((item) => item.status === "new").length }))
      .catch(() => setError("Ringkasan CMS belum dapat dimuat. Periksa koneksi API."));
  }, []);
  return <AdminShell title="Dasbor"><AdminTitle eyebrow="OVERVIEW" title="Selamat datang di studio." description="Pusat kerja untuk meninjau konten website induk ByteShift Technology." />{error && <AdminNotice message={error} />}<div className="admin-stats"><div><span>Halaman</span><strong>{counts.pages}</strong><small>Revisi yang dikelola</small></div><div><span>Artikel</span><strong>{counts.articles}</strong><small>Konten editorial</small></div><div><span>Menunggu tinjauan</span><strong>{counts.review}</strong><small>Perlu keputusan admin</small></div><div><span>Pesan baru</span><strong>{counts.inbox}</strong><small>Perlu tindak lanjut</small></div></div><div className="admin-columns"><AdminPanel><p className="admin-eyebrow">ALUR KERJA</p><h2>Mulai dari konten</h2><Link className="quick-link" href="/admin/pages">Kelola halaman <span>+</span></Link><Link className="quick-link" href="/admin/articles">Kelola artikel <span>+</span></Link><Link className="quick-link" href="/admin/review">Tinjau publikasi <span>+</span></Link></AdminPanel><AdminPanel><p className="admin-eyebrow">KOMUNIKASI</p><h2>Pesan masuk</h2><p>Pesan dari formulir kontak dapat ditandai sedang ditangani atau selesai.</p><Link className="admin-link" href="/admin/inbox">Buka kotak masuk +</Link></AdminPanel></div></AdminShell>;
}

export function AdminContentList({ kind }: { kind: ContentKind }) {
  const [items, setItems] = useState<ContentRevision[]>([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  useEffect(() => { adminRequest<ContentRevision[]>(`/content?kind=${kind}`).then(setItems).catch(() => setError("Daftar konten tidak dapat dimuat.")); }, [kind]);
  const base = kind === "page" ? "/admin/pages" : "/admin/articles";
  const list = kind === "page" ? fixedPages.map((page) => ({ ...page, locales: items.filter((item) => item.slug === page.slug) })) : Array.from(new Set(items.map((item) => item.slug))).map((slug) => ({ slug, label: items.find((item) => item.slug === slug)?.title || slug, locales: items.filter((item) => item.slug === slug) }));
  const filtered = list.filter((item) => `${item.label} ${item.slug}`.toLowerCase().includes(search.toLowerCase()));
  return <AdminShell title={kind === "page" ? "Halaman" : "Artikel"}><AdminTitle eyebrow={kind === "page" ? "KONTEN / HALAMAN" : "KONTEN / ARTIKEL"} title={kind === "page" ? "Halaman website." : "Artikel & insights."} description={kind === "page" ? "Kelola enam template tetap website induk." : "Tulis dan terbitkan wawasan ByteShift Technology."} action={kind === "article" ? <Link className="admin-button admin-button-primary" href="/admin/articles/new">+ Artikel baru</Link> : undefined} />{error && <AdminNotice message={error} />}<AdminPanel><div className="list-toolbar"><input aria-label="Cari konten" placeholder="Cari konten..." value={search} onChange={(event) => setSearch(event.target.value)} /></div><div className="admin-table-head"><span>KONTEN</span><span>INDONESIA</span><span>ENGLISH</span><span>AKSI</span></div>{filtered.length ? filtered.map((item) => <div className="admin-table-row" key={item.slug}><div><strong>{item.label}</strong><small>{item.slug}</small></div><span className="admin-status">{item.locales.find((entry) => entry.locale === "id")?.status || "Belum diisi"}</span><span className="admin-status">{item.locales.find((entry) => entry.locale === "en")?.status || "Belum diisi"}</span><Link href={`${base}/${item.slug}`}>Buka editor +</Link></div>) : <div className="admin-empty"><strong>{search ? "Tidak ada hasil." : "Belum ada artikel."}</strong><span>{search ? "Coba kata pencarian lain." : "Mulai artikel baru untuk mengisi Insights."}</span></div>}</AdminPanel></AdminShell>;
}

export function AdminContentEditor({ kind, slug }: { kind: ContentKind; slug: string }) {
  const router = useRouter();
  const isNew = kind === "article" && slug === "new";
  const [locale, setLocale] = useState<"id" | "en">("id");
  const [draft, setDraft] = useState<ContentRevision>(() => emptyContent(kind, isNew ? "" : slug, "id"));
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(!isNew);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    if (isNew) return;
    try { setDraft(await adminRequest<ContentRevision>(contentPath(kind, slug, locale))); }
    catch (cause) {
      if ((cause as { status?: number }).status === 404) setDraft(emptyContent(kind, slug, locale));
      else setError("Konten tidak dapat dimuat.");
    } finally { setLoading(false); }
  }, [kind, slug, locale, isNew]);
  useEffect(() => {
    if (isNew) return;
    void adminRequest<ContentRevision>(contentPath(kind, slug, locale))
      .then(setDraft)
      .catch((cause) => {
        if ((cause as { status?: number }).status === 404) setDraft(emptyContent(kind, slug, locale));
        else setError("Konten tidak dapat dimuat.");
      })
      .finally(() => setLoading(false));
  }, [kind, slug, locale, isNew]);

  function selectLocale(nextLocale: "id" | "en") {
    if (nextLocale === locale) return;
    setLocale(nextLocale); setError(""); setNotice("");
    if (isNew) setDraft(emptyContent(kind, "", nextLocale));
    else setLoading(true);
  }

  function update<K extends keyof ContentRevision>(key: K, value: ContentRevision[K]) { setDraft((current) => ({ ...current, [key]: value })); }
  function updateBody(key: string, value: string) { setDraft((current) => ({ ...current, body: { ...current.body, [key]: value } })); }
  function bodyString(key: string) { const value = draft.body?.[key]; return typeof value === "string" ? value : ""; }

  async function save(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault(); setBusy(true); setError(""); setNotice("");
    const saveSlug = isNew ? draft.slug.trim().toLowerCase() : slug;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(saveSlug)) { setError("Slug harus memakai huruf kecil, angka, dan tanda hubung."); setBusy(false); return; }
    if (!draft.title.trim() || !draft.summary.trim()) { setError("Judul dan ringkasan wajib diisi."); setBusy(false); return; }
    try {
      const result = await adminRequest<ContentRevision>(contentPath(kind, saveSlug, locale), { method: "POST", body: JSON.stringify({ title: draft.title, summary: draft.summary, body: draft.body, seo_title: draft.seo_title || "", seo_description: draft.seo_description || "", category: draft.category || "", attribution: draft.attribution || "" }) });
      setDraft(result); setNotice("Draf tersimpan. Perubahan belum tampil publik.");
      if (isNew) router.replace(`/admin/articles/${saveSlug}`);
    } catch (cause) { setError((cause as Error).message); }
    finally { setBusy(false); }
  }

  async function submit() {
    const targetSlug = draft.slug || slug;
    setBusy(true); setError(""); setNotice("");
    try { await adminRequest(`/content/${kind}/${encodeURIComponent(targetSlug)}/submit?locale=${locale}`, { method: "POST" }); setNotice("Draf diajukan untuk persetujuan admin."); await load(); }
    catch (cause) { setError((cause as Error).message); }
    finally { setBusy(false); }
  }

  const fields = kind === "page" ? (pageFields[slug] || []) : [];
  const listPath = kind === "page" ? "/admin/pages" : "/admin/articles";
  const label = kind === "page" ? fixedPages.find((page) => page.slug === slug)?.label || slug : isNew ? "Artikel baru" : draft.title || slug;
  return <AdminShell title={label}><AdminTitle eyebrow="KONTEN / EDITOR" title={label} description="Simpan sebagai draf, periksa kedua bahasa, lalu ajukan untuk diterbitkan." action={<span className="admin-badge">{draft.status || "Draf baru"}</span>} />{error && <AdminNotice message={error} />}{notice && <AdminNotice message={notice} tone="success" />}<div className="admin-toolbar"><Link href={listPath}>&lt; Semua {kind === "page" ? "halaman" : "artikel"}</Link><div className="admin-toolbar-actions"><button type="button" className={`admin-button ${locale === "id" ? "admin-button-primary" : ""}`} onClick={() => selectLocale("id")}>Indonesia</button><button type="button" className={`admin-button ${locale === "en" ? "admin-button-primary" : ""}`} onClick={() => selectLocale("en")}>English</button></div></div>{loading ? <AdminPanel><p>Memuat konten…</p></AdminPanel> : <div className="admin-form-layout"><AdminPanel><form onSubmit={save} className="editor-fields"><div className="admin-input-grid"><label className="admin-field">Judul<input value={draft.title} onChange={(event) => update("title", event.target.value)} required /></label><label className="admin-field">Slug<input value={draft.slug} onChange={(event) => update("slug", event.target.value)} disabled={!isNew} required /></label></div><label className="admin-field">Ringkasan<textarea rows={3} value={draft.summary} onChange={(event) => update("summary", event.target.value)} required /></label>{kind === "article" && <><div className="admin-input-grid"><label className="admin-field">Kategori<input value={draft.category || ""} onChange={(event) => update("category", event.target.value)} /></label><label className="admin-field">Atribusi penulis<input value={draft.attribution || ""} onChange={(event) => update("attribution", event.target.value)} /></label></div><label className="admin-field">Isi artikel<textarea rows={14} value={bodyString("content")} onChange={(event) => updateBody("content", event.target.value)} placeholder="Tulis isi artikel. Pisahkan paragraf dengan baris kosong." /></label></>}{fields.map((field) => <label className="admin-field" key={field.key}>{field.label}{field.multiline ? <textarea rows={4} value={bodyString(field.key)} onChange={(event) => updateBody(field.key, event.target.value)} /> : <input value={bodyString(field.key)} onChange={(event) => updateBody(field.key, event.target.value)} />}</label>)}<div className="editor-section-title">Metadata pencarian</div><div className="admin-input-grid"><label className="admin-field">Judul SEO<input value={draft.seo_title || ""} onChange={(event) => update("seo_title", event.target.value)} /></label><label className="admin-field">Deskripsi SEO<input value={draft.seo_description || ""} onChange={(event) => update("seo_description", event.target.value)} /></label></div><div className="admin-form-actions"><button type="submit" disabled={busy} className="admin-button admin-button-primary">{busy ? "Menyimpan…" : "Simpan draf"}</button><button type="button" disabled={busy || !draft.revision_number} onClick={submit} className="admin-button">Ajukan persetujuan</button></div></form></AdminPanel><aside className="admin-form-sidebar"><AdminPanel><p className="admin-eyebrow">STATUS KONTEN</p><h3>{draft.status || "Belum diisi"}</h3><p>Revisi terbit: {draft.published_revision_number || "belum ada"}</p><p>Revisi terbaru: {draft.revision_number || "belum ada"}</p><p>Perubahan baru akan tampil setelah disetujui dan diterbitkan.</p></AdminPanel><AdminPanel><p className="admin-eyebrow">BAHASA</p><p>Periksa konten Indonesia dan Inggris secara terpisah. Setiap bahasa memiliki status publikasi sendiri.</p></AdminPanel></aside></div>}</AdminShell>;
}
