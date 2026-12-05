import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CONTACT_LIMITS, charLength, validateContact } from "../../src/lib/validation";

const ok = { name: "Aigerim", reply: "", message: "Hello, nice website!" };

describe("contact form validation (FR-08, AC-09, AC-10)", () => {
  it("accepts a valid message", () => {
    expect(validateContact(ok)).toEqual({});
  });

  it("requires a name and a message of at least 10 characters", () => {
    expect(validateContact({ name: "  ", reply: "", message: "short" })).toEqual({
      name: "nameRequired",
      message: "messageTooShort",
    });
  });

  it("rejects values over the limits", () => {
    expect(
      validateContact({
        name: "a".repeat(CONTACT_LIMITS.nameMax + 1),
        reply: "b".repeat(CONTACT_LIMITS.replyMax + 1),
        message: "c".repeat(CONTACT_LIMITS.messageMax + 1),
      }),
    ).toEqual({ name: "nameTooLong", reply: "replyTooLong", message: "messageTooLong" });
  });

  it("counts Kazakh letters as one character each", () => {
    expect(charLength("Сәлем, әлем")).toBe(11);
    expect(validateContact({ ...ok, message: "Қайырлы күн!" })).toEqual({});
  });

  it("uses the same limits as contact.php (client and server agree)", () => {
    const php = readFileSync(new URL("../../public/contact.php", import.meta.url), "utf8");
    const constant = (name: string) => Number(php.match(new RegExp(`const ${name} = (\\d+);`))?.[1]);
    expect(constant("NAME_MAX")).toBe(CONTACT_LIMITS.nameMax);
    expect(constant("REPLY_MAX")).toBe(CONTACT_LIMITS.replyMax);
    expect(constant("MESSAGE_MIN")).toBe(CONTACT_LIMITS.messageMin);
    expect(constant("MESSAGE_MAX")).toBe(CONTACT_LIMITS.messageMax);
  });
});
