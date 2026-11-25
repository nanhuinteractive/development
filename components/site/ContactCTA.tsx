"use client";

import { useState } from "react";

export default function ContactCTA() {
  const [showModal, setShowModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    website: "",
    type: "Growth Website ($2,900)",
    budget: "$3,000–$5,500",
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setShowModal(false);
      setSubmitted(false);
      setFormData({
        name: "",
        company: "",
        email: "",
        website: "",
        type: "Growth Website ($2,900)",
        budget: "$3,000–$5,500",
        description: "",
      });
    }, 2500);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container contact-panel reveal">
        <div className="contact-orbit" aria-hidden="true"></div>
        <div className="contact-copy">
          <div className="section-label">START A PROJECT</div>
          <h2>
            If your website undersells the business, <em>we should fix that.</em>
          </h2>
          <p>Tell us what you are building, what is not working today and what a successful launch should achieve.</p>
        </div>
        <div className="contact-actions">
          <button className="btn btn-dark magnetic" onClick={() => setShowModal(true)}>
            Start a project inquiry <span>↗</span>
          </button>
          <a
            className="text-xs text-[#42503b] underline underline-offset-4 hover:text-[#0a1020] transition-colors"
            href="mailto:hello@nanhuinteractive.dev?subject=Web%20Project%20Inquiry"
          >
            Or email hello@nanhuinteractive.dev directly
          </a>
          <span>Typical response within 1 business day</span>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-3 sm:p-4 bg-[#0a1020]/75 backdrop-blur-md animate-fade-in-up">
          <div className="bg-[#fffdf7] border border-[#0a1020]/15 rounded-[24px] max-w-xl w-full p-5 sm:p-8 shadow-2xl relative overflow-hidden text-[#0a1020] max-h-[92vh] overflow-y-auto">
            <button
              className="absolute top-4 right-4 text-xl font-bold text-gray-500 hover:text-black w-8 h-8 rounded-full flex items-center justify-center bg-gray-100 hover:bg-gray-200 transition"
              onClick={() => setShowModal(false)}
            >
              ×
            </button>

            {submitted ? (
              <div className="py-12 text-center">
                <span className="text-4xl block mb-3">✓</span>
                <h3 className="text-2xl font-bold mb-2">Inquiry Received</h3>
                <p className="text-sm text-gray-600 max-width-md mx-auto">
                  Thank you! We have received your project details and will be in touch within 1 business day.
                </p>
              </div>
            ) : (
              <>
                <div className="mb-5 pr-8">
                  <span className="text-[9px] uppercase tracking-widest text-[#586244] font-bold block mb-1">
                    PROJECT INQUIRY
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight">Let’s discuss your website</h3>
                  <p className="text-xs text-gray-600 mt-1">
                    Fill in your project details to get a clear scope and quote proposal.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="text-xs font-semibold text-gray-700">
                      Your Name
                      <input
                        required
                        type="text"
                        placeholder="Alex Morgan"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full mt-1 border border-gray-300 rounded-lg p-2.5 text-base sm:text-xs text-black focus:outline-none focus:border-black"
                      />
                    </label>
                    <label className="text-xs font-semibold text-gray-700">
                      Company / Organization
                      <input
                        required
                        type="text"
                        placeholder="Northstar Labs"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full mt-1 border border-gray-300 rounded-lg p-2.5 text-base sm:text-xs text-black focus:outline-none focus:border-black"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="text-xs font-semibold text-gray-700">
                      Work Email
                      <input
                        required
                        type="email"
                        placeholder="alex@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full mt-1 border border-gray-300 rounded-lg p-2.5 text-base sm:text-xs text-black focus:outline-none focus:border-black"
                      />
                    </label>
                    <label className="text-xs font-semibold text-gray-700">
                      Existing Website <span className="font-normal text-gray-400">(optional)</span>
                      <input
                        type="url"
                        placeholder="https://example.com"
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                        className="w-full mt-1 border border-gray-300 rounded-lg p-2.5 text-base sm:text-xs text-black focus:outline-none focus:border-black"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="text-xs font-semibold text-gray-700">
                      Project Type
                      <select
                        value={formData.type}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        className="w-full mt-1 border border-gray-300 rounded-lg p-2.5 text-base sm:text-xs text-black focus:outline-none focus:border-black"
                      >
                        <option>Foundation Website ($1,500)</option>
                        <option>Growth Website ($2,900)</option>
                        <option>Flagship Project ($5,500+)</option>
                        <option>Redesign & Performance Pass</option>
                        <option>Website Care Plan ($149/mo)</option>
                      </select>
                    </label>
                    <label className="text-xs font-semibold text-gray-700">
                      Estimated Budget
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full mt-1 border border-gray-300 rounded-lg p-2.5 text-base sm:text-xs text-black focus:outline-none focus:border-black"
                      >
                        <option>$1,500–$3,000</option>
                        <option>$3,000–$5,500</option>
                        <option>$5,500–$10,000</option>
                        <option>$10,000+</option>
                        <option>Not sure yet</option>
                      </select>
                    </label>
                  </div>

                  <label className="text-xs font-semibold text-gray-700 block">
                    Project Description & Goals
                    <textarea
                      required
                      rows={3}
                      placeholder="Tell us about your audience, goals, target launch date, and key features needed..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full mt-1 border border-gray-300 rounded-lg p-2.5 text-base sm:text-xs text-black focus:outline-none focus:border-black"
                    />
                  </label>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#0a1020] text-white font-semibold rounded-full hover:bg-[#b8ff72] hover:text-[#0a1020] transition duration-200 text-xs flex items-center justify-center gap-2"
                  >
                    Submit Project Inquiry <span>→</span>
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
