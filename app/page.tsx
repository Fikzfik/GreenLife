"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowRight,
  Heart,
  TrendingUp,
  Users,
  Award
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import ColourfulText from "@/components/ui/colourful-text";

// Import images individually
import heroBg from "../public/hero-bg.png";
import lifestyleImg from "../public/lifestyle.png";
import productsImg from "../public/products.png";

// Import new impact stats images
import impactReforestation from "../public/impact-reforestation.png";
import impactOcean from "../public/impact-ocean.png";
import impactEnergy from "../public/impact-energy.png";

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroBg}
          alt="Forest Background"
          fill
          className="object-cover"
          placeholder="blur"
          priority
        />
        <div className="absolute inset-0 bg-black/40 md:bg-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-transparent to-stone-900/10" />
      </div>

      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Sustainable Living Initiative</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-center text-white relative z-2 font-sans mb-8 leading-tight">
            Restore Balance To <br className="hidden md:block" /> Our <ColourfulText text="Precious Planet" />
          </h1>

          <p className="text-lg md:text-xl text-stone-200 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Join a global community dedicated to preserving nature through conscious choices and sustainable habits. Small steps create big change.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-8 h-12 text-base shadow-lg shadow-emerald-900/20">
              Start Your Journey
            </Button>
            <Button variant="outline" size="lg" className="bg-white/10 border-white/30 text-white hover:bg-white/20 rounded-full px-8 h-12 text-base backdrop-blur-sm">
              Learn More
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span className="text-xs tracking-widest uppercase">Scroll Down</span>
        <ArrowRight className="rotate-90" size={16} />
      </motion.div>
    </section>
  );
};

// --- IMPACT STATS SECTION (Mission Replacement) ---
const ImpactSection = () => {
  const stats = [
    {
      image: impactReforestation,
      label: "Trees Planted",
      value: "2.5M+",
      desc: "Restoring lungs of the earth across 5 continents.",
      icon: <TrendingUp size={20} />
    },
    {
      image: impactOcean,
      label: "Plastic Removed",
      value: "10K Tons",
      desc: "Cleaning coastlines and protecting marine life.",
      icon: <Users size={20} />
    },
    {
      image: impactEnergy,
      label: "Clean Energy",
      value: "500 GWh",
      desc: "Generated through community solar projects.",
      icon: <Award size={20} />
    }
  ];

  return (
    <section id="impact" className="py-24 bg-stone-900 text-white relative overflow-hidden">
      {/* Radial Gradient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-stone-900 to-stone-900 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Real World Impact</h2>
            <p className="text-stone-400 max-w-lg text-lg">
              We measure our success not just by awareness, but by tangible differences made in ecosystems worldwide.
            </p>
          </div>
          <Button variant="outline" className="border-stone-700 text-stone-300 hover:bg-stone-800 hover:text-white">
            View Annual Report
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="group relative bg-stone-800/50 border border-stone-800 rounded-3xl overflow-hidden hover:border-emerald-500/50 transition-colors duration-500"
            >
              {/* Image Area */}
              <div className="h-48 w-full relative bg-stone-800 flex items-center justify-center p-8 overflow-hidden">
                <div className="absolute inset-0 bg-emerald-500/5 group-hover:bg-emerald-500/10 transition-colors duration-500" />
                <Image
                  src={stat.image}
                  alt={stat.label}
                  className="object-contain w-full h-full drop-shadow-2xl group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Text Area */}
              <div className="p-8">
                <div className="flex items-center gap-2 text-emerald-400 font-medium mb-2">
                  {stat.icon}
                  <span className="uppercase tracking-wider text-xs">{stat.label}</span>
                </div>
                <div className="text-4xl font-bold text-white mb-3 tracking-tight">{stat.value}</div>
                <p className="text-stone-400 leading-relaxed text-sm">
                  {stat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LifestyleSection = () => {
  return (
    <section id="lifestyle" className="py-24 bg-stone-50 overflow-hidden">
      <div className="container mx-auto px-6">

        {/* Section 1 */}
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20 mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-white shadow-xl rotate-2 hover:rotate-0 transition-transform duration-500">
              <Image
                src={lifestyleImg}
                alt="Sustainable Home"
                fill
                className="object-cover"
                placeholder="blur"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-stone-900 mb-6 leading-tight">
              Design a Life <br /> In Harmony with Nature.
            </h2>
            <p className="text-lg text-stone-600 mb-8 leading-relaxed">
              Sustainable living isn't just about what you buy—it's about how you live. We help you design a modern lifestyle that respects the environment without sacrificing comfort or aesthetics.
            </p>
            <ul className="space-y-4 mb-8">
              {['Renewable Energy Integration', 'Smart Water Conservation', 'Organic Home Gardening'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-stone-700 font-medium">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
                    {/* Using Check icon or similar leaf icon */}
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <Button variant="outline" className="border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white rounded-full px-8">
              Explore Concepts
            </Button>
          </motion.div>
        </div>

        {/* Section 2 */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-white shadow-xl -rotate-2 hover:rotate-0 transition-transform duration-500">
              <Image
                src={productsImg}
                alt="Eco Products"
                fill
                className="object-cover"
                placeholder="blur"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <div className="text-emerald-700 font-semibold tracking-wide uppercase mb-2">Conscious Consumption</div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-stone-900 mb-6 leading-tight">
              Small Switches, <br /> Big Difference.
            </h2>
            <p className="text-lg text-stone-600 mb-8 leading-relaxed">
              Replace single-use plastics with durable, natural materials. Our curated selection of everyday essentials proves that eco-friendly can be beautiful, functional, and affordable.
            </p>
            <Button className="bg-stone-900 text-white hover:bg-stone-800 rounded-full px-8">
              View Collection
            </Button>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-24 bg-emerald-900 text-white relative overflow-hidden">
      {/* Abstract Shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-800 rounded-full blur-3xl opacity-20 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500 rounded-full blur-3xl opacity-10 -translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-6 relative z-10 text-center max-w-2xl">
        <Heart className="mx-auto text-emerald-400 mb-6" size={48} />
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to make a change?</h2>
        <p className="text-emerald-100 text-lg mb-10 leading-relaxed">
          Join over 50,000 community members taking daily action for a greener planet. Sign up for our weekly guide.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          />
          <Button className="bg-white text-emerald-900 hover:bg-emerald-50 rounded-full px-8 font-semibold">
            Subscribe
          </Button>
        </div>
      </div>
    </section>
  );
};

export default function GreenLifeLandingPage() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans selection:bg-emerald-200 selection:text-emerald-900">
      <SiteHeader />
      <Hero />
      <ImpactSection />
      <LifestyleSection />
      <CTA />
      <SiteFooter />
    </div>
  );
}
