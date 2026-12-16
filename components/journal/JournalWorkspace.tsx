"use client";

import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Bookmark, Check, ClipboardCheck, ExternalLink, FilePlus2, LoaderCircle, Plus, Trash2 } from "lucide-react";
import { addJournalBookmark, addJournalNote, deleteJournalBookmark, deleteJournalNote, toggleEndingProgress } from "@/app/journal/actions";
import { signOutAction } from "@/app/auth/actions";

type ProgressRow = { ending_id: string; item_key: string; is_complete: boolean };
type NoteRow = { id: string; title: string; content: string; created_at: string };
type BookmarkRow = { id: string; title: string; href: string; resource_type: string; created_at: string };
type EndingOption = { id: string; title: string; category: string; requirements: string[]; milestones: { step: number; title: string; description: string }[] };

type Props = { displayName: string; email: string; progress: ProgressRow[]; notes: NoteRow[]; bookmarks: BookmarkRow[]; endings: EndingOption[] };

export default function JournalWorkspace({ displayName, email, progress, notes, bookmarks, endings }: Props) {
  const [endingId, setEndingId] = useState(endings[0]?.id ?? "");
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [bookmarkTitle, setBookmarkTitle] = useState("");
  const [bookmarkHref, setBookmarkHref] = useState("");
  const [notice, setNotice] = useState("");
  const [progressState, setProgressState] = useState(progress);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const selectedEnding = endings.find((ending) => ending.id === endingId) ?? endings[0];

  const checklist = useMemo(() => {
    if (!selectedEnding) return [];
    return [
      ...selectedEnding.requirements.map((label, index) => ({ key: `requirement-${index + 1}`, label, group: "Syarat utama" })),
      ...selectedEnding.milestones.map((milestone) => ({ key: `milestone-${milestone.step}`, label: `${milestone.title} — ${milestone.description}`, group: "Milestone" })),
    ];
  }, [selectedEnding]);

  const doneCount = checklist.filter((item) => progressState.some((row) => row.ending_id === selectedEnding?.id && row.item_key === item.key && row.is_complete)).length;
  const percent = checklist.length ? Math.round((doneCount / checklist.length) * 100) : 0;

  function runMutation(task: () => Promise<{ ok: boolean; error?: string }>, successMessage: string) {
    setNotice("");
    startTransition(async () => {
      try {
        const result = await task();
        setNotice(result.ok ? successMessage : result.error ?? "Terjadi kesalahan.");
        if (result.ok) router.refresh();
      } catch {
        setNotice("Koneksi gagal. Periksa koneksi internet lalu coba lagi.");
      }
    });
  }

  return (
    <div className="journal-shell">
      <section className="journal-welcome seasonal-surface">
        <div><p className="section-kicker">Your field journal</p><h1>Welcome, {displayName || "traveler"}.</h1><p>Catatan perjalanan Leaf Valley tersimpan di akunmu.</p><span className="journal-welcome__email">{email}</span></div>
        <div className="journal-welcome__actions"><div className="journal-welcome__stamp"><ClipboardCheck className="size-7" /><span>PLAYER<br />RECORD</span></div><form action={signOutAction}><button className="journal-secondary" type="submit">Keluar</button></form></div>
      </section>

      {notice ? <p className="journal-notice" role="status">{notice}</p> : null}

      <section className="journal-card">
        <div className="journal-card__heading"><div><h2>Ending progress tracker</h2><p className="journal-muted">Tandai persyaratan dan milestone yang sudah kamu selesaikan.</p></div><span className="journal-card__badge">{percent}%</span></div>
        {endings.length ? <>
          <label className="journal-field">Pilih ending<select className="journal-select" value={endingId} onChange={(event) => setEndingId(event.target.value)}>{endings.map((ending) => <option value={ending.id} key={ending.id}>{ending.title}</option>)}</select></label>
          <div className="journal-progress-wrap"><div className="journal-progress-label"><span>{selectedEnding?.category ?? "Story route"}</span><strong>{doneCount} / {checklist.length} selesai</strong></div><div className="journal-progress"><span style={{ width: `${percent}%` }} /></div></div>
          <div className="journal-checklist">{checklist.map((item) => {
            const checked = progressState.some((row) => row.ending_id === selectedEnding?.id && row.item_key === item.key && row.is_complete);
            return <label className="journal-checklist__item" key={item.key}><input type="checkbox" checked={checked} disabled={isPending} onChange={(event) => {
              if (!selectedEnding) return;
              const completed = event.target.checked;
              const previous = progressState;
              setProgressState((current) => {
                const found = current.some((row) => row.ending_id === selectedEnding.id && row.item_key === item.key);
                if (found) return current.map((row) => row.ending_id === selectedEnding.id && row.item_key === item.key ? { ...row, is_complete: completed } : row);
                return [...current, { ending_id: selectedEnding.id, item_key: item.key, is_complete: completed }];
              });
              runMutation(async () => {
                const result = await toggleEndingProgress({ endingId: selectedEnding.id, itemKey: item.key, label: item.label, completed });
                if (!result.ok) setProgressState(previous);
                return result;
              }, completed ? "Progres checklist tersimpan." : "Checklist diperbarui.");
            }} /><span className="journal-checklist__text"><small>{item.group}</small><span>{item.label}</span></span><span className="journal-checklist__check"><Check className="size-4" /></span></label>;
          })}</div>
        </> : <p className="journal-empty">Belum ada data ending untuk ditampilkan.</p>}
      </section>

      <div className="journal-columns">
        <section className="journal-card">
          <div className="journal-card__heading"><div><h2>Personal notes</h2><p className="journal-muted">Catat target, rencana, atau pengingat.</p></div><FilePlus2 className="size-5 text-accent-ink" /></div>
          <form className="journal-form-stack" onSubmit={(event) => {
            event.preventDefault();
            runMutation(() => addJournalNote({ title: noteTitle, content: noteContent }), "Catatan berhasil disimpan.");
            setNoteTitle(""); setNoteContent("");
          }}>
            <label className="journal-field">Judul catatan<input className="journal-input" value={noteTitle} onChange={(event) => setNoteTitle(event.target.value)} maxLength={100} placeholder="Contoh: Target Spring Year 1" required /></label>
            <label className="journal-field">Isi catatan<textarea className="journal-textarea" value={noteContent} onChange={(event) => setNoteContent(event.target.value)} maxLength={5000} placeholder="Tulis catatan perjalananmu..." required /></label>
            <button className="journal-primary" type="submit" disabled={isPending || !noteTitle.trim() || !noteContent.trim()}><Plus className="size-4" /> Simpan catatan</button>
          </form>
          <div className="journal-saved-list">{notes.length ? notes.map((note) => <article className="journal-saved-item" key={note.id}><div className="min-w-0 flex-1"><h3>{note.title}</h3><p>{note.content}</p><small>{new Date(note.created_at).toLocaleDateString("id-ID", { dateStyle: "medium" })}</small></div><button className="journal-icon-button" type="button" title="Hapus catatan" aria-label={`Hapus catatan ${note.title}`} disabled={isPending} onClick={() => runMutation(() => deleteJournalNote(note.id), "Catatan dihapus.")}><Trash2 className="size-4" /></button></article>) : <p className="journal-empty">Belum ada catatan. Simpan pengingat pertamamu di sini.</p>}</div>
        </section>

        <section className="journal-card">
          <div className="journal-card__heading"><div><h2>Saved places</h2><p className="journal-muted">Bookmark halaman panduan yang sering dibuka.</p></div><Bookmark className="size-5 text-accent-ink" /></div>
          <form className="journal-form-stack" onSubmit={(event) => {
            event.preventDefault();
            runMutation(() => addJournalBookmark({ title: bookmarkTitle, href: bookmarkHref, resourceType: "guide" }), "Bookmark berhasil disimpan.");
            setBookmarkTitle(""); setBookmarkHref("");
          }}>
            <label className="journal-field">Nama bookmark<input className="journal-input" value={bookmarkTitle} onChange={(event) => setBookmarkTitle(event.target.value)} maxLength={120} placeholder="Contoh: Harga material tambang" required /></label>
            <label className="journal-field">Alamat halaman<input className="journal-input" value={bookmarkHref} onChange={(event) => setBookmarkHref(event.target.value)} maxLength={500} placeholder="/mining atau https://..." required /></label>
            <button className="journal-primary" type="submit" disabled={isPending || !bookmarkTitle.trim() || !bookmarkHref.trim()}><Plus className="size-4" /> Simpan bookmark</button>
          </form>
          <div className="journal-saved-list">{bookmarks.length ? bookmarks.map((bookmark) => <article className="journal-saved-item" key={bookmark.id}><div className="min-w-0 flex-1"><h3>{bookmark.title}</h3><Link href={bookmark.href} target={bookmark.href.startsWith("http") ? "_blank" : undefined} rel={bookmark.href.startsWith("http") ? "noreferrer" : undefined}>{bookmark.href} <ExternalLink className="inline size-3" /></Link></div><button className="journal-icon-button" type="button" title="Hapus bookmark" aria-label={`Hapus bookmark ${bookmark.title}`} disabled={isPending} onClick={() => runMutation(() => deleteJournalBookmark(bookmark.id), "Bookmark dihapus.")}><Trash2 className="size-4" /></button></article>) : <p className="journal-empty">Belum ada bookmark tersimpan.</p>}</div>
        </section>
      </div>
      {isPending ? <p className="journal-saving"><LoaderCircle className="size-4 animate-spin" /> Menyimpan perubahan...</p> : null}
      <p className="journal-footnote"><Bookmark className="size-3.5" /> Data disimpan per akun. Hindari menyimpan informasi sensitif di catatan pribadi.</p>
    </div>
  );
}
