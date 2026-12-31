"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  leadSchema,
  type LeadFormValues,
} from "@/lib/validations/lead";

const inputClass =
  "mt-2 w-full rounded-xl border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--color-primary)] outline-none transition placeholder:text-slate-400 focus:border-[var(--color-blue)] focus:ring-2 focus:ring-blue-100";

const labelClass =
  "text-sm font-semibold text-[var(--color-primary)]";

function getCookie(name: string): string {
  if (typeof document === "undefined") return "";

  const cookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith(`${name}=`));

  return cookie ? decodeURIComponent(cookie.split("=").slice(1).join("=")) : "";
}

function getTrackingData() {
  const params = new URLSearchParams(window.location.search);

  return {
    utm_source: params.get("utm_source") || "",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
    utm_content: params.get("utm_content") || "",
    utm_term: params.get("utm_term") || "",

    landing_page: window.location.href,
    referrer: document.referrer,

    fbp: getCookie("_fbp"),
    fbc: getCookie("_fbc"),
  };
}

export function ContactForm() {
  const [serverError, setServerError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
      budget: "",
      message: "",
      consent: false,
    },
  });

  const onSubmit = async (values: LeadFormValues) => {
    setServerError("");

    try {
      const payload = {
        ...values,
        ...getTrackingData(),
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ||
            "Unable to submit your enquiry. Please try again."
        );
      }

      // Show success only after the database confirms insertion.
      setSubmitted(true);
      reset();

      // Existing Meta Pixel event listener can respond to this event.
      window.dispatchEvent(new Event("lead-submitted"));
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center"
      >
        <h3 className="text-2xl font-bold text-green-800">
          Thank you for contacting us!
        </h3>

        <p className="mt-3 leading-7 text-green-700">
          Your enquiry has been submitted successfully. Our team will
          review your requirements and get back to you.
        </p>

        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setServerError("");
            reset();
          }}
          className="mt-6 font-bold text-green-800 underline"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Your Name *
          </label>
          <input
            id="name"
            {...register("name")}
            placeholder="Enter your name"
            className={inputClass}
            autoComplete="name"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            placeholder="you@example.com"
            className={inputClass}
            autoComplete="email"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone Number *
          </label>
          <input
            id="phone"
            type="tel"
            {...register("phone")}
            placeholder="+91 98765 43210"
            className={inputClass}
            autoComplete="tel"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="service" className={labelClass}>
            Service Required *
          </label>
          <select
            id="service"
            {...register("service")}
            className={inputClass}
          >
            <option value="">Select a service</option>
            <option value="Website Development">
              Website Development
            </option>
            <option value="Web & App Development">
              Web & App Development
            </option>
            <option value="Meta & Paid Advertising">
              Meta & Paid Advertising
            </option>
            <option value="SEO">Search Engine Optimization</option>
            <option value="Social Media Management">
              Social Media Management
            </option>
            <option value="Video & Creative Editing">
              Video & Creative Editing
            </option>
            <option value="Other">Other</option>
          </select>
          {errors.service && (
            <p className="mt-1 text-xs text-red-600">
              {errors.service.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="budget" className={labelClass}>
          Estimated Budget
        </label>
        <select
          id="budget"
          {...register("budget")}
          className={inputClass}
        >
          <option value="">Select your approximate budget</option>
          <option value="Below ₹10,000">Below ₹10,000</option>
          <option value="₹10,000 - ₹25,000">
            ₹10,000 - ₹25,000
          </option>
          <option value="₹25,000 - ₹50,000">
            ₹25,000 - ₹50,000
          </option>
          <option value="₹50,000 - ₹1,00,000">
            ₹50,000 - ₹1,00,000
          </option>
          <option value="Above ₹1,00,000">
            Above ₹1,00,000
          </option>
          <option value="Not decided">Not decided</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Tell Us About Your Project *
        </label>
        <textarea
          id="message"
          {...register("message")}
          rows={5}
          placeholder="Describe your business, requirements and goals..."
          className={`${inputClass} resize-y`}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600">
            {errors.message.message}
          </p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm leading-6 text-[var(--color-text-secondary)]">
          <input
            type="checkbox"
            {...register("consent")}
            className="mt-1 size-4 accent-[var(--color-pink)]"
          />
          <span>
            I agree to be contacted by Click Booster regarding my
            enquiry. *
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1 text-xs text-red-600">
            {errors.consent.message}
          </p>
        )}
      </div>

      {serverError && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
        >
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center rounded-full bg-[var(--color-pink)] px-7 py-4 text-sm font-bold text-white shadow-[var(--shadow-button)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? "Submitting..." : "Send Enquiry"}
      </button>

      <p className="text-xs text-[var(--color-text-secondary)]">
        Fields marked with * are required. Your information will be
        used to respond to your enquiry.
      </p>
    </form>
  );
}
