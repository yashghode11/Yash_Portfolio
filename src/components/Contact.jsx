import React, { useState } from "react";

import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

const recruiterLinks = [
  {
    label: "VIEW RESUME",
    description: "Review my experience and projects",
    href: "/Yash_Ghode_Resume.pdf",
    icon: DescriptionOutlinedIcon,
  },
  {
    label: "CONNECT ON LINKEDIN",
    description: "Let's connect professionally",
    href: "https://www.linkedin.com/in/yash-ghode-a1854b24/",
    icon: LinkedInIcon,
  },
  {
    label: "VIEW GITHUB",
    description: "Explore my projects and code",
    href: "https://github.com/yashghode11",
    icon: GitHubIcon,
  },
];

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

const inputClassName =
  "mt-3 w-full rounded-lg border border-white/10 bg-black/20 px-4 py-3.5 text-sm text-white outline-none placeholder:text-gray-600 transition-all duration-300 focus:border-white/30 focus:bg-black/30";

const InputField = ({
  id,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
  optional = false,
  autoComplete,
}) => {
  return (
    <div>
      <label
        htmlFor={id}
        className="text-sm font-medium text-gray-300"
      >
        {label}

        {optional && (
          <span className="ml-2 text-xs font-normal text-gray-600">
            OPTIONAL
          </span>
        )}
      </label>

      <input
        id={id}
        name={id}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={inputClassName}
      />
    </div>
  );
};

const RecruiterLink = ({
  label,
  description,
  href,
  icon: Icon,
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] p-4 transition-all duration-300 hover:border-white/25 hover:bg-white/[0.05]"
    >
      <div className="flex min-w-0 items-center gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-gray-500 transition-colors duration-300 group-hover:text-white">
          <Icon fontSize="small" />
        </div>

        <div className="min-w-0">
          <p className="text-sm font-medium tracking-wide text-gray-300 transition-colors duration-300 group-hover:text-white">
            {label}
          </p>

          <p className="mt-1 text-xs text-gray-600">
            {description}
          </p>
        </div>
      </div>

      <span className="ml-4 shrink-0 text-lg text-gray-600 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white">
        ↗
      </span>
    </a>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = ({ target: { name, value } }) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) {
      setError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to send message."
        );
      }

      setSubmitted(true);
      setFormData(initialFormData);
    } catch (error) {
      console.error("Contact form error:", error);

      setError(
        "Unable to send your message right now. Please try again or email me directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewMessage = () => {
    setSubmitted(false);
    setError("");
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-32 overflow-hidden px-6 py-32"
    >
      <div className="mx-auto w-full max-w-6xl">

        {/* Main Contact Area */}
        <div className="grid gap-16 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">

          {/* Left — Introduction */}
          <div className="min-w-0 flex flex-col justify-between">

            <div>
              <p className="text-sm font-medium tracking-widest text-gray-500">
                07 / LET'S TALK
              </p>

              <h2 className="mt-10 max-w-xl text-5xl font-medium leading-[1.05] tracking-tight text-white md:text-7xl">
                Ready to build.
                <br />
                Looking for my
                <br />
                <span className="text-gray-500">
                  first opportunity.
                </span>
              </h2>

              <p className="mt-8 max-w-lg text-lg leading-8 text-gray-400">
                I'm currently looking for software engineering
                internships and entry-level opportunities where I
                can contribute, learn, and build real products.
              </p>
            </div>

            {/* Recruiter Links */}
            <div className="mt-16">
              <div className="mb-5">
                <p className="text-xs font-medium tracking-[0.2em] text-gray-600">
                  LOOKING TO HIRE?
                </p>

                <p className="mt-2 text-sm text-gray-500">
                  Take a closer look at my work.
                </p>
              </div>

              <div className="space-y-3">
                {recruiterLinks.map((link) => (
                  <RecruiterLink
                    key={link.label}
                    {...link}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right — Contact Form */}
          <div className="min-w-0 md:pt-14">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">

              {/* Form Header */}
              <div className="border-b border-white/10 pb-6">
                <p className="text-xs font-medium tracking-[0.2em] text-gray-500">
                  GET IN TOUCH
                </p>

                <h3 className="mt-3 text-2xl font-medium tracking-tight text-white">
                  Send me a message.
                </h3>

                <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
                  Have an opportunity, project, or just want to
                  connect? I'd love to hear from you.
                </p>
              </div>

              {/* Success State */}
              {submitted ? (
                <div className="flex min-h-[540px] flex-col justify-center">
                  <p className="text-xs tracking-[0.2em] text-gray-600">
                    MESSAGE RECEIVED
                  </p>

                  <h3 className="mt-5 text-3xl font-medium tracking-tight text-white md:text-4xl">
                    Thanks for reaching out.
                  </h3>

                  <p className="mt-4 max-w-md text-sm leading-7 text-gray-500">
                    Your message has been received. I'll get back
                    to you as soon as I can.
                  </p>

                  <button
                    type="button"
                    onClick={handleNewMessage}
                    className="mt-8 w-fit text-sm text-gray-400 transition-colors hover:text-white"
                  >
                    ← Send another message
                  </button>
                </div>
              ) : (
                <>
                  {/* Form */}
                  <form
                    onSubmit={handleSubmit}
                    className="mt-8 space-y-7"
                  >
                    <p className="text-xs tracking-[0.2em] text-gray-600">
                      YOUR DETAILS
                    </p>

                    <InputField
                      id="name"
                      label="Name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      autoComplete="name"
                    />

                    <InputField
                      id="email"
                      label="Email"
                      type="email"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      autoComplete="email"
                    />

                    <InputField
                      id="phone"
                      label="Phone"
                      type="tel"
                      placeholder="+91"
                      value={formData.phone}
                      onChange={handleChange}
                      optional
                      autoComplete="tel"
                    />

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="text-sm font-medium text-gray-300"
                      >
                        What's on your mind?
                      </label>

                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell me about the opportunity..."
                        className={`${inputClassName} resize-none leading-7`}
                      />
                    </div>

                    {/* Error */}
                    {error && (
                      <p
                        role="alert"
                        className="text-sm leading-6 text-gray-400"
                      >
                        {error}
                      </p>
                    )}

                    {/* Submit */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-medium text-black shadow-none transition-all duration-300 hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {isSubmitting ? "Sending..." : "Send Message"}
                      </button>
                    </div>
                  </form>

                  {/* Direct Email */}
                  <div className="mt-10 border-t border-white/10 pt-6">
                    <p className="text-xs tracking-[0.2em] text-gray-600">
                      PREFER EMAIL?
                    </p>

                    <a
                      href="mailto:yashghode2004@gmail.com"
                      className="group mt-3 flex w-fit items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white"
                    >
                      yashghode2004@gmail.com

                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        ↗
                      </span>
                    </a>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Closing Statement */}
        <div className="mt-32 border-t border-white/10 pt-12">
          <p className="text-xs tracking-[0.2em] text-gray-600">
            ONE LAST THING
          </p>

          <h3 className="mt-6 max-w-4xl text-4xl font-medium leading-tight tracking-tight text-white md:text-6xl">
            Let's build something
            <br />
            <span className="text-gray-500">
              worth talking about.
            </span>
          </h3>
        </div>

      </div>
    </section>
  );
};

export default Contact;