import { motion } from "framer-motion";
import aboutImg from "@/assets/about.png";

export function About() {
  const features = [
    { icon: "🫒", label: "Fresh Ingredients" },
    { icon: "🍽️", label: "Family Recipes" },
    { icon: "📍", label: "Local & Authentic" },
  ];

  return (
    <section id="about" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl text-primary mb-6">Notre Histoire</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              At Dar Zitoun, we bring the warmth of a Moroccan family kitchen directly to your table. Rooted in Casablanca, our recipes have been passed down through generations, celebrating the rich heritage of our culture. We source only the freshest local ingredients to craft tagines that sing with saffron, and bites that taste like home.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {features.map((feature, i) => (
                <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-border text-center flex flex-col items-center gap-3 transition-transform hover:-translate-y-1">
                  <span className="text-4xl">{feature.icon}</span>
                  <span className="font-serif font-medium text-foreground">{feature.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl relative">
              <img
                src={aboutImg}
                alt="Moroccan tea pouring"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border-4 border-primary/20 m-4 rounded-xl pointer-events-none" />
            </div>
            
            {/* Decorative element */}
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-accent/10 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}