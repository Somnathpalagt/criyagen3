import { Link } from "wouter";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { ArrowRight, Leaf, ShieldCheck, Microscope, Sprout, Heart, Globe, Award } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";

const features = [
  {
    icon: <Leaf className="w-8 h-8 text-primary" />,
    title: "Eco-Friendly",
    desc: "Sustainable products that nurture the soil without harmful chemicals.",
  },
  {
    icon: <Microscope className="w-8 h-8 text-primary" />,
    title: "Strong R&D",
    desc: "Scientific innovation driving comprehensive crop nutrition.",
  },
  {
    icon: <Award className="w-8 h-8 text-primary" />,
    title: "High Yield",
    desc: "Proven solutions that maximize crop output at lower costs.",
  },
  {
    icon: <Globe className="w-8 h-8 text-primary" />,
    title: "Global Reach",
    desc: "Trusted by farmers across domestic and international markets.",
  },
];

const categories = [
  { title: "Crop Nutrition", desc: "Essential nutrients for healthy growth", color: "bg-green-50" },
  { title: "Crop Protection", desc: "Defending crops against pests & diseases", color: "bg-orange-50" },
  { title: "Soil Health", desc: "Restoring soil vitality and structure", color: "bg-stone-50" },
  { title: "Bio Solutions", desc: "Organic inputs for sustainable farming", color: "bg-teal-50" },
];

export default function Home() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-white">
        <Navigation />

        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
             {/* Beautiful abstract agriculture landscape */}
            <img 
              src="https://pixabay.com/get/g860ad89d20932de07ef048a4de678bf4dc8ce7a695583c2dde4f3d6410d44c8b4b88c90605ef6a24b6a2e987162e0b5da4402eb82a0d579ec70a44cd55a7c433_1280.jpg" 
              alt="Green field landscape" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
          </div>

          <div className="container relative z-10 px-4 text-center">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30 text-sm font-medium mb-6"
            >
              Established 2008 • Pioneering Agri-Biotech
            </motion.span>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-6 drop-shadow-lg leading-tight"
            >
              Connecting Soil to Soul<br />
              <span className="text-primary-foreground/90">via Happy Crops</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-lg md:text-2xl text-white/90 max-w-2xl mx-auto mb-10 font-light"
            >
              Empowering farmers with scientific, sustainable, and scalable agricultural solutions.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/products">
                <button className="px-8 py-4 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold text-lg transition-all shadow-xl shadow-primary/30 hover:shadow-2xl hover:-translate-y-1">
                  Explore Products
                </button>
              </Link>
              <Link href="/contact">
                <button className="px-8 py-4 bg-white hover:bg-gray-100 text-primary rounded-xl font-semibold text-lg transition-all shadow-xl hover:-translate-y-1">
                  Contact Us
                </button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* About Preview */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute -inset-4 bg-primary/10 rounded-3xl -z-10 rotate-3" />
                {/* Scientist in lab / field research */}
                <img 
                  src="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&auto=format&fit=crop" 
                  alt="Research and Development" 
                  className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
                />
              </div>
              <div>
                <h2 className="text-primary font-bold text-lg mb-2 uppercase tracking-wide">Who We Are</h2>
                <h3 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
                  Science Meets Sustainability
                </h3>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Criyagen Agri & Biotech Pvt. Ltd. is a life science company pioneering agri-input products for comprehensive crop nutrition and protection. Since 2008, we have been committed to delivering high-quality, eco-friendly solutions that empower farmers to achieve better yields while preserving the environment.
                </p>
                <Link href="/about">
                  <button className="group flex items-center gap-2 text-primary font-bold text-lg hover:gap-3 transition-all">
                    Read Our Story <ArrowRight className="w-5 h-5" />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Mission / Vision Cards */}
        <section className="py-24 bg-secondary/30 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 pointer-events-none">
             {/* Subtle texture pattern */}
            <svg width="100%" height="100%">
              <pattern id="pattern-circles" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" className="text-primary" fill="currentColor" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#pattern-circles)" />
            </svg>
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">Our Core Philosophy</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Driven by values, guided by science.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { 
                  title: "Mission", 
                  desc: "Serving millions of acres while enabling farmers as Agri entrepreneurs.", 
                  icon: <Sprout className="w-10 h-10" /> 
                },
                { 
                  title: "Vision", 
                  desc: "Connecting Soil to Soul via Happy crops through holistic nutrition.", 
                  icon: <Globe className="w-10 h-10" /> 
                },
                { 
                  title: "Commitment", 
                  desc: "Protecting environment and soil ecosystem through scientific innovation.", 
                  icon: <Heart className="w-10 h-10" /> 
                },
              ].map((card, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -10 }}
                  className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 group hover:border-primary/30 transition-all"
                >
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    {card.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{card.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{card.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-white/20">
              {[
                { number: 15, suffix: "+", label: "Years Experience" },
                { number: 50, suffix: "+", label: "Products Developed" },
                { number: 5, suffix: "M+", label: "Acres Served" },
              ].map((stat, idx) => (
                <div key={idx} className="pt-8 md:pt-0 px-4">
                  <div className="text-6xl font-display font-bold mb-2">
                    <CountUp end={stat.number} duration={2.5} enableScrollSpy />
                    {stat.suffix}
                  </div>
                  <div className="text-white/80 font-medium text-lg uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Criyagen */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold text-gray-900">Why Choose Criyagen?</h2>
              <p className="text-gray-600 mt-4">We combine traditional wisdom with modern biotechnology.</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-gray-50 hover:bg-white border border-transparent hover:border-gray-200 hover:shadow-xl transition-all duration-300">
                  <div className="bg-white w-14 h-14 rounded-full shadow-sm flex items-center justify-center mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Products Preview */}
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-4xl font-display font-bold text-gray-900">Our Solutions</h2>
                <p className="text-gray-600 mt-2">Comprehensive care for every stage of growth.</p>
              </div>
              <Link href="/products">
                <span className="hidden md:flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all cursor-pointer">
                  View All Products <ArrowRight className="w-5 h-5" />
                </span>
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((cat, idx) => (
                <Link key={idx} href="/products">
                  <div className={`cursor-pointer group h-full p-8 rounded-2xl ${cat.color} hover:shadow-lg transition-all border border-transparent hover:border-black/5`}>
                    <div className="h-40 mb-6 rounded-xl bg-white/60 flex items-center justify-center overflow-hidden">
                       {/* Placeholder for category icon/image */}
                       <Sprout className="w-16 h-16 text-gray-400 group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">{cat.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{cat.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
            
            <div className="mt-8 text-center md:hidden">
              <Link href="/products">
                <button className="text-primary font-bold">View All Products &rarr;</button>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary to-green-800 z-0" />
          {/* Abstract circles */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
          
          <div className="container mx-auto px-4 relative z-10 text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Ready to grow more with less cost?
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Join thousands of farmers who have transformed their yields with Criyagen's sustainable solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/products">
                <button className="px-8 py-4 bg-white text-primary font-bold rounded-xl shadow-lg hover:bg-gray-100 hover:scale-105 transition-all">
                  View Products
                </button>
              </Link>
              <Link href="/contact">
                <button className="px-8 py-4 bg-primary-foreground/20 backdrop-blur-md text-white border border-white/30 font-bold rounded-xl hover:bg-white/30 transition-all">
                  Contact Criyagen
                </button>
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </PageTransition>
  );
}
