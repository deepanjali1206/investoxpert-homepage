
"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const subject = encodeURIComponent("Property Consultation Request");
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nMessage: ${form.message}`
    );

    window.location.href =
      `mailto:info@investoxpert.com?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="bg-[#f6f6f6] px-5 py-24 lg:px-12">
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-2">
        <div>
          <p className="section-label">CONTACT US</p>
          <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
            Every Great Investment Starts With a Conversation
          </h2>
          <p className="mt-5 leading-7 text-gray-500">
            Whether you're buying your first home or expanding your
            portfolio, connect with our advisors to discover opportunities
            aligned with your goals.
          </p>

          <div className="mt-10 space-y-6">
            <div className="flex gap-4">
              <Phone className="text-[#ed3970]"/>
              <div>
                <p className="font-semibold">Call Us</p>
                <p className="mt-1 text-sm text-gray-500">9880083870</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail className="text-[#ed3970]"/>
              <div>
                <p className="font-semibold">Email Us</p>
                <p className="mt-1 text-sm text-gray-500">info@investoxpert.com</p>
              </div>
            </div>
            <div className="flex gap-4">
              <MapPin className="text-[#ed3970]"/>
              <div>
                <p className="font-semibold">Visit Us</p>
                <p className="mt-1 text-sm text-gray-500">
                  C-67, 2nd Floor, Sector 63, Noida, Uttar Pradesh 201301
                </p>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}
          className="rounded-2xl bg-white p-7 shadow-sm md:p-10">
          <h3 className="text-2xl font-bold">Schedule a Free Consultation</h3>
          <p className="mt-2 text-sm text-gray-500">
            Share your details and our team can get in touch.
          </p>

          <div className="mt-7 space-y-5">
            {[
              ["name", "Your Name", "text"],
              ["email", "Email Address", "email"],
              ["phone", "Phone Number", "tel"],
            ].map(([field, label, type]) => (
              <div key={field}>
                <label htmlFor={field} className="mb-2 block text-sm font-semibold">
                  {label}
                </label>
                <input
                  id={field}
                  type={type}
                  required
                  value={form[field as keyof typeof form]}
                  onChange={(e) =>
                    setForm({ ...form, [field]: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-pink-500"
                  placeholder={label}
                />
              </div>
            ))}

            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-semibold">
                Your Message
              </label>
              <textarea id="message" rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full resize-none rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-pink-500"
                placeholder="Tell us what you are looking for..."
              />
            </div>

            <button type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#ed3970] px-6 py-4 font-semibold text-white hover:bg-[#ce245a]">
              Submit Request <Send size={17}/>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
