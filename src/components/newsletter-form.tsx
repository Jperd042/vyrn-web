"use client";

import { type FormEvent, useId, useState } from "react";

const emailPattern = /^\S+@\S+\.\S+$/;

export function NewsletterForm() {
  const emailInputId = useId();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!emailPattern.test(email)) {
      setMessage("Enter a valid email address.");
      return;
    }

    setEmail("");
    setMessage("You're on the list.");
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
        <p className="text-sm text-ash sm:col-span-2" aria-live="polite">
          {message}
        </p>
      ) : null}
    </form>
  );
}
