import { useId, useState, type FormEvent } from "react";
import { useLang } from "../lib/i18n";

/* A feliratkozás címzettje — egy helyen átírható. */
export const CONTACT_EMAIL = "contact@plori.hu";

function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
}

/* Egyetlen CTA-form: az email klienseddel küldött levélben jelentkezel fel.
   Nincs szerver, nincs kamu „siker” — amit elküldesz, az tényleg megérkezik. */
export function SignupForm({ compact = false }: { compact?: boolean }) {
  const { t } = useLang();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const inputId = `signup-email-${uid}`;
  const errorId = `signup-error-${uid}`;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const email = value.trim();
    if (!isEmail(email)) {
      setError(t.signup.error);
      return;
    }
    setError(null);
    const mailSubject = encodeURIComponent(t.signup.subject);
    const body = encodeURIComponent(t.signup.body.replace("{email}", email));
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${mailSubject}&body=${body}`;
    setDone(true);
  };

  if (done) {
    return (
      <p role="status" className="border-l-2 border-accent bg-accent/10 px-4 py-3 text-[15px] dark:border-glow dark:bg-glow/10">
        {t.signup.done}
      </p>
    );
  }

  return (
    <form onSubmit={submit} noValidate className={compact ? "" : "max-w-md"}>
      <label htmlFor={inputId} className="mb-2 block text-sm font-medium">
        {t.signup.label}
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id={inputId}
          name="email"
          type="email"
          autoComplete="email"
          placeholder={t.signup.placeholder}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            if (error) setError(null);
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="h-12 flex-1 rounded-md border border-ink/25 bg-white px-4 text-[16px] text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none dark:border-white/25 dark:bg-[#0d0d0c] dark:text-bone dark:placeholder:text-ash/70 dark:focus:border-glow"
        />
        <button
          type="submit"
          className="h-12 shrink-0 rounded-md bg-accent px-6 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-accent-ink dark:bg-glow dark:text-black dark:hover:bg-[#8cecfb]"
        >
          {t.signup.button}
        </button>
      </div>
      {error && (
        <p id={errorId} role="alert" className="mt-2 text-sm font-medium text-red-700 dark:text-red-400">
          {error}
        </p>
      )}
      {!compact && (
        <p className="mt-3 text-[13px] leading-relaxed text-muted dark:text-ash">
          {t.signup.note}
        </p>
      )}
    </form>
  );
}

