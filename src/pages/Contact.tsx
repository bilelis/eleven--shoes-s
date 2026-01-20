import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, Instagram, MessageCircle } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Our Atelier",
    details: ["Rue Raoued Plage, Suite 101", "Raoued, Tunisia 2083"]
  },
  {
    icon: Phone,
    title: "Direct Support",
    details: ["+216 XX XXX XXX", "Available 10am - 8pm"]
  },
  {
    icon: Mail,
    title: "Email Inquiry",
    details: ["concierge@elevenshoes.tn", "General & PR Inquiries"]
  },
  {
    icon: Clock,
    title: "Showroom Hours",
    details: ["Mon - Sat: 10am - 8pm", "Sun: By Appointment"]
  }
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast.success("Message gracefully received. Our team will contact you shortly.");
    setFormData({ name: "", email: "", subject: "", message: "" });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <MainLayout>
      {/* Hero */}
      <section className="pb-16 md:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary to-background" />
        <div className="container mx-auto px-4 relative z-10 pt-16 md:pt-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <p className="text-primary font-bold tracking-[0.2em] uppercase mb-4 text-xs">Always at your service</p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl font-semibold mb-6">
              Connect With Us
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl font-serif italic max-w-lg mx-auto leading-relaxed">
              Experience personalized assistance for all your fashion needs. Our boutique team is here to guide you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Grid */}
      <section className="py-12 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl p-8 text-center shadow-soft hover:shadow-medium transition-all group border border-border/30"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors">
                  <info.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">{info.title}</h3>
                {info.details.map((detail, idx) => (
                  <p key={idx} className="text-sm text-muted-foreground font-medium">{detail}</p>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[3rem] p-8 md:p-12 shadow-elegant border border-border/30"
            >
              <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-8">
                Send a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest ml-1">Your Name</label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      required
                      className="h-14 bg-secondary/20 border-transparent focus:bg-white transition-all rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest ml-1">Email Address</label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      required
                      className="h-14 bg-secondary/20 border-transparent focus:bg-white transition-all rounded-xl"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs font-bold uppercase tracking-widest ml-1">Subject</label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Sizing Inquiry"
                    required
                    className="h-14 bg-secondary/20 border-transparent focus:bg-white transition-all rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest ml-1">Message</label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can we assist you today?"
                    required
                    rows={6}
                    className="resize-none bg-secondary/20 border-transparent focus:bg-white transition-all rounded-2xl"
                  />
                </div>
                <Button
                  type="submit"
                  variant="hero"
                  size="lg"
                  className="w-full h-16 text-lg font-bold shadow-medium"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="mr-2"
                    >
                      <RotateCcw className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-3" />
                      Dispatch Message
                    </>
                  )}
                </Button>
              </form>
            </motion.div>

            {/* Quick Contact & Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-10"
            >
              {/* Quick Contact */}
              <div className="bg-primary rounded-[2.5rem] p-10 md:p-14 text-primary-foreground shadow-elegant relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                <h3 className="font-serif text-3xl font-semibold mb-6">Concierge Support</h3>
                <p className="text-primary-foreground/70 mb-10 text-lg font-serif italic">
                  For immediate assistance, connect with our concierge team on your preferred platform.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="https://instagram.com/_elevenshoes_"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 border border-white/20"
                  >
                    <Instagram className="w-5 h-5" />
                    Instagram
                  </a>
                  <a
                    href="https://wa.me/216XXXXXXXX"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-3 px-8 py-4 bg-[#25D366] text-white rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 shadow-soft"
                  >
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp
                  </a>
                </div>
              </div>

              {/* Map */}
              <div className="aspect-[4/3] rounded-[2.5rem] overflow-hidden bg-secondary shadow-medium border border-border/50 relative">
                <iframe
                  title="ElevenShoes Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12755.07751087366!2d10.1659!3d36.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12e2c9!2sRaoued!5e0!3m2!1sen!2stn!4v1629!"
                  className="absolute inset-0 w-full h-full border-0 grayscale opacity-80"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/80 backdrop-blur-md rounded-2xl border border-white/40 shadow-soft">
                  <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Our Flagship Store</p>
                  <p className="text-sm font-medium text-foreground line-clamp-1">Rue Raoued Plage, Suite 101, Raoued</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Contact;
