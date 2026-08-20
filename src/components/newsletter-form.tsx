"use client";

import { type FormEvent, useId, useState } from "react";

const emailPattern = /^\S+@\S+\.\S+$/;

type NewsletterMessage = {
  type: "error" | "success";
  text: string;
};

export function NewsletterForm() {
  const emailInputId = useId();
  const messageId = useId();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<NewsletterMessage | null>(null);
  const hasError = message?.type === "error";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!emailPattern.test(email)) {
      setMessage({ type: "error", text: "Enter a valid email address." });
      return;
    }

    setEmail("");
    setMessage({ type: "success", text: "You're on the list." });
  }

  return (
    <form className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]" onSubmit={handleSubmit} noValidate>
      <label className="sr-only" htmlFor={emailInputId}>
        Email address
      </label>
      <input
        id={emailInputId}
        name="email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email address"
        aria-invalid={hasError ? true : undefined}
        aria-describedby={message ? messageId : undefined}
        className="focus-ring min-h-12 border border-white/15 bg-ink px-4 text-sm text-bone placeholder:text-ash"
      />
      <button
        type="submit"
        aria-label="Join newsletter"
        className="focus-ring min-h-12 border border-steel bg-steel px-5 text-sm font-black uppercase text-ink transition hover:bg-bone"
      >
        Join
      </button>
      {message ? (
        <p id={messageId} className="text-sm text-ash sm:col-span-2" aria-live="polite">
          {message.text}
        </p>
      ) : null}
    </form>
  );
}
