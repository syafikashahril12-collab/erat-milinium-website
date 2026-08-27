"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      company: formData.get("company"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send enquiry.");
      }

      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  }

  if (status === "sent") {
    return (
      <div className="border border-rig/40 bg-rig/5 p-6">
        <p className="font-display uppercase tracking-wide text-harbor">
          Enquiry received.
        </p>
        <p className="mt-2 text-sm text-harbor/70">
          Thanks — someone from our team will get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="name"
            className="font-display text-xs uppercase tracking-widest text-harbor"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="border border-steel/50 bg-white px-4 py-3 text-sm text-harbor outline-none focus:border-rig"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label
            htmlFor="company"
            className="font-display text-xs uppercase tracking-widest text-harbor"
          >
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            className="border border-steel/50 bg-white px-4 py-3 text-sm text-harbor outline-none focus:border-rig"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="email"
            className="font-display text-xs uppercase tracking-widest text-harbor"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="border border-steel/50 bg-white px-4 py-3 text-sm text-harbor outline-none focus:border-rig"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label
            htmlFor="phone"
            className="font-display text-xs uppercase tracking-widest text-harbor"
          >
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="border border-steel/50 bg-white px-4 py-3 text-sm text-harbor outline-none focus:border-rig"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="message"
          className="font-display text-xs uppercase tracking-widest text-harbor"
        >
          What do you need moved?
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="border border-steel/50 bg-white px-4 py-3 text-sm text-harbor outline-none focus:border-rig"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600">
          {errorMessage || "Something went wrong. Please try again."}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-2 w-fit bg-rig px-8 py-3 font-display text-sm uppercase tracking-widest text-harbor transition-transform hover:scale-[1.03] disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send Enquiry"}
      </button>
    </form>
  );
}
