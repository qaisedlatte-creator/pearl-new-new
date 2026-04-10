import { Send } from "lucide-react";

export default function ContactForm() {
  return (
    <form
      action="https://formspree.io/f/xeoaqwnv"
      method="POST"
      className="rounded-[30px] border border-navy/10 bg-white p-7 shadow-panel md:p-9"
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
            className="w-full rounded-2xl border border-navy/10 bg-pearl-white px-4 py-3.5 text-sm text-charcoal outline-none transition placeholder:text-charcoal/35 focus:border-gold"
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
            className="w-full rounded-2xl border border-navy/10 bg-pearl-white px-4 py-3.5 text-sm text-charcoal outline-none transition placeholder:text-charcoal/35 focus:border-gold"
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
            className="w-full rounded-2xl border border-navy/10 bg-pearl-white px-4 py-3.5 text-sm text-charcoal outline-none transition placeholder:text-charcoal/35 focus:border-gold"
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
            className="w-full rounded-2xl border border-navy/10 bg-pearl-white px-4 py-3.5 text-sm text-charcoal outline-none transition placeholder:text-charcoal/35 focus:border-gold"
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
