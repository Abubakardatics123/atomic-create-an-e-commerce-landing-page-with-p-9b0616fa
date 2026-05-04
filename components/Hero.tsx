import { ArrowRight, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/30 rounded-full px-4 py-1.5 mb-6">
            <Star className="w-3.5 h-3.5 text-orange-400 fill-orange-400" />
            <span className="text-sm font-medium text-orange-300">Summer Sale — Up to 40% Off</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight mb-6">
            Shop Smarter,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
              Live Better
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-10 max-w-xl">
            Discover thousands of curated products across electronics, fashion, home, and more — all at prices that make you smile.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 text-base"
            >
              Shop Now
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 text-base"
            >
              View Sale Items
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                <div className="w-7 h-7 rounded-full bg-orange-400 border-2 border-gray-800" />
                <div className="w-7 h-7 rounded-full bg-blue-400 border-2 border-gray-800" />
                <div className="w-7 h-7 rounded-full bg-green-400 border-2 border-gray-800" />
                <div className="w-7 h-7 rounded-full bg-purple-400 border-2 border-gray-800" />
              </div>
              <span>50,000+ happy customers</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-orange-400 fill-orange-400" />
              <Star className="w-4 h-4 text-orange-400 fill-orange-400" />
              <Star className="w-4 h-4 text-orange-400 fill-orange-400" />
              <Star className="w-4 h-4 text-orange-400 fill-orange-400" />
              <Star className="w-4 h-4 text-orange-400 fill-orange-400" />
              <span className="ml-1">4.9/5 average rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
