import { FaEnvelope, FaLinkedinIn, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import SectionTitle from "./SectionTitle";
import { profile } from "../data/portfolioData";

function Contact() {
  return (
    <section id="contact" className="section-container mb-14 mt-12 sm:mb-16 sm:mt-16">
      <div className="section-card">
        <SectionTitle
          eyebrow="Contact"
          title="Let's Connect"
          description="Open to nursing, public health, and healthcare communication opportunities."
        />
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-12">
            <p className="flex items-center gap-3 text-sm text-slate-700 sm:text-base">
              <FaEnvelope className="h-4 w-4 text-sky-700" aria-hidden="true" />
              <a href={`mailto:${profile.email}`} className="hover:text-sky-700">
                {profile.email}
              </a>
            </p>
            <p className="flex items-center gap-3 text-sm text-slate-700 sm:text-base">
              <FaPhoneAlt className="h-4 w-4 text-sky-700" aria-hidden="true" />
              <a href={`tel:${profile.phone}`} className="hover:text-sky-700">
                {profile.phone}
              </a>
            </p>
            <p className="flex items-center gap-3 text-sm text-slate-700 sm:text-base">
              <FaMapMarkerAlt className="h-4 w-4 text-sky-700" aria-hidden="true" />
              {profile.location}
            </p>
            <p className="flex items-center gap-3 text-sm text-slate-700 sm:text-base">
              <FaLinkedinIn className="h-4 w-4 text-sky-700" aria-hidden="true" />
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-sky-700"
              >
                LinkedIn Profile
              </a>
            </p>
          </div>

          <form
            action={`https://formsubmit.co/${profile.email}`}
            method="POST"
            className="rounded-xl border border-slate-200 bg-brand-card p-5"
          >
            <input type="hidden" name="_subject" value="New message from portfolio contact form" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_captcha" value="false" />
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-slate-600">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-slate-600">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="your@email.com"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                />
              </div>
            </div>
            <div className="mt-4">
              <label htmlFor="subject" className="mb-1.5 block text-xs font-semibold text-slate-600">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="How can I help?"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
              />
            </div>
            <div className="mt-4">
              <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-slate-600">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                required
                placeholder="Write your message..."
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
              />
            </div>
            <button
              type="submit"
              className="mt-5 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
