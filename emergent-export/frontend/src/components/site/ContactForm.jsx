import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { SERVICE_TYPES } from "@/data/site";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const field = "w-full rounded-2xl border border-input bg-background/70 px-4 py-3.5 text-[15px] text-foreground placeholder:text-muted-foreground/80 transition-[border-color,box-shadow] duration-200 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15";
const EMPTY = { name: "", email: "", telegram: "", message: "", website: "" };

const Label = ({ htmlFor, children }) => <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium">{children}</label>;

export const ContactForm = ({ defaultService = "other" }) => {
  const [form, setForm] = useState({ ...EMPTY, service_type: defaultService });
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (form.name.trim().length < 2 || !/^\S+@\S+\.\S+$/.test(form.email) || form.message.trim().length < 10) {
      setError("Укажите имя, корректный email и сообщение от 10 символов.");
      return;
    }
    setError("");
    setState("loading");
    try {
      await axios.post(`${API}/contact`, { ...form, telegram: form.telegram || null });
      setState("done");
      toast.success("Заявка отправлена — спасибо!");
      setForm({ ...EMPTY, service_type: defaultService });
    } catch (err) {
      setState("idle");
      setError("Не удалось отправить. Напишите напрямую в Telegram @blvlxx.");
    }
  };

  if (state === "done") {
    return (
      <div className="rounded-[1.75rem] border border-primary/30 bg-primary/5 p-8" role="status" data-testid="contact-success-message">
        <CheckCircle2 className="h-8 w-8 text-primary" />
        <h3 className="mt-4 font-display text-2xl font-bold">Заявка сохранена</h3>
        <p className="mt-2 text-muted-foreground">blvxx ответит на указанный email или в Telegram.</p>
        <button type="button" onClick={() => setState("idle")} className="btn-ghost mt-6" data-testid="contact-send-another-button">Отправить ещё</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5" data-testid="contact-form">
      <div className="grid gap-5 sm:grid-cols-2">
        <div><Label htmlFor="c-name">Имя *</Label><input id="c-name" className={field} value={form.name} onChange={set("name")} autoComplete="name" placeholder="Как к вам обращаться" data-testid="contact-name-input" /></div>
        <div><Label htmlFor="c-email">Email *</Label><input id="c-email" type="email" className={field} value={form.email} onChange={set("email")} autoComplete="email" placeholder="you@company.com" data-testid="contact-email-input" /></div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div><Label htmlFor="c-tg">Telegram</Label><input id="c-tg" className={field} value={form.telegram} onChange={set("telegram")} placeholder="@username" data-testid="contact-telegram-input" /></div>
        <div>
          <Label htmlFor="c-type">Тема</Label>
          <select id="c-type" className={field} value={form.service_type} onChange={set("service_type")} data-testid="contact-project-type-select">
            {SERVICE_TYPES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
      </div>
      <div><Label htmlFor="c-msg">Сообщение *</Label><textarea id="c-msg" rows={5} className={field} value={form.message} onChange={set("message")} placeholder="Какой поток, API или задача? Есть ли sandbox/staging?" data-testid="contact-message-textarea" /></div>
      <input type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} className="hidden" aria-hidden="true" />
      {error && <p role="alert" className="text-sm font-medium text-destructive" data-testid="contact-error-message">{error}</p>}
      <button type="submit" disabled={state === "loading"} className="btn-primary w-full sm:w-fit disabled:opacity-70" data-testid="contact-submit-button">
        {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Отправить заявку
      </button>
    </form>
  );
};
