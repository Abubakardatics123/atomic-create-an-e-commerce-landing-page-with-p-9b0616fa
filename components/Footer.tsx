import { Sparkles, Twitter, Github, Facebook, Mail } from "lucide-react";
import Link from "next/link";

const LINKS = {
  Shop: ["New Arrivals", "Sale", "Electronics", "Clothing", "Home & Living", "Sports", "Beauty"],
  Company: ["About Us", "Careers", "Press", "Blog", "Sustainability"],
  Support: ["Help Center", "Track Order", "Returns", "Shipping Info", "Contact Us"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Accessibility"],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Lumi<span className="text-orange-500">Shop</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-4">
              Your one-stop destination for curated products at unbeatable prices.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors">
                <Github className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors">
                <Mail className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm hover:text-orange-400 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm">© 2024 LumiShop. All rights reserved.</p>
          <div className="flex items-center gap-2 text-sm">
            <span>Secure payments by</span>
            <span className="font-semibold text-white">Stripe</span>
            <span>·</span>
            <span className="font-semibold text-white">PayPal</span>
            <span>·</span>
            <span className="font-semibold text-white">Apple Pay</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
