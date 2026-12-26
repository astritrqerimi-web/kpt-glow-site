import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { resetSiteContentCache, servicesQuery, companyQuery, heroQuery, aboutQuery, seoQuery, trustQuery, heroTrustAdminQuery, newsHomeQuery, servicesSectionQuery, contactSectionQuery, footerQuery, type Bilingual, type TrustItem, type HeroTrustItem, type HeroTrustContent } from "@/lib/site-content";
import { HERO_TRUST_ADMIN_KEY, HERO_TRUST_PUBLIC_KEY, publicHeroTrust } from "@/lib/hero-trust";
import { ServiceIcon, ICON_NAMES } from "@/components/site/ServiceIcon";
import { sanitizeHtml, toRichHtml } from "@/lib/sanitize";
import { HERO_TRUST_ICONS, HERO_TRUST_ICON_NAMES } from "@/components/site/hero-trust-icons";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { LogOut, Plus, Trash2, Save, Mail, Home, FileEdit, Settings2, Loader2, ShieldAlert, Star, Newspaper, GripVertical } from "lucide-react";
import { AppointmentsAdmin } from "@/components/admin/AppointmentsAdmin";
import { CalendarDays } from "lucide-react";
import { ArticlesAdmin } from "@/components/admin/ArticlesAdmin";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { PayrollAdmin } from "@/components/admin/PayrollAdmin";
import { DeadlinesAdmin } from "@/components/admin/DeadlinesAdmin";

import { toast } from "sonner";
import { BrandLogo } from "@/components/site/BrandLogo";

export const Route = createFileRoute("/_authenticated/admin")({
  staticData: { sitemap: false },
  ssr: false,
  head: () => ({
    meta: [
      { title: "Paneli i Administrimit — KPT Consulting" },
      { name: "description", content: "Paneli i brendshëm i administrimit të KPT Consulting për menaxhimin e shërbimeve, lajmeve, mesazheve dhe përmbajtjes." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Paneli i Administrimit — KPT Consulting" },
      { property: "og:description", content: "Zonë e kufizuar për administratorët e KPT Consulting." },
    ],
  }),
  beforeLoad: async () => {
    // Lazy client: keeps the backend SDK out of the critical route graph that
    // public pages preload.
    const { getSupabase } = await import("@/lib/supabase-lazy");
    const sb = await getSupabase();
    const { data: u, error: userErr } = await sb.auth.getUser();
    if (userErr || !u.user) {
      throw redirect({ to: "/auth" });
    }
    const { data: roleRow } = await sb
      .from("user_roles")
      .select("role")
      .eq("user_id", u.user.id)
      .eq("role", "admin")
      .maybeSingle();
    if (!roleRow) {
      throw redirect({ to: "/" });
    }
    return { user: u.user };
  },
  component: AdminPage,
});

type Tab = "services" | "articles" | "messages" | "appointments" | "content" | "settings" | "payroll" | "deadlines";

function AdminPage() {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [tab, setTab] = useState<Tab>("services");
  const [email, setEmail] = useState<string>("");

  useEffect(() => {
    (async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) return;
      setEmail(u.user.email ?? "");
      const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", u.user.id).eq("role", "admin").maybeSingle();
      setIsAdmin(!error && !!data);
    })();
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/auth" });
  };

  if (isAdmin === null) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>;
  }
  if (!isAdmin) return <NotAdmin email={email} onSignOut={signOut} />;

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="container-page flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <BrandLogo alt="KPT" sizes="36px" className="h-9 w-9 object-contain" />
            <div className="hidden sm:block">
              <div className="text-sm font-semibold">KPT Consulting</div>
              <div className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Paneli i Administrimit</div>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <span className="hidden md:inline text-xs text-muted-foreground mr-2">{email}</span>
            <Link to="/" className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs hover:bg-muted transition">
              <Home className="h-3.5 w-3.5" /> Faqja
            </Link>
            <button onClick={signOut} className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs hover:bg-muted transition">
              <LogOut className="h-3.5 w-3.5" /> Dilni
            </button>
          </div>
        </div>
      </header>

      <div className="container-page py-8">
        <div className="mb-6 flex flex-wrap gap-2">
          <TabBtn active={tab === "services"} onClick={() => setTab("services")} icon={<FileEdit className="h-4 w-4" />}>Shërbimet</TabBtn>
          <TabBtn active={tab === "articles"} onClick={() => setTab("articles")} icon={<Newspaper className="h-4 w-4" />}>Lajmet</TabBtn>
          <TabBtn active={tab === "messages"} onClick={() => setTab("messages")} icon={<Mail className="h-4 w-4" />}>Mesazhet</TabBtn>
          <TabBtn active={tab === "appointments"} onClick={() => setTab("appointments")} icon={<CalendarDays className="h-4 w-4" />}>Terminet</TabBtn>
          <TabBtn active={tab === "payroll"} onClick={() => setTab("payroll")} icon={<Settings2 className="h-4 w-4" />}>Kalkulatori i pagës</TabBtn>
          <TabBtn active={tab === "deadlines"} onClick={() => setTab("deadlines")} icon={<CalendarDays className="h-4 w-4" />}>Afatet & Normat</TabBtn>
          <TabBtn active={tab === "content"} onClick={() => setTab("content")} icon={<FileEdit className="h-4 w-4" />}>Përmbajtja</TabBtn>
          <TabBtn active={tab === "settings"} onClick={() => setTab("settings")} icon={<Settings2 className="h-4 w-4" />}>Cilësimet</TabBtn>
        </div>

        {tab === "services" && <ServicesAdmin />}
        {tab === "articles" && <ArticlesAdmin />}
        {tab === "messages" && <MessagesAdmin />}
        {tab === "appointments" && <AppointmentsAdmin />}
        {tab === "payroll" && <PayrollAdmin />}
        {tab === "deadlines" && <DeadlinesAdmin />}
        {tab === "content" && <ContentAdmin />}
        {tab === "settings" && <SettingsAdmin />}
      </div>
    </div>
  );
}

function TabBtn({ active, onClick, icon, children }: { active: boolean; onClick: () => void; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <button onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${active ? "text-white shadow-soft" : "border border-border bg-background/70 backdrop-blur text-foreground hover:bg-muted"}`}
      style={active ? { background: "var(--gradient-brand)" } : undefined}>
      {icon}{children}
    </button>
  );
}

function NotAdmin({ email, onSignOut }: { email: string; onSignOut: () => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md text-center rounded-3xl border border-border/60 bg-background/85 backdrop-blur p-8 shadow-elegant">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl text-white" style={{ background: "var(--gradient-brand)" }}>
          <ShieldAlert className="h-6 w-6" />
        </span>
        <h1 className="mt-5 font-display text-2xl">Qasje e kufizuar</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Llogaria juaj ({email}) nuk ka të drejta administratori. Kontaktoni administratorin e sistemit për akses.
        </p>
        <p className="mt-4 rounded-xl bg-muted p-3 text-xs text-muted-foreground">
          <strong className="text-foreground">Për të parin administrator:</strong> ekzekutoni në bazën e të dhënave:<br/>
          <code className="text-[11px]">INSERT INTO user_roles(user_id, role) VALUES ('{'<user_id>'}', 'admin');</code>
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <Link to="/" className="rounded-full border border-border px-5 py-2 text-sm">Ballina</Link>
          <button onClick={onSignOut} className="rounded-full px-5 py-2 text-sm text-white" style={{ background: "var(--gradient-brand)" }}>Dilni</button>
        </div>
      </div>
    </div>
  );
}

// ---------- Services ----------
function ServicesAdmin() {
  const qc = useQueryClient();
  const { data: services, refetch } = useQuery(servicesQuery(true));
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState<{ title: string; description: string; icon: string; sort_order: number; is_active: boolean }>({ title: "", description: "", icon: "Briefcase", sort_order: 0, is_active: true });
  const [creating, setCreating] = useState(false);

  const startCreate = () => { setEditing("new"); setCreating(true); setDraft({ title: "", description: "", icon: "Briefcase", sort_order: (services?.length ?? 0) * 10 + 10, is_active: true }); };
  const startEdit = (s: any) => { setEditing(s.id); setCreating(false); setDraft({ title: s.title, description: s.description, icon: s.icon, sort_order: s.sort_order, is_active: s.is_active }); };

  const save = async () => {
    if (creating) {
      const { error } = await supabase.from("services").insert(draft);
      if (error) return toast.error(error.message);
      toast.success("Shërbimi u shtua");
    } else if (editing) {
      const { error } = await supabase.from("services").update(draft).eq("id", editing);
      if (error) return toast.error(error.message);
      toast.success("Shërbimi u ruajt");
    }
    setEditing(null); setCreating(false);
    qc.invalidateQueries({ queryKey: ["services"] });
    refetch();
  };
  const remove = async (id: string) => {
    if (!confirm("Fshi këtë shërbim?")) return;
    const { error } = await supabase.from("services").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("U fshi");
    qc.invalidateQueries({ queryKey: ["services"] });
    refetch();
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-2xl">Shërbimet</h2>
        <button onClick={startCreate} className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm text-white shadow-soft" style={{ background: "var(--gradient-brand)" }}>
          <Plus className="h-4 w-4" /> Shto
        </button>
      </div>

      {editing && (
        <div className="mb-6 rounded-2xl border border-border bg-background/80 backdrop-blur p-5 shadow-elegant">
          <div className="grid gap-3 md:grid-cols-2">
            <TextInput label="Titulli" value={draft.title} onChange={(v) => setDraft({ ...draft, title: v })} />
            <div>
              <label className="mb-1.5 block text-xs font-medium">Ikona</label>
              <select value={draft.icon} onChange={(e) => setDraft({ ...draft, icon: e.target.value })}
                className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm">
                {ICON_NAMES.map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-medium">Përshkrimi</label>
              <textarea rows={3} value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm" />
            </div>
            <TextInput label="Renditja" type="number" value={String(draft.sort_order)} onChange={(v) => setDraft({ ...draft, sort_order: Number(v) })} />
            <label className="flex items-center gap-2 mt-6">
              <input type="checkbox" checked={draft.is_active} onChange={(e) => setDraft({ ...draft, is_active: e.target.checked })} />
              <span className="text-sm">Aktive</span>
            </label>
          </div>
          <div className="mt-4 flex gap-2">
            <button onClick={save} className="inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm text-white" style={{ background: "var(--gradient-brand)" }}>
              <Save className="h-4 w-4" /> Ruaj
            </button>
            <button onClick={() => { setEditing(null); setCreating(false); }} className="rounded-full border border-border px-5 py-2 text-sm">Anulo</button>
          </div>
        </div>
      )}

      <div className="grid gap-3">
        {(services ?? []).map((s) => (
          <div key={s.id} className="flex items-center gap-4 rounded-2xl border border-border/60 bg-background/70 backdrop-blur p-4 shadow-soft">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-white shrink-0" style={{ background: "var(--gradient-brand)" }}>
              <ServiceIcon name={s.icon} className="h-5 w-5" />
            </span>
            <div className="flex-1 min-w-0">
              <div className="font-semibold">{s.title} {!s.is_active && <span className="ml-2 text-[10px] uppercase tracking-wider text-muted-foreground">(joaktive)</span>}</div>
              <div className="text-xs text-muted-foreground line-clamp-1">{s.description}</div>
            </div>
            <button onClick={() => startEdit(s)} className="text-xs px-3 py-1.5 rounded-full border border-border hover:bg-muted">Ndrysho</button>
            <button onClick={() => remove(s.id)} className="text-xs p-2 rounded-full border border-border hover:bg-destructive/10 hover:border-destructive hover:text-destructive">
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function TextInput({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium">{label}</span>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
    </label>
  );
}

// ---------- Messages ----------
function MessagesAdmin() {
  const [items, setItems] = useState<any[] | null>(null);
  const [query, setQuery] = useState("");
  const [replyTo, setReplyTo] = useState<any | null>(null);
  const load = async () => {
    const { data, error } = await supabase.from("contact_messages").select("*").order("created_at", { ascending: false });
    if (error) return toast.error(error.message);
    setItems(data ?? []);
  };
  useEffect(() => { load(); }, []);
  const toggleRead = async (id: string, is_read: boolean) => {
    await supabase.from("contact_messages").update({ is_read: !is_read }).eq("id", id);
    load();
  };
  const setStatus = async (id: string, status: string) => {
    const prev = items?.find((m: any) => m.id === id)?.status;
    const { error } = await supabase.from("contact_messages").update({ status, is_read: true } as any).eq("id", id);
    if (error) return toast.error(error.message);
    load();
    if (prev !== status && (status === "confirmed" || status === "cancelled")) {
      const { data, error: nErr } = await supabase.functions.invoke("send-smtp", { body: { mode: "notify", type: status, message_id: id } });
      if (nErr || (data as any)?.error) toast.error("Email-i te klienti dështoi. Hapni terminin te \"Terminet\" dhe klikoni \"Ridërgo emailin\".");
      else if (!(data as any)?.skipped) toast.success("Klienti u njoftua me email");
    }
  };
  const remove = async (id: string) => {
    if (!confirm("Fshi këtë mesazh?")) return;
    await supabase.from("contact_messages").delete().eq("id", id);
    load();
  };

  if (!items) return <Loader2 className="h-5 w-5 animate-spin text-primary" />;

  const q = query.trim().toLowerCase();
  const filtered = q
    ? items.filter((m) =>
        [m.name, m.email, m.phone, m.subject, m.message].some((v) => (v ?? "").toString().toLowerCase().includes(q))
      )
    : items;
  const unreadCount = items.filter((m) => !m.is_read).length;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl">
          Mesazhet e Kontaktit <span className="text-sm font-normal text-muted-foreground">({items.length} · {unreadCount} të palexuara)</span>
        </h2>
        <input
          type="search"
          placeholder="Kërko sipas emrit, email-it, subjektit..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full sm:w-72 rounded-full border border-input bg-background px-4 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>
      {filtered.length === 0 && <div className="text-sm text-muted-foreground">{items.length === 0 ? "Ende asnjë mesazh." : "Asnjë mesazh nuk përputhet me kërkimin."}</div>}
      <div className="grid gap-3">
        {filtered.map((m) => (
          <div key={m.id} className={`rounded-2xl border p-5 backdrop-blur shadow-soft ${m.is_read ? "border-border/40 bg-background/50" : "border-primary/30 bg-background/85"}`}>
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                {m.appointment_date && (
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    {m.status === "new" && <span className="rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-primary-foreground">Termin i ri</span>}
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                      📅 {String(m.appointment_date).split("-").reverse().join(".")} · {m.appointment_time}
                    </span>
                    <select
                      value={m.status}
                      onChange={(e) => setStatus(m.id, e.target.value)}
                      className="rounded-full border border-input bg-background px-2.5 py-0.5 text-xs outline-none"
                    >
                      <option value="new">E re</option>
                      <option value="confirmed">E konfirmuar</option>
                      <option value="cancelled">E anuluar</option>
                    </select>
                  </div>
                )}
                <div className="font-semibold">{m.name} <span className="text-xs font-normal text-muted-foreground">· {m.email}</span></div>
                {m.phone && <div className="text-xs text-muted-foreground">{m.phone}</div>}
                {m.subject && <div className="mt-1 text-sm font-medium">{m.subject}</div>}
                <p className="mt-2 text-sm text-foreground/85 whitespace-pre-wrap">{m.message}</p>
                <div className="mt-2 text-[11px] text-muted-foreground">Dërguar më: {new Date(m.created_at).toLocaleString("sq-AL")}</div>
              </div>
              <div className="flex flex-col gap-2 shrink-0">
                <button onClick={() => setReplyTo(m)} className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-white shadow-soft" style={{ background: "var(--gradient-brand)" }}>
                  <Mail className="h-3 w-3" /> Përgjigju
                </button>
                <button onClick={() => toggleRead(m.id, m.is_read)} className="text-xs px-3 py-1.5 rounded-full border border-border hover:bg-muted">
                  {m.is_read ? "Shëno si e palexuar" : "Shëno si e lexuar"}
                </button>
                <button onClick={() => remove(m.id)} className="text-xs px-3 py-1.5 rounded-full border border-border hover:bg-destructive/10 hover:text-destructive">Fshi</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {replyTo && <ReplyModal message={replyTo} onClose={() => setReplyTo(null)} onSent={() => { setReplyTo(null); toggleRead(replyTo.id, false); }} />}
    </div>
  );
}

function ReplyModal({ message, onClose, onSent }: { message: any; onClose: () => void; onSent: () => void }) {
  const [subject, setSubject] = useState(`Re: ${message.subject || "Mesazhi juaj"}`);
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [recipientConfirmed, setRecipientConfirmed] = useState(false);

  const send = async () => {
    if (!body.trim()) { toast.error("Shkruani përgjigjen."); return; }
    if (!recipientConfirmed) { toast.error("Konfirmoni adresën e marrësit para dërgimit."); return; }
    setSending(true);
    try {
      const { data, error } = await supabase.functions.invoke("send-smtp", {
        body: { mode: "reply", message_id: message.id, confirmed_recipient: message.email, subject, message: body },
      });

      let detail: string | null = (data as any)?.error ?? null;
      if (error) {
        // FunctionsHttpError carries the raw Response — read the real message from it.
        const res = (error as any)?.context;
        if (res && typeof res.text === "function") {
          try {
            const txt = await res.text();
            try { detail = JSON.parse(txt)?.error ?? txt; } catch { detail = txt; }
          } catch { /* ignore */ }
        }
        detail = detail || error.message;
      }

      if (detail) { toast.error(detail); return; }
      toast.success("Email u dërgua me sukses");
      onSent();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Dërgimi dështoi.");
    } finally {
      setSending(false);
    }
  };


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="w-full max-w-xl rounded-2xl border border-border bg-background shadow-elegant" onClick={(e) => e.stopPropagation()}>
        <div className="border-b border-border p-5">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Përgjigju</div>
          <div className="mt-1 font-display text-lg">{message.name} <span className="text-sm font-normal text-muted-foreground">· {message.email}</span></div>
        </div>
        <div className="p-5 grid gap-3">
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium">Subjekti</span>
            <input value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium">Mesazhi</span>
            <textarea rows={8} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Shkruani përgjigjen tuaj këtu..." className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
          </label>
          <label className="flex items-start gap-2 text-xs text-muted-foreground">
            <input type="checkbox" checked={recipientConfirmed} onChange={(e) => setRecipientConfirmed(e.target.checked)} className="mt-0.5 h-4 w-4 accent-primary" />
            <span>Konfirmoj dërgimin te <strong className="break-all text-foreground">{message.email}</strong>. Adresa është shkruar nga vizitori dhe nuk është verifikuar.</span>
          </label>
          <div className="rounded-xl bg-muted/50 p-3 text-xs text-muted-foreground">
            <div className="font-medium text-foreground mb-1">Mesazhi origjinal:</div>
            <div className="whitespace-pre-wrap line-clamp-4">{message.message}</div>
          </div>
        </div>
        <div className="flex justify-end gap-2 border-t border-border p-4">
          <button onClick={onClose} className="rounded-full border border-border px-5 py-2 text-sm">Anulo</button>
          <button onClick={send} disabled={sending} className="inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm text-white shadow-soft disabled:opacity-60" style={{ background: "var(--gradient-brand)" }}>
            {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
            {sending ? "Duke dërguar..." : "Dërgo"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------- Bilingual helpers ----------
function bg(value: Bilingual): { al: string; en: string } {
  if (value == null) return { al: "", en: "" };
  if (typeof value === "string") return { al: value, en: value };
  return { al: value.al ?? "", en: value.en ?? "" };
}

function BilingualField({
  label,
  value,
  onChange,
  rows = 1,
}: {
  label: string;
  value: Bilingual;
  onChange: (v: { al: string; en: string }) => void;
  rows?: number;
}) {
  const v = bg(value);
  const Input = rows > 1 ? "textarea" : "input";
  return (
    <div className="rounded-xl border border-border/60 bg-background/60 p-3">
      <div className="mb-2 text-xs font-medium text-foreground">{label}</div>
      <div className="grid gap-2 md:grid-cols-2">
        <label className="block">
          <span className="mb-1 flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-muted-foreground">🇦🇱 Shqip</span>
          <Input
            {...(rows > 1 ? { rows } : { type: "text" })}
            value={v.al}
            onChange={(e: any) => onChange({ ...v, al: e.target.value })}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
          />
        </label>
        <label className="block">
          <span className="mb-1 flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-muted-foreground">🇬🇧 English</span>
          <Input
            {...(rows > 1 ? { rows } : { type: "text" })}
            value={v.en}
            onChange={(e: any) => onChange({ ...v, en: e.target.value })}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
          />
        </label>
      </div>
    </div>
  );
}

function BilingualRichField({
  label,
  value,
  onChange,
  minHeight,
}: {
  label: string;
  value: Bilingual;
  onChange: (v: { al: string; en: string }) => void;
  minHeight?: number;
}) {
  const v = bg(value);
  return (
    <div className="rounded-xl border border-border/60 bg-background/60 p-3">
      <div className="mb-2 text-xs font-medium text-foreground">{label}</div>
      <div className="grid gap-3 lg:grid-cols-2">
        <div>
          <div className="mb-1 flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-muted-foreground">🇦🇱 Shqip</div>
          <div className="rounded-lg border border-input bg-background overflow-hidden">
            <RichTextEditor value={v.al} onChange={(html) => onChange({ ...v, al: html })} minHeight={minHeight} />
          </div>
        </div>
        <div>
          <div className="mb-1 flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-muted-foreground">🇬🇧 English</div>
          <div className="rounded-lg border border-input bg-background overflow-hidden">
            <RichTextEditor value={v.en} onChange={(html) => onChange({ ...v, en: html })} minHeight={minHeight} />
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroLivePreview({ draft }: { draft: any }) {
  const [lang, setLang] = useState<"al" | "en">("al");
  const val = (b: Bilingual) => (lang === "al" ? bg(b).al : bg(b).en);
  const badgeHtml = sanitizeHtml(toRichHtml(val(draft.badge)));
  const titleHtml = sanitizeHtml(toRichHtml(val(draft.title)));
  const subtitleHtml = sanitizeHtml(toRichHtml(val(draft.subtitle)));
  return (
    <div className="rounded-xl border border-border/60 bg-background/60 p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="text-xs font-medium">Live preview</div>
        <div className="flex gap-1 rounded-full border border-border p-0.5">
          {(["al", "en"] as const).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLang(l)}
              className={`rounded-full px-3 py-1 text-[11px] uppercase ${lang === l ? "bg-primary/15 text-primary" : "text-muted-foreground"}`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-border/40 bg-background p-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/70 px-4 py-1.5 text-xs font-medium text-primary shadow-soft">
          <span className="hero-rich uppercase tracking-[0.14em]" dangerouslySetInnerHTML={{ __html: badgeHtml }} />
        </div>
        <h1 className="mt-4 font-display text-3xl leading-[1.05] md:text-5xl">
          <span className="hero-rich text-gradient-brand" dangerouslySetInnerHTML={{ __html: titleHtml }} />
        </h1>
        <div
          className="hero-rich mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base"
          dangerouslySetInnerHTML={{ __html: subtitleHtml }}
        />
        <div className="mt-6 flex flex-wrap gap-3">
          <span className="rounded-full px-6 py-3 text-sm font-semibold text-white" style={{ background: "var(--gradient-brand-strong)" }}>
            {val(draft.ctaContact)}
          </span>
          <span className="rounded-full border border-border px-6 py-3 text-sm font-semibold">{val(draft.ctaServices)}</span>
        </div>
        {draft.image ? (
          <img src={draft.image} alt="Hero" loading="lazy" decoding="async" className="mt-6 w-full max-w-md rounded-2xl" />
        ) : null}
      </div>
    </div>
  );
}




// ---------- Content ----------
function ContentAdmin() {
  const qc = useQueryClient();
  const { data: hero } = useQuery(heroQuery());
  const { data: about } = useQuery(aboutQuery());
  const { data: trust } = useQuery(trustQuery());
  const { data: heroTrust } = useQuery(heroTrustAdminQuery());
  const { data: newsHome } = useQuery(newsHomeQuery());
  const { data: servicesSec } = useQuery(servicesSectionQuery());
  const { data: contactSec } = useQuery(contactSectionQuery());
  const { data: footer } = useQuery(footerQuery());
  const [heroDraft, setHeroDraft] = useState<any>(null);
  const [aboutDraft, setAboutDraft] = useState<any>(null);
  const [trustDraft, setTrustDraft] = useState<{ items: TrustItem[] } | null>(null);
  const [heroTrustDraft, setHeroTrustDraft] = useState<HeroTrustContent | null>(null);
  const [newsHomeDraft, setNewsHomeDraft] = useState<any>(null);
  const [servicesSecDraft, setServicesSecDraft] = useState<any>(null);
  const [contactSecDraft, setContactSecDraft] = useState<any>(null);
  const [footerDraft, setFooterDraft] = useState<any>(null);
  useEffect(() => { if (hero && !heroDraft) setHeroDraft(hero); }, [hero]); // eslint-disable-line
  useEffect(() => { if (about && !aboutDraft) setAboutDraft(about); }, [about]); // eslint-disable-line
  useEffect(() => { if (trust && !trustDraft) setTrustDraft({ items: trust.items ?? [] }); }, [trust]); // eslint-disable-line
  useEffect(() => { if (heroTrust && !heroTrustDraft) setHeroTrustDraft(heroTrust); }, [heroTrust]); // eslint-disable-line
  useEffect(() => { if (newsHome && !newsHomeDraft) setNewsHomeDraft(newsHome); }, [newsHome]); // eslint-disable-line
  useEffect(() => { if (servicesSec && !servicesSecDraft) setServicesSecDraft(servicesSec); }, [servicesSec]); // eslint-disable-line
  useEffect(() => { if (contactSec && !contactSecDraft) setContactSecDraft(contactSec); }, [contactSec]); // eslint-disable-line
  useEffect(() => { if (footer && !footerDraft) setFooterDraft(footer); }, [footer]); // eslint-disable-line

  const save = async (key: string, value: any) => {
    const { error } = await supabase.from("site_content").upsert({ key, value });
    if (error) return toast.error(error.message);
    toast.success("U ruajt");
    resetSiteContentCache();
    qc.invalidateQueries({ queryKey: ["site_content"] });
  };

  // The full trust list (hidden items included) goes to the admin-only record;
  // the publicly readable record receives only the items shown on the site.
  const saveHeroTrust = async (value: HeroTrustContent) => {
    const { error: adminError } = await supabase.from("site_content").upsert({ key: HERO_TRUST_ADMIN_KEY, value: value as any });
    if (adminError) return toast.error(adminError.message);
    await save(HERO_TRUST_PUBLIC_KEY, publicHeroTrust(value));
  };

  if (!heroDraft || !aboutDraft || !trustDraft || !heroTrustDraft || !newsHomeDraft || !servicesSecDraft || !contactSecDraft || !footerDraft) return <Loader2 className="h-5 w-5 animate-spin text-primary" />;

  // ---- Hero Trust Strip helpers ----
  const updateHT = (patch: Partial<HeroTrustContent>) => setHeroTrustDraft({ ...heroTrustDraft, ...patch });
  const updateHTItem = (idx: number, patch: Partial<HeroTrustItem>) => {
    const items = [...heroTrustDraft.items];
    items[idx] = { ...items[idx], ...patch };
    updateHT({ items });
  };
  const addHTItem = () => {
    const nextOrder = (heroTrustDraft.items.reduce((m, i) => Math.max(m, i.sort_order || 0), 0) || 0) + 1;
    updateHT({
      items: [
        ...heroTrustDraft.items,
        { id: crypto.randomUUID?.() ?? String(Date.now()), icon: "BadgeCheck", color: "#0F8B8D", value_al: "0+", value_en: "0+", label_al: "Titull", label_en: "Title", is_active: true, sort_order: nextOrder },
      ],
    });
  };
  const removeHTItem = (idx: number) => updateHT({ items: heroTrustDraft.items.filter((_, i) => i !== idx) });
  const moveHTItem = (idx: number, dir: -1 | 1) => {
    const items = [...heroTrustDraft.items];
    const j = idx + dir;
    if (j < 0 || j >= items.length) return;
    [items[idx], items[j]] = [items[j], items[idx]];
    items.forEach((it, i) => (it.sort_order = i + 1));
    updateHT({ items });
  };

  const iconOptions = ["BadgeCheck", "ShieldCheck", "Briefcase", "TrendingUp", "Award", "Handshake", "Users2", "CheckCircle2", "Target"];

  const updateTrustItem = (idx: number, patch: Partial<TrustItem>) => {
    const items = [...trustDraft.items];
    items[idx] = { ...items[idx], ...patch };
    setTrustDraft({ items });
  };
  const addTrustItem = (type: "stars" | "icon") => {
    setTrustDraft({
      items: [
        ...trustDraft.items,
        type === "stars"
          ? { type: "stars", title_al: "Titull", title_en: "Title" }
          : { type: "icon", icon: "BadgeCheck", color: "#0F8B8D", title_al: "Titull", title_en: "Title" },
      ],
    });
  };
  const removeTrustItem = (idx: number) => {
    setTrustDraft({ items: trustDraft.items.filter((_, i) => i !== idx) });
  };
  const moveTrustItem = (idx: number, dir: -1 | 1) => {
    const items = [...trustDraft.items];
    const j = idx + dir;
    if (j < 0 || j >= items.length) return;
    [items[idx], items[j]] = [items[j], items[idx]];
    setTrustDraft({ items });
  };

  return (
    <div className="grid gap-6">
      {/* HERO */}
      <section className="rounded-2xl border border-border/60 bg-background/80 backdrop-blur p-5 shadow-soft">
        <h3 className="font-display text-xl mb-4">Ballina — Hero</h3>
        <div className="grid gap-3">
          <BilingualRichField label="Titulli kryesor" value={heroDraft.title} onChange={(v) => setHeroDraft({ ...heroDraft, title: v })} minHeight={140} />
          <BilingualRichField label="Nëntitulli / përshkrimi" value={heroDraft.subtitle} onChange={(v) => setHeroDraft({ ...heroDraft, subtitle: v })} minHeight={180} />
          <BilingualRichField label='Badge sipër titullit ("Kontabilitet • Program • Trajnime")' value={heroDraft.badge} onChange={(v) => setHeroDraft({ ...heroDraft, badge: v })} minHeight={120} />
          <div className="grid md:grid-cols-2 gap-3">
            <BilingualField label="Butoni 1 (CTA primar)" value={heroDraft.ctaContact} onChange={(v) => setHeroDraft({ ...heroDraft, ctaContact: v })} />
            <BilingualField label="Butoni 2 (CTA sekondar)" value={heroDraft.ctaServices} onChange={(v) => setHeroDraft({ ...heroDraft, ctaServices: v })} />
          </div>
          <ImageUpload
            label="Imazhi i Hero-s (opsional — zëvendëson vizualin standard)"
            value={heroDraft.image}
            folder="hero"
            responsive
            hint="PNG/JPG deri 5 MB"
            onChange={(url) => setHeroDraft({ ...heroDraft, image: url })}
          />
          <HeroLivePreview draft={heroDraft} />

          <button onClick={() => save("hero", heroDraft)} className="self-start inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm text-white" style={{ background: "var(--gradient-brand)" }}>
            <Save className="h-4 w-4" /> Ruaj Hero
          </button>
        </div>
      </section>

      {/* HERO TRUST STRIP */}
      <section className="rounded-2xl border border-border/60 bg-background/80 backdrop-blur p-5 shadow-soft">
        <div className="flex items-center justify-between mb-1 flex-wrap gap-2">
          <h3 className="font-display text-xl">Ballina — Hero Trust Strip</h3>
          <button onClick={addHTItem} className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs hover:bg-muted">
            <Plus className="h-3 w-3" /> Shto Bllok
          </button>
        </div>
        <p className="text-xs text-muted-foreground mb-4">Shiriti lëvizës i statistikave nën Hero. Blloqet, ikonat, ngjyrat dhe animacioni menaxhohen këtu.</p>

        {/* Motion controls */}
        <div className="grid gap-3 md:grid-cols-3 mb-5 rounded-xl border border-border/60 bg-background/60 p-4">
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase tracking-wider text-muted-foreground">Shpejtësia (sekonda / cikël) — më e lartë = më e ngadaltë</span>
            <input
              type="number"
              min={5}
              max={300}
              value={heroTrustDraft.speed}
              onChange={(e) => updateHT({ speed: Number(e.target.value) || 50 })}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase tracking-wider text-muted-foreground">Drejtimi</span>
            <select
              value={heroTrustDraft.direction}
              onChange={(e) => updateHT({ direction: e.target.value as "left" | "right" })}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="left">Majtas ←</option>
              <option value="right">Djathtas →</option>
            </select>
          </label>
          <label className="flex items-end gap-2 pb-2">
            <input
              type="checkbox"
              checked={heroTrustDraft.pause_on_hover}
              onChange={(e) => updateHT({ pause_on_hover: e.target.checked })}
              className="h-4 w-4"
            />
            <span className="text-sm">Ndalo lëvizjen kur mouse-i hover</span>
          </label>
        </div>

        <div className="grid gap-3">
          {heroTrustDraft.items.map((item, idx) => {
            const Icon = HERO_TRUST_ICONS[item.icon] ?? HERO_TRUST_ICONS.BadgeCheck;
            return (
              <div key={item.id ?? idx} className={`rounded-xl border border-border/60 bg-background/60 p-4 ${item.is_active ? "" : "opacity-60"}`}>
                <div className="flex items-center justify-between mb-3 gap-2 flex-wrap">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <GripVertical className="h-3 w-3" /> #{idx + 1}
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg" style={{ backgroundColor: `${item.color || "#0F8B8D"}1A`, color: item.color || "#0F8B8D" }}>
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="flex gap-1 items-center">
                    <label className="flex items-center gap-1 text-xs mr-2">
                      <input type="checkbox" checked={item.is_active} onChange={(e) => updateHTItem(idx, { is_active: e.target.checked })} className="h-3.5 w-3.5" />
                      Aktiv
                    </label>
                    <button onClick={() => moveHTItem(idx, -1)} className="rounded-full border border-border px-2 py-0.5 text-xs hover:bg-muted">↑</button>
                    <button onClick={() => moveHTItem(idx, 1)} className="rounded-full border border-border px-2 py-0.5 text-xs hover:bg-muted">↓</button>
                    <button onClick={() => removeHTItem(idx)} className="rounded-full border border-border p-1 hover:bg-destructive/10 hover:text-destructive"><Trash2 className="h-3 w-3" /></button>
                  </div>
                </div>
                <div className="grid gap-2 md:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-[10px] uppercase tracking-wider text-muted-foreground">Ikona</span>
                    <select value={item.icon} onChange={(e) => updateHTItem(idx, { icon: e.target.value })}
                      className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm">
                      {HERO_TRUST_ICON_NAMES.map((n) => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[10px] uppercase tracking-wider text-muted-foreground">Ngjyra e ikonës</span>
                    <input type="color" value={item.color ?? "#0F8B8D"} onChange={(e) => updateHTItem(idx, { color: e.target.value })}
                      className="h-10 w-full rounded-lg border border-input bg-background px-2" />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[10px] uppercase tracking-wider text-muted-foreground">🇦🇱 Numri / Titulli (AL)</span>
                    <input type="text" value={item.value_al} onChange={(e) => updateHTItem(idx, { value_al: e.target.value })}
                      className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm" />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[10px] uppercase tracking-wider text-muted-foreground">🇬🇧 Number / Title (EN)</span>
                    <input type="text" value={item.value_en} onChange={(e) => updateHTItem(idx, { value_en: e.target.value })}
                      className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm" />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[10px] uppercase tracking-wider text-muted-foreground">🇦🇱 Përshkrimi (AL)</span>
                    <input type="text" value={item.label_al} onChange={(e) => updateHTItem(idx, { label_al: e.target.value })}
                      className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm" />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[10px] uppercase tracking-wider text-muted-foreground">🇬🇧 Description (EN)</span>
                    <input type="text" value={item.label_en} onChange={(e) => updateHTItem(idx, { label_en: e.target.value })}
                      className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm" />
                  </label>
                </div>
              </div>
            );
          })}
          {heroTrustDraft.items.length === 0 && (
            <div className="text-sm text-muted-foreground text-center py-6">Asnjë bllok. Klikoni "Shto Bllok" për të shtuar.</div>
          )}
        </div>
        <button onClick={() => saveHeroTrust(heroTrustDraft)} className="mt-4 inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm text-white" style={{ background: "var(--gradient-brand)" }}>
          <Save className="h-4 w-4" /> Ruaj Hero Trust Strip
        </button>
      </section>


      {/* ABOUT */}
      <section className="rounded-2xl border border-border/60 bg-background/80 backdrop-blur p-5 shadow-soft">
        <h3 className="font-display text-xl mb-1">Rreth Nesh</h3>
        <p className="text-xs text-muted-foreground mb-4">Titulli, nëntitujt dhe paragrafët e seksionit "Rreth Nesh". Paragrafët mbështesin formatim të pasur (bold, italic, tituj, lista, lidhje).</p>
        <div className="grid gap-3">
          <BilingualField label="Eyebrow (mbi titull)" value={aboutDraft.eyebrow} onChange={(v) => setAboutDraft({ ...aboutDraft, eyebrow: v })} />
          <div className="grid md:grid-cols-2 gap-3">
            <BilingualField label="Titulli — pjesa e parë" value={aboutDraft.titleA} onChange={(v) => setAboutDraft({ ...aboutDraft, titleA: v })} />
            <BilingualField label="Titulli — pjesa e gradientuar" value={aboutDraft.titleB} onChange={(v) => setAboutDraft({ ...aboutDraft, titleB: v })} />
          </div>
          <BilingualRichField label="Hyrje (paragrafi kryesor)" value={aboutDraft.intro} onChange={(v) => setAboutDraft({ ...aboutDraft, intro: v })} />
          <BilingualRichField label="Shërbimet (paragraf)" value={aboutDraft.services} onChange={(v) => setAboutDraft({ ...aboutDraft, services: v })} />
          <BilingualField label='Etiketa "Udhëheqja"' value={aboutDraft.leadershipLabel} onChange={(v) => setAboutDraft({ ...aboutDraft, leadershipLabel: v })} />
          <BilingualRichField label="Udhëheqja (paragraf)" value={aboutDraft.leader} onChange={(v) => setAboutDraft({ ...aboutDraft, leader: v })} />
          <button onClick={() => save("about", aboutDraft)} className="self-start inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm text-white" style={{ background: "var(--gradient-brand)" }}>
            <Save className="h-4 w-4" /> Ruaj Rreth Nesh
          </button>
        </div>
      </section>


      {/* NEWS HOME SECTION */}
      <section className="rounded-2xl border border-border/60 bg-background/80 backdrop-blur p-5 shadow-soft">
        <h3 className="font-display text-xl mb-1">Ballina — Seksioni "Lajme & Njoftime"</h3>
        <p className="text-xs text-muted-foreground mb-4">Tekstet e seksionit "Përditësime Ligjore dhe Tatimore" në Ballinë. Artikujt tërhiqen automatikisht nga moduli Lajmet.</p>
        <div className="grid gap-3">
          <BilingualField label="Badge (mbi titull)" value={newsHomeDraft.badge} onChange={(v) => setNewsHomeDraft({ ...newsHomeDraft, badge: v })} />
          <BilingualField label="Titulli i seksionit" value={newsHomeDraft.title} onChange={(v) => setNewsHomeDraft({ ...newsHomeDraft, title: v })} />
          <BilingualField label="Nëntitulli / përshkrimi" value={newsHomeDraft.subtitle} onChange={(v) => setNewsHomeDraft({ ...newsHomeDraft, subtitle: v })} rows={3} />
          <BilingualField label='Butoni ("Shiko të gjitha")' value={newsHomeDraft.viewAll} onChange={(v) => setNewsHomeDraft({ ...newsHomeDraft, viewAll: v })} />
          <button onClick={() => save("news_home", newsHomeDraft)} className="self-start inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm text-white" style={{ background: "var(--gradient-brand)" }}>
            <Save className="h-4 w-4" /> Ruaj Seksionin
          </button>
        </div>
      </section>

      {/* SERVICES SECTION HEADINGS */}
      <section className="rounded-2xl border border-border/60 bg-background/80 backdrop-blur p-5 shadow-soft">
        <h3 className="font-display text-xl mb-1">Ballina — Seksioni "Shërbimet"</h3>
        <p className="text-xs text-muted-foreground mb-4">Titulli, nëntitulli dhe eyebrow-i i seksionit të Shërbimeve në Ballinë. Kartat menaxhohen te tabi "Shërbimet".</p>
        <div className="grid gap-3">
          <BilingualField label="Eyebrow (mbi titull)" value={servicesSecDraft.eyebrow} onChange={(v) => setServicesSecDraft({ ...servicesSecDraft, eyebrow: v })} />
          <div className="grid md:grid-cols-2 gap-3">
            <BilingualField label="Titulli — pjesa e parë" value={servicesSecDraft.titleA} onChange={(v) => setServicesSecDraft({ ...servicesSecDraft, titleA: v })} />
            <BilingualField label="Titulli — pjesa e gradientuar" value={servicesSecDraft.titleB} onChange={(v) => setServicesSecDraft({ ...servicesSecDraft, titleB: v })} />
          </div>
          <BilingualField label="Nëntitulli / përshkrimi" value={servicesSecDraft.subtitle} onChange={(v) => setServicesSecDraft({ ...servicesSecDraft, subtitle: v })} rows={3} />
          <button onClick={() => save("services_section", servicesSecDraft)} className="self-start inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm text-white" style={{ background: "var(--gradient-brand)" }}>
            <Save className="h-4 w-4" /> Ruaj Seksionin
          </button>
        </div>
      </section>

      {/* CONTACT SECTION HEADINGS */}
      <section className="rounded-2xl border border-border/60 bg-background/80 backdrop-blur p-5 shadow-soft">
        <h3 className="font-display text-xl mb-1">Ballina — Seksioni "Kontakti"</h3>
        <p className="text-xs text-muted-foreground mb-4">Titujt dhe etiketa "Na Ndiqni".</p>
        <div className="grid gap-3">
          <BilingualField label="Eyebrow" value={contactSecDraft.eyebrow} onChange={(v) => setContactSecDraft({ ...contactSecDraft, eyebrow: v })} />
          <div className="grid md:grid-cols-2 gap-3">
            <BilingualField label="Titulli — pjesa e parë" value={contactSecDraft.titleA} onChange={(v) => setContactSecDraft({ ...contactSecDraft, titleA: v })} />
            <BilingualField label="Titulli — pjesa e gradientuar" value={contactSecDraft.titleB} onChange={(v) => setContactSecDraft({ ...contactSecDraft, titleB: v })} />
          </div>
          <BilingualField label="Nëntitulli / përshkrimi" value={contactSecDraft.subtitle} onChange={(v) => setContactSecDraft({ ...contactSecDraft, subtitle: v })} rows={3} />
          <BilingualField label='Etiketa "Na Ndiqni"' value={contactSecDraft.followLabel} onChange={(v) => setContactSecDraft({ ...contactSecDraft, followLabel: v })} />
          <button onClick={() => save("contact_section", contactSecDraft)} className="self-start inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm text-white" style={{ background: "var(--gradient-brand)" }}>
            <Save className="h-4 w-4" /> Ruaj Seksionin
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <section className="rounded-2xl border border-border/60 bg-background/80 backdrop-blur p-5 shadow-soft">
        <h3 className="font-display text-xl mb-1">Footer (Fund faqe)</h3>
        <p className="text-xs text-muted-foreground mb-4">Përshkrimi, titujt e kolonave, copyright dhe linqet ligjore. Rrjetet sociale dhe kontaktet menaxhohen te tabi "Cilësimet".</p>
        <div className="grid gap-3">
          <BilingualField label="Përshkrimi i kompanisë" value={footerDraft.description} onChange={(v) => setFooterDraft({ ...footerDraft, description: v })} rows={3} />
          <div className="grid md:grid-cols-2 gap-3">
            <BilingualField label='Titulli i kolonës "Menuja"' value={footerDraft.menuTitle} onChange={(v) => setFooterDraft({ ...footerDraft, menuTitle: v })} />
            <BilingualField label='Titulli i kolonës "Kontakti"' value={footerDraft.contactTitle} onChange={(v) => setFooterDraft({ ...footerDraft, contactTitle: v })} />
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <BilingualField label='Titulli i kolonës "Orari i Punës"' value={footerDraft.hoursTitle ?? { al: "Orari i Punës", en: "Working Hours" }} onChange={(v) => setFooterDraft({ ...footerDraft, hoursTitle: v })} />
          </div>
          <BilingualField label="Orari i punës (një ditë për rresht)" value={footerDraft.hours ?? { al: "", en: "" }} onChange={(v) => setFooterDraft({ ...footerDraft, hours: v })} rows={8} />


          <div className="grid md:grid-cols-2 gap-3">
            <TextInput label="Emri për copyright (© 2026 ...)" value={footerDraft.copyrightName} onChange={(v) => setFooterDraft({ ...footerDraft, copyrightName: v })} />
            <BilingualField label='Teksti "Të gjitha të drejtat..."' value={footerDraft.rights} onChange={(v) => setFooterDraft({ ...footerDraft, rights: v })} />
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <BilingualField label="Etiketa — Politika e Privatësisë" value={footerDraft.privacyLabel} onChange={(v) => setFooterDraft({ ...footerDraft, privacyLabel: v })} />
            <TextInput label="URL — Politika e Privatësisë" value={footerDraft.privacyUrl} onChange={(v) => setFooterDraft({ ...footerDraft, privacyUrl: v })} />
            <BilingualField label="Etiketa — Kushtet e Përdorimit" value={footerDraft.termsLabel} onChange={(v) => setFooterDraft({ ...footerDraft, termsLabel: v })} />
            <TextInput label="URL — Kushtet e Përdorimit" value={footerDraft.termsUrl} onChange={(v) => setFooterDraft({ ...footerDraft, termsUrl: v })} />
          </div>
          <button onClick={() => save("footer", footerDraft)} className="self-start inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm text-white" style={{ background: "var(--gradient-brand)" }}>
            <Save className="h-4 w-4" /> Ruaj Footer
          </button>
        </div>
      </section>


      {/* TRUST STRIP */}
      <section className="rounded-2xl border border-border/60 bg-background/80 backdrop-blur p-5 shadow-soft">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-xl">Trust Strip (shiriti lëvizës nën Hero)</h3>
          <div className="flex gap-2">
            <button onClick={() => addTrustItem("stars")} className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs hover:bg-muted">
              <Star className="h-3 w-3" /> Shto Yje
            </button>
            <button onClick={() => addTrustItem("icon")} className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs hover:bg-muted">
              <Plus className="h-3 w-3" /> Shto Ikonë
            </button>
          </div>
        </div>
        <div className="grid gap-3">
          {trustDraft.items.map((item, idx) => (
            <div key={idx} className="rounded-xl border border-border/60 bg-background/60 p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  #{idx + 1} — {item.type === "stars" ? "⭐⭐⭐⭐⭐ (5 yje)" : "Ikonë"}
                </div>
                <div className="flex gap-1">
                  <button onClick={() => moveTrustItem(idx, -1)} className="rounded-full border border-border px-2 py-0.5 text-xs hover:bg-muted">↑</button>
                  <button onClick={() => moveTrustItem(idx, 1)} className="rounded-full border border-border px-2 py-0.5 text-xs hover:bg-muted">↓</button>
                  <button onClick={() => removeTrustItem(idx)} className="rounded-full border border-border p-1 hover:bg-destructive/10 hover:text-destructive"><Trash2 className="h-3 w-3" /></button>
                </div>
              </div>
              {item.type === "icon" && (
                <div className="mb-3 grid md:grid-cols-2 gap-2">
                  <label className="block">
                    <span className="mb-1 block text-[10px] uppercase tracking-wider text-muted-foreground">Ikona</span>
                    <select value={item.icon ?? "BadgeCheck"} onChange={(e) => updateTrustItem(idx, { icon: e.target.value })}
                      className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm">
                      {iconOptions.map((n) => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[10px] uppercase tracking-wider text-muted-foreground">Ngjyra</span>
                    <input type="color" value={item.color ?? "#0F8B8D"} onChange={(e) => updateTrustItem(idx, { color: e.target.value })}
                      className="h-10 w-full rounded-lg border border-input bg-background px-2" />
                  </label>
                </div>
              )}
              <div className="grid md:grid-cols-2 gap-2">
                <label className="block">
                  <span className="mb-1 block text-[10px] uppercase tracking-wider text-muted-foreground">🇦🇱 Titulli (AL)</span>
                  <input type="text" value={item.title_al} onChange={(e) => updateTrustItem(idx, { title_al: e.target.value })}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm" />
                </label>
                <label className="block">
                  <span className="mb-1 block text-[10px] uppercase tracking-wider text-muted-foreground">🇬🇧 Title (EN)</span>
                  <input type="text" value={item.title_en} onChange={(e) => updateTrustItem(idx, { title_en: e.target.value })}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm" />
                </label>
              </div>
            </div>
          ))}
          {trustDraft.items.length === 0 && (
            <div className="text-sm text-muted-foreground text-center py-6">Asnjë badge. Klikoni "Shto Yje" ose "Shto Ikonë".</div>
          )}
        </div>
        <button onClick={() => save("trust", trustDraft)} className="mt-4 inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm text-white" style={{ background: "var(--gradient-brand)" }}>
          <Save className="h-4 w-4" /> Ruaj Trust Strip
        </button>
      </section>
    </div>
  );
}

// ---------- Settings (company info + SEO + socials) ----------
function SettingsAdmin() {
  const qc = useQueryClient();
  const { data: company } = useQuery(companyQuery());
  const { data: seo } = useQuery(seoQuery());
  const [c, setC] = useState<any>(null);
  const [s, setS] = useState<any>(null);
  useEffect(() => { if (company && !c) setC(company); }, [company]); // eslint-disable-line
  useEffect(() => { if (seo && !s) setS(seo); }, [seo]); // eslint-disable-line
  const save = async (key: string, value: any) => {
    const { error } = await supabase.from("site_content").upsert({ key, value });
    if (error) return toast.error(error.message);
    toast.success("U ruajt");
    resetSiteContentCache();
    qc.invalidateQueries({ queryKey: ["site_content"] });
  };
  if (!c || !s) return <Loader2 className="h-5 w-5 animate-spin text-primary" />;

  return (
    <div className="grid gap-6">
      <section className="rounded-2xl border border-border/60 bg-background/80 backdrop-blur p-5 shadow-soft">
        <h3 className="font-display text-xl mb-3">Informacioni i Kompanisë</h3>
        <div className="grid gap-3 md:grid-cols-2">
          <TextInput label="Emri" value={c.name} onChange={(v) => setC({ ...c, name: v })} />
          <TextInput label="Telefoni (i shfaqur)" value={c.phone} onChange={(v) => setC({ ...c, phone: v })} />
          <TextInput label="WhatsApp (vetëm shifra)" value={c.whatsapp} onChange={(v) => setC({ ...c, whatsapp: v })} />
          <TextInput label="Email" value={c.email} onChange={(v) => setC({ ...c, email: v })} />
          <div className="md:col-span-2"><TextInput label="Adresa" value={c.address} onChange={(v) => setC({ ...c, address: v })} /></div>
          <div className="md:col-span-2"><TextInput label="Google Maps (adresa/kërkim)" value={c.mapsQuery} onChange={(v) => setC({ ...c, mapsQuery: v })} /></div>
          <div className="md:col-span-2"><BilingualField label="Orari i punës" value={c.workingHours ?? { al: "", en: "" }} onChange={(v) => setC({ ...c, workingHours: v })} /></div>
          <TextInput label="Facebook URL" value={c.facebook} onChange={(v) => setC({ ...c, facebook: v })} />
          <TextInput label="Instagram URL" value={c.instagram} onChange={(v) => setC({ ...c, instagram: v })} />
          <TextInput label="LinkedIn URL" value={c.linkedin} onChange={(v) => setC({ ...c, linkedin: v })} />
          <TextInput label="TikTok URL" value={c.tiktok ?? ""} onChange={(v) => setC({ ...c, tiktok: v })} />
          <TextInput label="YouTube URL" value={c.youtube ?? ""} onChange={(v) => setC({ ...c, youtube: v })} />
        </div>
        <button onClick={() => save("company", c)} className="mt-4 inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm text-white" style={{ background: "var(--gradient-brand)" }}>
          <Save className="h-4 w-4" /> Ruaj
        </button>
      </section>

      <section className="rounded-2xl border border-border/60 bg-background/80 backdrop-blur p-5 shadow-soft">
        <h3 className="font-display text-xl mb-3">SEO</h3>
        <div className="grid gap-3">
          <TextInput label="Titulli (meta)" value={s.title} onChange={(v) => setS({ ...s, title: v })} />
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium">Përshkrimi (meta)</span>
            <textarea rows={2} value={s.description} onChange={(e) => setS({ ...s, description: e.target.value })}
              className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm" />
          </label>
          <TextInput label="Fjalët kyçe" value={s.keywords} onChange={(v) => setS({ ...s, keywords: v })} />
          <button onClick={() => save("seo", s)} className="self-start inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm text-white" style={{ background: "var(--gradient-brand)" }}>
            <Save className="h-4 w-4" /> Ruaj
          </button>
        </div>
      </section>
    </div>
  );
}
