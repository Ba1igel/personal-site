import { Alert, Button, Card, Description, FieldError, Input, Label, TextArea, TextField } from "@heroui/react";
import { useRef, useState, type FormEvent } from "react";
import { GITHUB_URL, TELEGRAM_HANDLE, TELEGRAM_URL } from "../content/projects";
import { ExternalLink } from "../components/ExternalLink";
import { useI18n } from "../components/I18nContext";
import { ArrowIcon, GitHubIcon, SendIcon } from "../components/icons";
import { PageTitle, SectionTitle } from "../components/PageTitle";
import { CONTACT_LIMITS, charLength, validateContact, type ContactErrors, type ContactInput } from "../lib/validation";
import { sendContact, type SendResult } from "../lib/contactApi";

const EMPTY: ContactInput = { name: "", reply: "", message: "" };

export function Contact() {
  const { lang, t } = useI18n();
  const c = t.contact;
  const [values, setValues] = useState<ContactInput>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | SendResult>("idle");
  // Honeypot: hidden from people, filled in by simple spam bots
  const [website, setWebsite] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const set = (field: keyof ContactInput) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    // Re-check a field that already shows an error, so the message disappears once fixed
    if (errors[field]) setErrors(validateContact({ ...values, [field]: value }));
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = (["name", "reply", "message"] as const).find((f) => found[f]);
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    const result = await sendContact({ ...values, lang, website });
    setStatus(result);
    if (result === "ok") setValues(EMPTY);
  }

  const err = (field: keyof ContactInput) => (errors[field] ? c.errors[errors[field]] : undefined);

  return (
    <>
      <PageTitle title={c.title} intro={c.intro} />

      <section aria-labelledby="channels-title">
        <h2 id="channels-title" className="sr-only">
          {c.channelsTitle}
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {[
            { href: TELEGRAM_URL, icon: <SendIcon size={26} />, name: "Telegram", handle: TELEGRAM_HANDLE, text: c.telegramText },
            { href: GITHUB_URL, icon: <GitHubIcon size={26} />, name: "GitHub", handle: "Ba1igel", text: c.githubText },
          ].map((ch) => (
            <li key={ch.name}>
              <ExternalLink
                href={ch.href}
                className="group flex items-center gap-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)]"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  {ch.icon}
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="font-semibold">
                    {ch.name} · {ch.handle}
                  </span>
                  <span className="text-sm text-[var(--muted)]">{ch.text}</span>
                </span>
                <ArrowIcon className="ml-auto shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-1" />
              </ExternalLink>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <section aria-labelledby="form-title">
          <Card>
            <Card.Header>
              <Card.Title render={(props) => <h2 {...props} id="form-title" />} className="text-xl">
                {c.formTitle}
              </Card.Title>
              <Card.Description>{c.formIntro}</Card.Description>
            </Card.Header>
            <Card.Content>
              <form ref={formRef} noValidate onSubmit={onSubmit} className="flex flex-col gap-5" aria-describedby="form-status">
                <TextField
                  name="name"
                  value={values.name}
                  onChange={set("name")}
                  isRequired
                  isInvalid={!!errors.name}
                  validationBehavior="aria"
                  autoComplete="name"
                  fullWidth
                >
                  <Label>{c.fields.name}</Label>
                  <Input variant="secondary" maxLength={CONTACT_LIMITS.nameMax + 20} />
                  <FieldError>{err("name")}</FieldError>
                </TextField>

                <TextField
                  name="reply"
                  value={values.reply}
                  onChange={set("reply")}
                  isInvalid={!!errors.reply}
                  validationBehavior="aria"
                  fullWidth
                >
                  <Label>{c.fields.reply}</Label>
                  <Input variant="secondary" />
                  <Description>{c.fields.replyHint}</Description>
                  <FieldError>{err("reply")}</FieldError>
                </TextField>

                <TextField
                  name="message"
                  value={values.message}
                  onChange={set("message")}
                  isRequired
                  isInvalid={!!errors.message}
                  validationBehavior="aria"
                  fullWidth
                >
                  <Label>{c.fields.message}</Label>
                  <TextArea variant="secondary" rows={6} />
                  <Description>
                    {c.fields.messageHint} ({charLength(values.message.trim())}/{CONTACT_LIMITS.messageMax})
                  </Description>
                  <FieldError>{err("message")}</FieldError>
                </TextField>

                {/* Honeypot, hidden from sighted users and from assistive technology */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label>
                    Website
                    <input tabIndex={-1} autoComplete="off" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} />
                  </label>
                </div>

                <div id="form-status" aria-live="polite">
                  {status === "ok" && (
                    <Alert status="success">
                      <Alert.Indicator />
                      <Alert.Content>
                        <Alert.Description>{c.success}</Alert.Description>
                      </Alert.Content>
                    </Alert>
                  )}
                  {(status === "error" || status === "rate") && (
                    <Alert status="danger">
                      <Alert.Indicator />
                      <Alert.Content>
                        <Alert.Description>
                          {status === "rate" ? c.rateLimited : c.failure}{" "}
                          <ExternalLink className="underline" href={TELEGRAM_URL}>
                            Telegram {TELEGRAM_HANDLE}
                          </ExternalLink>
                        </Alert.Description>
                      </Alert.Content>
                    </Alert>
                  )}
                </div>

                <Button type="submit" size="lg" isDisabled={status === "sending"} className="w-full sm:w-fit">
                  {status === "sending" ? c.sending : c.submit}
                </Button>
              </form>
            </Card.Content>
          </Card>
        </section>

        <section aria-labelledby="privacy" className="scroll-mt-24">
          <SectionTitle id="privacy">{c.privacyTitle}</SectionTitle>
          <ul className="flex list-disc flex-col gap-3 pl-5 text-[var(--muted)]">
            {c.privacy.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
