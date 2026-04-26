import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MENU_ITEMS = [
  { category: "Starters", name: "Briouates au fromage", desc: "Crispy pastry filled with spiced cheese", price: 18, emoji: "🥟" },
  { category: "Starters", name: "Salade marocaine", desc: "Fresh tomato, cucumber & herbs salad", price: 15, emoji: "🥗" },
  { category: "Starters", name: "Soupe Harira", desc: "Traditional lentil & tomato soup", price: 20, emoji: "🍲" },
  { category: "Main Dishes", name: "Tagine Poulet-Citron", desc: "Slow-cooked chicken with preserved lemon & olives", price: 65, emoji: "🍗" },
  { category: "Main Dishes", name: "Tagine Kefta", desc: "Spiced meatballs in tomato sauce", price: 60, emoji: "🍅" },
  { category: "Main Dishes", name: "Couscous Maison", desc: "Friday special: vegetables & tender lamb", price: 70, emoji: "🍚" },
  { category: "Main Dishes", name: "Pastilla au Poulet", desc: "Sweet & savory pigeon-style pie", price: 55, emoji: "🥧" },
  { category: "Drinks", name: "Thé à la Menthe", desc: "Fresh mint tea, served in traditional glass", price: 12, emoji: "🍵" },
  { category: "Drinks", name: "Jus d'Orange Frais", desc: "Freshly squeezed orange juice", price: 15, emoji: "🍊" },
  { category: "Drinks", name: "Limonade Maison", desc: "Homemade lemon & ginger lemonade", price: 18, emoji: "🍋" },
  { category: "Desserts", name: "Chebakia", desc: "Honey-dipped sesame cookies", price: 10, emoji: "🍯" },
  { category: "Desserts", name: "Cornes de Gazelle", desc: "Almond-filled crescent pastries", price: 12, emoji: "🌙" },
  { category: "Desserts", name: "Crème Caramel Maison", desc: "Homemade vanilla caramel flan", price: 20, emoji: "🍮" },
];

const CATEGORIES = ["All", "Starters", "Main Dishes", "Drinks", "Desserts"];

export function Menu() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredItems = MENU_ITEMS.filter(
    (item) => activeTab === "All" || item.category === activeTab
  );

  return (
    <section id="menu" className="py-24 bg-[#FAF6F0] relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-5xl text-foreground mb-4">Notre Carte</h2>
            <div className="flex justify-center items-center gap-2 mb-8">
              <div className="h-[1px] w-12 bg-accent"></div>
              <span className="text-accent text-xl">✧</span>
              <div className="h-[1px] w-12 bg-accent"></div>
            </div>
          </motion.div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`text-lg font-serif transition-all relative pb-2 ${
                  activeTab === category ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {category}
                {activeTab === category && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-border/50 group"
              >
                <div className="flex items-start gap-4">
                  <div className="text-5xl group-hover:scale-110 transition-transform origin-center">
                    {item.emoji}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start gap-4">
                      <h3 className="font-serif text-xl font-bold text-foreground">{item.name}</h3>
                      <span className="font-serif text-lg text-accent font-bold whitespace-nowrap">{item.price} MAD</span>
                    </div>
                    <p className="text-muted-foreground italic mt-2 text-sm">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}