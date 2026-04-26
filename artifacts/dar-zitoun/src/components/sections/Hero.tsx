import { motion } from "framer-motion";
import heroImg from "@/assets/hero.png";

export function Hero() {
  const scrollToMenu = () => {
    const element = document.getElementById("menu");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Moroccan tagine meal"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#C0522B]/80 to-[#4A5E3A]/90 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6 max-w-4xl mx-auto leading-tight">
            Authentic Moroccan Flavors, Made with Love
          </h1>
          <p className="text-lg md:text-2xl font-light mb-10 max-w-2xl mx-auto text-white/90">
            Homemade tagines, fresh juices & traditional bites — in the heart of Casablanca
          </p>
          <button
            onClick={scrollToMenu}
            className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-none uppercase tracking-widest text-sm font-bold transition-all transform hover:-translate-y-1 hover:shadow-xl"
          >
            Explore Our Menu
          </button>
        </motion.div>
      </div>

      {/* Decorative Bottom Edge */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
}