import { motion } from "framer-motion";
import { Phone, Instagram, MapPin } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-5xl text-foreground mb-4">Visit Us</h2>
          <div className="flex justify-center items-center gap-2">
            <div className="h-[1px] w-12 bg-primary/30"></div>
            <span className="text-primary/50 text-xl">✧</span>
            <div className="h-[1px] w-12 bg-primary/30"></div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <motion.a
            href="tel:+212612345678"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-col items-center text-center p-8 bg-background rounded-2xl border border-border hover:shadow-md transition-shadow group"
          >
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
              <Phone size={24} />
            </div>
            <h3 className="font-serif text-xl font-bold mb-2">Call Us</h3>
            <p className="text-muted-foreground">+212 6 12 34 56 78</p>
          </motion.a>

          <motion.a
            href="https://instagram.com/darzitoun.casa"
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center text-center p-8 bg-background rounded-2xl border border-border hover:shadow-md transition-shadow group"
          >
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
              <Instagram size={24} />
            </div>
            <h3 className="font-serif text-xl font-bold mb-2">Instagram</h3>
            <p className="text-muted-foreground">@darzitoun.casa</p>
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center text-center p-8 bg-background rounded-2xl border border-border"
          >
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
              <MapPin size={24} />
            </div>
            <h3 className="font-serif text-xl font-bold mb-2">Address</h3>
            <p className="text-muted-foreground">12 Rue des Oliviers,<br/>Quartier Racine, Casablanca, Maroc</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full rounded-2xl overflow-hidden shadow-lg border border-border h-[400px]"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6635.4731833203855!2d-7.629056!3d33.589886!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDM1JzIzLjYiTiA3wrAzNyc0NC42Ilc!5e0!3m2!1sen!2sma!4v1700000000000!5m2!1sen!2sma"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
}