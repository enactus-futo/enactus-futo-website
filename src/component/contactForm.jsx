
import { useState } from "react";
import { Send } from "lucide-react";

const SCRIPT_URL = "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL";

const initialFormData = {
  name: "",
  email: "",
  category: "",
  message: "",
};

const categories = ["Inquiry", "Partnership"];

export default function ContactForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSubmitted(false);
    setSubmitError("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email.";
    }

    if (!formData.category) {
      newErrors.category = "Please select a subject.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setSubmitting(true);
    setSubmitError("");

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      setFormData(initialFormData);
      setSubmitted(true);
    } catch (error) {
      console.error("Contact form error:", error);
      setSubmitError("Unable to send your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyles =
    "w-full rounded-md border border-[#D9E1DA] bg-white px-4 py-3 text-sm text-[#173F32] outline-none transition-colors placeholder:text-[#9AA69F] focus:border-[#173F32]";

  const labelStyles =
    "mb-2 block text-sm font-medium text-[#263D32]";

  return (
    <div className="w-full border border-[#E1E7E1] bg-white p-5 sm:p-8">
      <div className="mb-7">
        <h2 className="text-2xl font-semibold tracking-tight text-[#173F32]">
          Send us a message
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#718078]">
          Have a question or want to work with us? Fill in the form
          and we'll get back to you.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={labelStyles}>
              Full name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              className={inputStyles}
            />

            {errors.name && (
              <p className="mt-1.5 text-xs text-red-600">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className={labelStyles}>
              Email address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Your email"
              value={formData.email}
              onChange={handleChange}
              className={inputStyles}
            />

            {errors.email && (
              <p className="mt-1.5 text-xs text-red-600">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="category" className={labelStyles}>
            Subject
          </label>

          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={`${inputStyles} ${
              !formData.category ? "text-[#9AA69F]" : ""
            }`}
          >
            <option value="">Select a subject</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          {errors.category && (
            <p className="mt-1.5 text-xs text-red-600">
              {errors.category}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="message" className={labelStyles}>
            Message
          </label>

          <textarea
            id="message"
            name="message"
            rows={6}
            placeholder="Write your message here..."
            value={formData.message}
            onChange={handleChange}
            className={`${inputStyles} resize-y`}
          />

          {errors.message && (
            <p className="mt-1.5 text-xs text-red-600">
              {errors.message}
            </p>
          )}
        </div>

        {submitted && (
          <p className="text-sm text-[#26734D]" role="status">
            Thank you! Your message has been submitted.
          </p>
        )}

        {submitError && (
          <p className="text-sm text-red-600" role="alert">
            {submitError}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#173F32] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#245744] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Sending..." : "Send message"}
          {!submitting && <Send size={15} />}
        </button>
      </form>
    </div>
  );
}
