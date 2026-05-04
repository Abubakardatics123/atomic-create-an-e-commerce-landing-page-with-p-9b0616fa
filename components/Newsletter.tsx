"use client";

import { useState } from "react";
import { Mail, ArrowRight, Check } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  }

  return (
    <section className="bg-gradient-to-br from-gray-900 to-gray-800 py-20 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-orange-500/20 rounded-2xl mb-6">
          <Mail className="w-7 h-7 text-orange-400" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Get Exclusive Deals First
        </h2>
        <p className="text-gray-400 text-lg mb-8">
          Join 50,000+ subscribers and never miss a sale. Get 15% off your first order when you sign up.
        </p>

        {submitted ? (
          <div className="flex items-center justify-center gap-3 bg-green-500/20 border border-green-500/30 rounded-2xl px-8 py-5">
            <Check className="w-6 h-6 text-green-400" />
            <p className="text-green-300 font-semibold text-lg">
              You&apos;re in! Check your inbox for your 15% off code.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 px-5 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-200 hover:shadow-lg whitespace-nowrap"
            >
              Subscribe
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        <p className="text-gray-500 text-sm mt-4">No spam, ever. Unsubscribe anytime.</p>
      </div>
    </section>
  );
}
