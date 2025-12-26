import { motion } from "framer-motion";
import { MapPin, Heart, Star, Award } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";
import { useCart } from "@/context/CartContext";

const values = [
  {
    icon: Heart,
    title: "Crafted with Passion",
    description: "Every stitch, every cut, every finish is made with love and attention to detail."
  },
  {
    icon: Star,
    title: "Premium Quality",
    description: "We source only the finest materials from trusted suppliers across Europe."
  },
  {
    icon: Award,
    title: "Timeless Design",
    description: "Our pieces transcend trends, designed to be cherished for years to come."
  }
];

const About = () => {
  const { totalItems } = useCart();

  return (
    <div className="min-h-screen bg-background">
      <Navbar cartCount={totalItems} />
      
      {/* Hero */}
      <section className="pt-24 md:pt-32 pb-16 md:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-primary/5" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-primary font-medium tracking-wider uppercase mb-4">Our Story</p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold mb-6">
              Where Elegance Meets Craftsmanship
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Born from a passion for timeless style and exceptional quality, ElevenShoes brings 
              French-inspired elegance to Tunisia's vibrant fashion scene.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-secondary">
                  <img 
                    src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800"
                    alt="Our atelier"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />
                <div className="absolute -top-8 -left-8 w-32 h-32 bg-gold/20 rounded-full blur-2xl" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <h2 className="font-serif text-3xl md:text-4xl font-semibold">
                A Journey of Style
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  ElevenShoes was founded with a simple belief: that everyone deserves access to 
                  beautifully crafted accessories that make them feel confident and elegant.
                </p>
                <p>
                  From our boutique in Rue Raoued Plage, we've been curating a collection of 
                  premium handbags and sneakers that blend French sophistication with 
                  Mediterranean warmth.
                </p>
                <p>
                  Each piece in our collection is carefully selected for its quality, design, 
                  and ability to stand the test of time. We believe in slow fashion – pieces 
                  that you'll love wearing today and treasure for years to come.
                </p>
              </div>
              <div className="flex items-center gap-2 text-primary pt-4">
                <MapPin className="w-5 h-5" />
                <span className="font-medium">Rue Raoued Plage, Tunisia</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-4">
              Our Values
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-background rounded-3xl p-8 text-center shadow-elegant"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-8 md:p-16 text-center text-primary-foreground"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-4">
              Join Our Journey
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
              Follow us on Instagram for style inspiration, new arrivals, and behind-the-scenes 
              glimpses of the ElevenShoes world.
            </p>
            <a
              href="https://instagram.com/_elevenshoes_"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-background text-foreground px-8 py-3 rounded-full font-medium hover:bg-background/90 transition-colors"
            >
              @_elevenshoes_
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
      <MobileBottomNav />
    </div>
  );
};

export default About;
