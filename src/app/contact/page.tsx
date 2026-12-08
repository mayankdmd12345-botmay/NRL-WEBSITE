"use client";

import React, { useState } from "react";
import {
  Mail,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
  Clock,
  Sparkles,
  Shield,
  Youtube,
  Instagram,
  MessageSquare,
  Github,
} from "lucide-react";
import { useData } from "@/context/DataContext";
import ScrollReveal from "@/components/common/ScrollReveal";
import SignalRadarIllustration from "@/components/contact/SignalRadarIllustration";
import GlowingEdgeCard from "@/components/common/GlowingEdgeCard";

export default function ContactPage() {
  const { siteSettings, addContactSubmission } = useData();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "", // Spam prevention field
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [gmailUrl, setGmailUrl] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<"formsubmit" | "fallback" | "">("");

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) {
      newErrors.message = "Message cannot be empty";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message should be at least 10 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");

    // Spam honeypot check
    if (formData.honeypot) {
      console.warn("Spam bot detected via honeypot.");
      return;
    }

    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitSuccess(false);

    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || "Failed to send inquiry.");
      }

      // Also save locally for Admin Dashboard preview
      addContactSubmission(payload);

      setGmailUrl(data.gmailComposeUrl || "");
      setDeliveryMethod(data.method || "formsubmit");
      setSubmitSuccess(true);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        honeypot: "",
      });
    } catch (err: any) {
      setSubmitError(err?.message || "Failed to submit inquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* HEADER */}
        <div className="border-b border-[#273449] pb-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full text-xs font-bold font-tech uppercase tracking-widest bg-[#168CFF]/15 text-[#168CFF] border border-[#168CFF]/30">
              GET IN TOUCH
            </span>
            <span className="text-xs font-mono text-[#7E8B9F]">
              TEAM 11 CM SHRI â€¢ ROHINI, DELHI
            </span>
          </div>

          <h1 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white uppercase tracking-tight">
            CONTACT <span className="text-[#168CFF]">OUR TEAM</span>
          </h1>
          <p className="mt-2 text-base text-[#E91E79] font-tech tracking-wider font-semibold">
            Inquiries, Collaboration, Mentorship & League Questions
          </p>
          <p className="mt-4 text-sm sm:text-base text-[#B8C1D1] max-w-3xl leading-relaxed">
            Have questions about our robot design, wave energy engineering research, or team outreach? Reach out to our student leaders and mentors below.
          </p>
        </div>

        {/* GMAIL DELIVERY INFO BANNER */}
        <div className="bg-[#101827]/85 border border-[#273449] rounded-lg p-4 flex items-start gap-3 text-xs text-[#B8C1D1]">
          <Mail className="w-5 h-5 text-[#168CFF] flex-shrink-0 mt-0.5" />
          <div>
            <strong className="text-white block mb-0.5">Direct Gmail Inquiry System:</strong>
            <span>
              Inquiries submitted here are routed directly to{" "}
              <a href="mailto:team11cmshri@gmail.com" className="text-[#168CFF] font-mono underline">
                team11cmshri@gmail.com
              </a>{" "}
              via our Gmail delivery service, with a one-click Gmail Compose option included.
            </span>
          </div>
        </div>

        {/* CONTACT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Contact Information (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <SignalRadarIllustration />
            <ScrollReveal animation="fade-right" delay={100} duration={260}>
            <GlowingEdgeCard className="rounded-xl" innerClassName="p-6 space-y-5">
              <h3 className="font-heading font-black text-xl text-white uppercase tracking-tight">
                Team Details
              </h3>

              <div className="space-y-4 text-xs text-[#B8C1D1]">
                <div className="flex items-start gap-3">
                  <Shield className="w-4 h-4 text-[#E91E79] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Official Designation</span>
                    <span>{siteSettings.teamName} (Team No. {siteSettings.teamNumber})</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#168CFF] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Institution</span>
                    <span>{siteSettings.school}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#E91E79] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Contact Email</span>
                    <a
                      href={`mailto:${siteSettings.contactEmail}`}
                      className="text-[#168CFF] hover:text-[#E91E79] font-mono transition-colors underline underline-offset-2"
                    >
                      {siteSettings.contactEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#168CFF] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Response Expectation</span>
                    <span>Replies typically handled within 48 to 72 hours by team captains.</span>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-[#273449]">
                <span className="text-xs font-heading font-bold text-white uppercase tracking-wider block mb-3">
                  Official Channels
                </span>
                <div className="space-y-2.5 mb-4">
                  <a
                    href={siteSettings.socials.instagram || "https://www.instagram.com/team11cmshri?utm_source=ig_web_button_share_sheet&jplx=ZDNlZDc0MzIxNw=="}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#080D19] border border-[#273449] hover:border-[#E91E79] text-xs text-[#B8C1D1] hover:text-white transition-colors group"
                  >
                    <span className="flex items-center gap-2.5">
                      <Instagram className="w-4 h-4 text-[#E91E79]" />
                      <span className="font-semibold text-white">Instagram</span>
                    </span>
                    <span className="font-mono text-[11px] text-[#E91E79] group-hover:underline">@team11cmshri</span>
                  </a>
                  <a
                    href={siteSettings.socials.youtube || "https://www.youtube.com/@Team11CMshriRohini"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#080D19] border border-[#273449] hover:border-[#168CFF] text-xs text-[#B8C1D1] hover:text-white transition-colors group"
                  >
                    <span className="flex items-center gap-2.5">
                      <Youtube className="w-4 h-4 text-[#FF0000]" />
                      <span className="font-semibold text-white">YouTube</span>
                    </span>
                    <span className="font-mono text-[11px] text-[#168CFF] group-hover:underline">@Team11CMshriRohini</span>
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={siteSettings.socials.youtube || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded bg-[#080D19] border border-[#273449] text-[#B8C1D1] hover:text-[#E91E79] hover:border-[#E91E79] transition-colors"
                    aria-label="YouTube Channel"
                  >
                    <Youtube className="w-4 h-4" />
                  </a>
                  <a
                    href={siteSettings.socials.instagram || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded bg-[#080D19] border border-[#273449] text-[#B8C1D1] hover:text-[#E91E79] hover:border-[#E91E79] transition-colors"
                    aria-label="Instagram Account"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={siteSettings.socials.discord || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded bg-[#080D19] border border-[#273449] text-[#B8C1D1] hover:text-[#168CFF] hover:border-[#168CFF] transition-colors"
                    aria-label="Discord Server"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </a>
                  <a
                    href={siteSettings.socials.github || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded bg-[#080D19] border border-[#273449] text-[#B8C1D1] hover:text-white hover:border-[#168CFF] transition-colors"
                    aria-label="GitHub Repository"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </GlowingEdgeCard>
            </ScrollReveal>
          </div>

          {/* Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <ScrollReveal animation="fade-left" delay={150} duration={600}>
              <GlowingEdgeCard className="rounded-lg" innerClassName="p-6 sm:p-8">
            <h3 className="font-heading font-black text-xl text-white uppercase tracking-tight mb-2">
              Send a Message
            </h3>
            <p className="text-xs text-[#B8C1D1] mb-6">
              Complete the fields below to submit an inquiry to our team.
            </p>

            {submitSuccess && (
              <div className="mb-6 p-4 rounded bg-emerald-950/60 border border-emerald-600/60 text-emerald-300 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-emerald-400" />
                  <div>
                    <strong className="block font-semibold">
                      {deliveryMethod === "formsubmit"
                        ? "Inquiry Sent to team11cmshri@gmail.com!"
                        : "Inquiry Ready for Gmail!"}
                    </strong>
                    <span>
                      Your message has been submitted to our team Gmail ({siteSettings.contactEmail}).
                    </span>
                  </div>
                </div>
                {gmailUrl && (
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/50 text-white font-semibold whitespace-nowrap transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Open in Gmail</span>
                  </a>
                )}
              </div>
            )}

            {submitError && (
              <div className="mb-6 p-4 rounded bg-red-950/60 border border-red-600/60 text-red-300 text-xs flex items-start gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-400" />
                <div>{submitError}</div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              
              {/* Spam Honeypot Field (hidden from real users) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="hp_field">Do not fill this field</label>
                <input
                  type="text"
                  id="hp_field"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.honeypot}
                  onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                />
              </div>

              {/* Name & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#B8C1D1] mb-1">
                    Your Name <span className="text-[#E91E79]">*</span>
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    required
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: "" });
                    }}
                    placeholder="e.g. Rahul Sharma"
                    className={`w-full bg-[#080D19] border ${
                      errors.name ? "border-red-500" : "border-[#273449]"
                    } focus:border-[#168CFF] rounded px-3.5 py-2.5 text-xs text-white placeholder-[#7E8B9F] outline-none transition-colors`}
                  />
                  {errors.name && <span className="text-[11px] text-red-400 mt-1 block">{errors.name}</span>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#B8C1D1] mb-1">
                    Your Email <span className="text-[#E91E79]">*</span>
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    required
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: "" });
                    }}
                    placeholder="name@example.com"
                    className={`w-full bg-[#080D19] border ${
                      errors.email ? "border-red-500" : "border-[#273449]"
                    } focus:border-[#168CFF] rounded px-3.5 py-2.5 text-xs text-white placeholder-[#7E8B9F] outline-none transition-colors`}
                  />
                  {errors.email && <span className="text-[11px] text-red-400 mt-1 block">{errors.email}</span>}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#B8C1D1] mb-1">
                  Subject <span className="text-[#E91E79]">*</span>
                </label>
                <input
                  type="text"
                  id="contact-subject"
                  required
                  value={formData.subject}
                  onChange={(e) => {
                    setFormData({ ...formData, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: "" });
                  }}
                  placeholder="e.g. NRL 2026 Strategy Collaboration"
                  className={`w-full bg-[#080D19] border ${
                    errors.subject ? "border-red-500" : "border-[#273449]"
                  } focus:border-[#168CFF] rounded px-3.5 py-2.5 text-xs text-white placeholder-[#7E8B9F] outline-none transition-colors`}
                />
                {errors.subject && <span className="text-[11px] text-red-400 mt-1 block">{errors.subject}</span>}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#B8C1D1] mb-1">
                  Message <span className="text-[#E91E79]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: "" });
                  }}
                  placeholder="Enter your message or inquiry here..."
                  className={`w-full bg-[#080D19] border ${
                    errors.message ? "border-red-500" : "border-[#273449]"
                  } focus:border-[#168CFF] rounded px-3.5 py-2.5 text-xs text-white placeholder-[#7E8B9F] outline-none transition-colors resize-y`}
                />
                {errors.message && <span className="text-[11px] text-red-400 mt-1 block">{errors.message}</span>}
              </div>

              {/* Submit & Direct Gmail Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-gradient-to-r from-[#E91E79] via-[#8B5CF6] to-[#168CFF] hover:opacity-95 text-white font-heading font-bold text-xs uppercase tracking-wider transition-opacity disabled:opacity-50 cursor-pointer shadow focus:outline-none focus:ring-2 focus:ring-[#E91E79]"
                >
                  {isSubmitting ? (
                    <span>Sending to Gmail...</span>
                  ) : (
                    <>
                      <span>Send to Team Gmail</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=team11cmshri@gmail.com&su=${encodeURIComponent(
                    formData.subject || "Inquiry for TEAM 11 CM SHRI"
                  )}&body=${encodeURIComponent(formData.message || "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-[#080D19] hover:bg-[#162032] border border-[#273449] hover:border-[#168CFF] text-white font-heading font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#168CFF]" />
                  <span>Compose in Gmail</span>
                </a>
              </div>
            </form>
              </GlowingEdgeCard>
            </ScrollReveal>
          </div>

        </div>

      </div>
    </div>
  );
}

