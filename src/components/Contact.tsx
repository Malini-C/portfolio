import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
  Linkedin,
  Github,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { personalInfo } from "../data";
import emailjs from "@emailjs/browser";
export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formErrors, setFormErrors] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [formState, setFormState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear errors as user types
    if (formErrors[name as keyof typeof formErrors]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const errors = { name: "", email: "", message: "" };
    let isValid = true;

    if (!formData.name.trim()) {
      errors.name = "Full name is required";
      isValid = false;
    }

    if (!formData.email.trim()) {
      errors.email = "Email address is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Please provide a valid email";
      isValid = false;
    }

    if (!formData.message.trim()) {
      errors.message = "Message content is required";
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setFormState("submitting");

    try {
      await emailjs.send(
        "service_6terd1g",
        "template_8t5sqk2",
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        "LcsVpeWmXMdjYfZhB",
      );

      setFormState("success");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      setFormState("error");
    }
  };
  return (
    <section
      id="contact"
      className="py-20 bg-slate-50 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-800/80 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            Get In Touch
          </h2>
          <div className="h-1 w-12 bg-blue-600 dark:bg-indigo-500 rounded-full mx-auto mb-4" />
          <p className="font-sans text-slate-600 dark:text-slate-400">
            Have a question or looking to recruit an eager, skilled Software
            Engineer? Reach out directly using the form or through my
            professional channels.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          {/* Left Channel Info Grid */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Contact Information
            </h3>
            <p className="font-sans text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              Feel free to call, email, or write to me. I am highly responsive
              and available to speak about technical software internships or
              permanent full-time positions.
            </p>

            <div className="space-y-4">
              {/* 1. Email */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 shadow-sm">
                <div className="h-10 w-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    EMAIL ADDRESS
                  </span>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="font-sans text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-blue-600 transition-colors"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              {/* 2. Phone */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 shadow-sm">
                <div className="h-10 w-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    PHONE NUMBER
                  </span>
                  <a
                    href={`tel:${personalInfo.phone}`}
                    className="font-sans text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-blue-600 transition-colors"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </div>

              {/* 3. Location */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 shadow-sm">
                <div className="h-10 w-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    CURRENT LOCATION
                  </span>
                  <span className="font-sans text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {personalInfo.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Social channels card */}
            <div className="p-6 rounded-2xl bg-gradient-to-tr from-slate-900 to-slate-950 text-white space-y-4">
              <h4 className="font-display font-bold text-sm uppercase tracking-wider text-blue-400">
                Professional Networks
              </h4>
              <p className="font-sans text-xs text-slate-300 leading-normal">
                Visit my GitHub repository catalog or connect on LinkedIn to
                verify credentials or check my active commits.
              </p>
              <div className="flex gap-3">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-800 hover:border-slate-700 bg-slate-950 hover:bg-slate-900 font-sans text-xs text-slate-200 hover:text-white transition-all"
                >
                  <Linkedin size={14} className="text-blue-400" />
                  LinkedIn
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-800 hover:border-slate-700 bg-slate-950 hover:bg-slate-900 font-sans text-xs text-slate-200 hover:text-white transition-all"
                >
                  <Github size={14} className="text-white" />
                  GitHub Catalog
                </a>
              </div>
            </div>
          </div>

          {/* Right Contact Form Grid */}
          {formState === "error" && (
            <div className="rounded-lg bg-red-100 border border-red-300 text-red-700 p-3 text-sm">
              Failed to send message. Please try again later.
            </div>
          )}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-sm">
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white text-left mb-6">
              Send Message
            </h3>

            <AnimatePresence mode="wait">
              {formState === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 text-center space-y-4"
                  id="form-success-alert"
                >
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500">
                    <CheckCircle size={36} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                      Message Received!
                    </h4>
                    <p className="font-sans text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
                      Thank you for writing, Malini will review your request and
                      get back to you immediately.
                    </p>
                  </div>
                  <button
                    onClick={() => setFormState("idle")}
                    className="inline-flex px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg font-mono text-xs font-semibold cursor-pointer transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  onSubmit={handleFormSubmit}
                  className="space-y-4 text-left"
                  id="contact-form"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="font-mono text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wide block">
                        FULL NAME
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className={`w-full px-4 py-3 rounded-xl border font-sans text-sm outline-none transition-all dark:bg-slate-950 dark:text-white ${
                          formErrors.name
                            ? "border-red-500 focus:ring-1 focus:ring-red-500"
                            : "border-slate-200 dark:border-slate-800 focus:border-blue-500 dark:focus:border-indigo-500 focus:ring-1 focus:ring-blue-500 dark:focus:ring-indigo-500"
                        }`}
                      />
                      {formErrors.name && (
                        <span className="flex items-center gap-1 text-[10px] text-red-500 font-mono mt-1">
                          <AlertCircle size={10} />
                          {formErrors.name}
                        </span>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="font-mono text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wide block">
                        EMAIL ADDRESS
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className={`w-full px-4 py-3 rounded-xl border font-sans text-sm outline-none transition-all dark:bg-slate-950 dark:text-white ${
                          formErrors.email
                            ? "border-red-500 focus:ring-1 focus:ring-red-500"
                            : "border-slate-200 dark:border-slate-800 focus:border-blue-500 dark:focus:border-indigo-500 focus:ring-1 focus:ring-blue-500 dark:focus:ring-indigo-500"
                        }`}
                      />
                      {formErrors.email && (
                        <span className="flex items-center gap-1 text-[10px] text-red-500 font-mono mt-1">
                          <AlertCircle size={10} />
                          {formErrors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wide block">
                      SUBJECT (OPTIONAL)
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Opportunities, collaboration, etc."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 dark:text-white font-sans text-sm outline-none focus:border-blue-500 dark:focus:border-indigo-500 focus:ring-1 focus:ring-blue-500 dark:focus:ring-indigo-500 transition-all"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wide block">
                      MESSAGE CONTENT
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Write your query details here..."
                      className={`w-full px-4 py-3 rounded-xl border font-sans text-sm outline-none transition-all dark:bg-slate-950 dark:text-white resize-none ${
                        formErrors.message
                          ? "border-red-500 focus:ring-1 focus:ring-red-500"
                          : "border-slate-200 dark:border-slate-800 focus:border-blue-500 dark:focus:border-indigo-500 focus:ring-1 focus:ring-blue-500 dark:focus:ring-indigo-500"
                      }`}
                    />
                    {formErrors.message && (
                      <span className="flex items-center gap-1 text-[10px] text-red-500 font-mono mt-1">
                        <AlertCircle size={10} />
                        {formErrors.message}
                      </span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={formState === "submitting"}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-transparent font-sans text-sm font-semibold rounded-xl text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 disabled:opacity-75 transition-all cursor-pointer shadow-md shadow-blue-500/10"
                  >
                    {formState === "submitting" ? (
                      <>
                        <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Dispatch
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
