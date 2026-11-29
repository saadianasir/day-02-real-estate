"use client";

import { useState } from "react";

type InquiryFormProps = {
  propertyName?: string;
  compact?: boolean;
};

export default function InquiryForm({
  propertyName,
  compact = false,
}: InquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div aria-live="polite" className="form-success">
        <span className="success-mark">✓</span>
        <h3>Thank you for reaching out.</h3>
        <p>
          A member of our team will be in touch shortly to continue the
          conversation.
        </p>
        <button className="text-link" onClick={() => setSubmitted(false)} type="button">
          Send another inquiry <span aria-hidden="true">↗</span>
        </button>
      </div>
    );
  }

  return (
    <form className={`inquiry-form ${compact ? "form-compact" : ""}`} onSubmit={handleSubmit}>
      {!compact && (
        <div className="form-intro">
          <span className="eyebrow">We’re here to help</span>
          <h2>Let’s begin a conversation.</h2>
        </div>
      )}
      {propertyName && (
        <p className="form-property-note">
          Inquiring about <strong>{propertyName}</strong>
        </p>
      )}
      <div className="form-row">
        <label>
          Your name
          <input autoComplete="name" name="name" placeholder="Full name" required />
        </label>
        <label>
          Email address
          <input
            autoComplete="email"
            name="email"
            placeholder="you@example.com"
            required
            type="email"
          />
        </label>
      </div>
      {!compact && (
        <label>
          I’m interested in
          <select defaultValue={propertyName ? "A property" : ""} name="interest" required>
            <option disabled value="">Choose an area</option>
            <option>A property</option>
            <option>Selling a home</option>
            <option>Property consultation</option>
            <option>Investment opportunities</option>
            <option>Something else</option>
          </select>
        </label>
      )}
      <label>
        {compact ? "A note for our team" : "How can we help?"}
        <textarea
          name="message"
          placeholder={
            propertyName
              ? "I’d love to know more about this residence..."
              : "Tell us a little about what you’re looking for..."
          }
          required
          rows={compact ? 3 : 4}
        />
      </label>
      <button className="button button-dark form-submit" type="submit">
        Send inquiry <span aria-hidden="true">↗</span>
      </button>
      <p className="form-privacy">
        Your details are treated with the utmost discretion.
      </p>
    </form>
  );
}
