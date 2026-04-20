import { Send } from "lucide-react";

export default function ContactForm() {
  return (
    <form
      action="https://formspree.io/f/xeoaqwnv"
      method="POST"
      className="site-card p-8 md:p-10"
    >
      <div className="grid gap-5">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-xs uppercase tracking-[0.22em] text-charcoal/55"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="h-12 w-full rounded-ui border border-line bg-mist px-4 text-sm text-charcoal outline-none transition duration-150 placeholder:text-charcoal/35 focus:border-royal-blue"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label
            htmlFor="company"
            className="mb-2 block text-xs uppercase tracking-[0.22em] text-charcoal/55"
          >
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            required
            className="h-12 w-full rounded-ui border border-line bg-mist px-4 text-sm text-charcoal outline-none transition duration-150 placeholder:text-charcoal/35 focus:border-royal-blue"
            placeholder="Company name"
          />
        </div>
        <div>
          <label
            htmlFor="phone"
            className="mb-2 block text-xs uppercase tracking-[0.22em] text-charcoal/55"
          >
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className="h-12 w-full rounded-ui border border-line bg-mist px-4 text-sm text-charcoal outline-none transition duration-150 placeholder:text-charcoal/35 focus:border-royal-blue"
            placeholder="+971..."
          />
        </div>
        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-xs uppercase tracking-[0.22em] text-charcoal/55"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className="w-full rounded-ui border border-line bg-mist px-4 py-3.5 text-sm text-charcoal outline-none transition duration-150 placeholder:text-charcoal/35 focus:border-royal-blue"
            placeholder="Tell us about your sourcing or trading requirement."
          />
        </div>
        <button type="submit" className="btn-primary inline-flex items-center justify-center gap-2">
          Send Enquiry <Send size={16} />
        </button>
        <p className="text-sm text-charcoal/62">
          We aim to respond within 24–48 business hours.
        </p>
      </div>
    </form>
  );
}
