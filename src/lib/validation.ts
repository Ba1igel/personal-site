// Contact form rules. public/contact.php checks the same limits on the server;
// keep CONTACT_LIMITS and the PHP constants in step (see tests/unit/validation.test.ts).

export const CONTACT_LIMITS = {
  nameMax: 60,
  replyMax: 80,
  messageMin: 10,
  messageMax: 1000,
} as const;

export interface ContactInput {
  name: string;
  reply: string;
  message: string;
}

export type ContactErrorKey =
  | "nameRequired"
  | "nameTooLong"
  | "replyTooLong"
  | "messageTooShort"
  | "messageTooLong";

export type ContactErrors = Partial<Record<keyof ContactInput, ContactErrorKey>>;

/** Length in user-visible characters, so Kazakh and Cyrillic letters count as one. */
export function charLength(value: string): number {
  return Array.from(value).length;
}

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  const name = input.name.trim();
  const reply = input.reply.trim();
  const message = input.message.trim();

  if (!name) errors.name = "nameRequired";
  else if (charLength(name) > CONTACT_LIMITS.nameMax) errors.name = "nameTooLong";

  if (charLength(reply) > CONTACT_LIMITS.replyMax) errors.reply = "replyTooLong";

  if (charLength(message) < CONTACT_LIMITS.messageMin) errors.message = "messageTooShort";
  else if (charLength(message) > CONTACT_LIMITS.messageMax) errors.message = "messageTooLong";

  return errors;
}
