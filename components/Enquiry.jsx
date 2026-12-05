"use client";
import { useState } from "react";
import { brand, enquiryTypes } from "../data/site";
const fields = [
  ["fullName", "Full Name", "text", "name", 100],
  ["company", "Company Name", "text", "organization", 160],
  ["email", "Business Email", "email", "email", 254],
  ["market", "Country / Market", "text", "country-name", 100],
  ["phone", "Phone Number", "tel", "tel", 40],
];
export default function Enquiry({ enabled, initialType, subject }) {
  const [status, setStatus] = useState("idle");
  async function submit(event) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    if (!enabled) {
      const lines = [
        "Rishaal Industries — Business enquiry",
        "",
        fields.fullName,
        fields.company,
        fields.email,
        fields.market,
        fields.phone,
        "",
        fields.type,
        fields.message,
      ];
      const subject = encodeURIComponent("Trade enquiry — " + fields.type);
      window.location.href = "mailto:" + brand.email + "?subject=" + subject + "&body=" + encodeURIComponent(lines.join("\n"));
      setStatus("draft");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        body: JSON.stringify(fields),
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) throw new Error("Delivery failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }
  return (
    <form onSubmit={submit} className="row g-3">
      {fields.map(([name, label, type, autocomplete, max]) => (
        <div className="col-sm-6" key={name}>
          <label htmlFor={name}>
            {label}
            {name === "phone" && " (optional)"}
          </label>
          <input
            className="form-control"
            id={name}
            name={name}
            type={type}
            autoComplete={autocomplete}
            required={name !== "phone"}
            maxLength={max}
          />
        </div>
      ))}
      <div className="col-sm-6">
        <label htmlFor="type">Enquiry Type</label>
        <select
          className="form-select"
          id="type"
          name="type"
          defaultValue={initialType}
          required
        >
          <option value="">Select an enquiry type</option>
          {enquiryTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="col-12">
        <label htmlFor="message">Message</label>
        <textarea
          className="form-control"
          id="message"
          name="message"
          rows="4"
          maxLength="3000"
          required
          defaultValue={
            subject
              ? "I would like more information about " + subject + "."
              : ""
          }
        />
      </div>
      <div className="col-12">
        <p className="form-note">
          {enabled ? (
            <>
              Read our <a href="/information/privacy-policy">Privacy Policy</a>{" "}
              before submitting.
            </>
          ) : (
            "Your email app will open with your details filled in. Send the draft to complete your enquiry."
          )}
        </p>
        <button
          className="button red"
          disabled={status === "sending"}
        >
          {status === "sending" ? "Sending…" : enabled ? "Submit Business Enquiry ↗" : "Prepare Email Enquiry ↗"}
        </button>
        <p role="status" className="mt-2">
          {status === "draft" ? "Send the draft from your email app. You can also write directly to hello@rishaals.com." : status === "sent"
            ? "Thank you. Your enquiry has been received."
            : status === "failed"
              ? "Delivery could not be confirmed. Please try again later."
              : ""}
        </p>
      </div>
    </form>
  );
}
