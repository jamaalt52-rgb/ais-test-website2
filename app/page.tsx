"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  Menu,
  X,
  Truck,
  Sparkles,
  Package,
  Building2,
  CheckCircle2,
  Star,
  Quote,
  ShieldCheck,
  Clock,
  Banknote,
  Users,
  ChevronDown,
  ChevronUp,
  MessageCircle,
} from "lucide-react";
import Image from "next/image";

const STAGGER_CHILD_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const STAGGER_CONTAINER_VARIANTS = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  // Quote Calculator State
  const [serviceType, setServiceType] = useState("Moving Only");
  const [propertySize, setPropertySize] = useState("1 Bedroom");
  const [estimatedQuote, setEstimatedQuote] = useState(350);

  // Booking Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    details: "",
  });
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("loading");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, serviceType, propertySize, estimatedQuote }),
      });
      if (!res.ok) throw new Error("Request failed");
      setFormStatus("success");
      setFormData({ name: "", phone: "", email: "", date: "", details: "" });
    } catch {
      setFormStatus("error");
    }
  };

  useEffect(() => {
    // Basic calculator logic
    let base = 250; // base price
    if (serviceType.includes("Cleaning")) base += 150;
    if (serviceType.includes("Bundle")) base += 350;

    if (propertySize === "2 Bedrooms") base += 150;
    if (propertySize === "3 Bedrooms") base += 300;
    if (propertySize === "4+ Bedrooms") base += 500;

    setEstimatedQuote(base);
  }, [serviceType, propertySize]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-[var(--color-tandia-red)] selection:text-white">
      {/* Navigation */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-2">
            {/* Minimalist Logo Construction */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[var(--color-tandia-red)] rounded-lg flex items-center justify-center font-bold text-white text-2xl">
                T
              </div>
              <span className="text-2xl font-extrabold tracking-tighter text-[#111]">
                TANDIA<span className="text-[var(--color-tandia-red)]">.</span>
              </span>
            </div>
            <div className="hidden sm:flex border-l-2 border-gray-200 h-6 mx-3"></div>
            <div className="hidden sm:flex text-xs font-medium uppercase tracking-widest text-gray-500">
              Moving &<br />
              Cleaning
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 font-medium text-sm">
            <a
              href="#services"
              className="hover:text-[var(--color-tandia-red)] transition-colors"
            >
              Services
            </a>
            <a
              href="#process"
              className="hover:text-[var(--color-tandia-red)] transition-colors"
            >
              Process
            </a>
            <a
              href="#book"
              className="hover:text-[var(--color-tandia-red)] transition-colors"
            >
              Pricing
            </a>
            <a
              href="#reviews"
              className="hover:text-[var(--color-tandia-red)] transition-colors"
            >
              Reviews
            </a>
            <a
              href="#faq"
              className="hover:text-[var(--color-tandia-red)] transition-colors"
            >
              FAQ
            </a>
            <a
              href="#book"
              className="bg-black text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-zinc-800 transition-colors uppercase tracking-tight"
            >
              Get Quote
            </a>
          </nav>

          <button
            className="md:hidden text-gray-900"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-20"
          >
            <div className="flex flex-col p-6 space-y-6 text-xl font-display font-medium">
              <a href="#services" onClick={() => setMobileMenuOpen(false)}>
                Services
              </a>
              <a href="#process" onClick={() => setMobileMenuOpen(false)}>
                Process
              </a>
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>
                Pricing
              </a>
              <a href="#reviews" onClick={() => setMobileMenuOpen(false)}>
                Reviews
              </a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)}>
                FAQ
              </a>
              <a
                href="#book"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[var(--color-tandia-red)]"
              >
                Get a Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={STAGGER_CONTAINER_VARIANTS}
                className="max-w-2xl"
              >
                <motion.div
                  variants={STAGGER_CHILD_VARIANTS}
                  className="inline-flex items-center gap-2 bg-white px-3 py-1 rounded-full border border-gray-100 shadow-sm mb-6 w-fit"
                >
                  <span className="flex h-2 w-2 rounded-full bg-[var(--color-tandia-red)]"></span>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">
                    Premium Moving & Cleaning
                  </span>
                </motion.div>

                <motion.h1
                  variants={STAGGER_CHILD_VARIANTS}
                  className="text-[48px] sm:text-[60px] lg:text-[72px] leading-[0.9] tracking-[-0.03em] font-extrabold mb-6"
                >
                  We Move It. <br />
                  We Clean It. <br />
                  <span className="text-[var(--color-tandia-red)] underline decoration-4 underline-offset-8">
                    You Relax.
                  </span>
                </motion.h1>

                <motion.p
                  variants={STAGGER_CHILD_VARIANTS}
                  className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed"
                >
                  New York City&apos;s modern standard for residential and
                  commercial relocations. Experience a seamless transition with
                  our white-glove moving and deep cleaning professionals.
                </motion.p>

                <motion.div
                  variants={STAGGER_CHILD_VARIANTS}
                  className="flex flex-wrap gap-4"
                >
                  <a
                    href="#book"
                    className="flex items-center bg-black text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-tight hover:bg-zinc-800 transition-all shadow-xl active:scale-95 group"
                  >
                    Get a Free Quote
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a
                    href="#services"
                    className="flex items-center bg-white text-gray-900 border border-gray-200 px-8 py-4 rounded-full font-medium hover:bg-gray-50 transition-all active:scale-95"
                  >
                    Explore Services
                  </a>
                </motion.div>

                <motion.div
                  variants={STAGGER_CHILD_VARIANTS}
                  className="mt-10 flex items-center gap-6 opacity-70"
                >
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <ShieldCheck className="w-5 h-5" /> Fully Insured
                  </div>
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <Clock className="w-5 h-5" /> Fast Response
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative lg:h-[600px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl"
              >
                <div className="absolute inset-0 bg-gray-200 animate-pulse" />
                <Image
                  src="https://picsum.photos/seed/moving2/800/1000"
                  alt="Professional movers in action"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                {/* Floating elements */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="absolute bottom-6 left-6 right-6 lg:left-auto lg:-right-6 lg:bottom-12 bg-white rounded-2xl p-4 shadow-xl flex items-center gap-4 lg:w-72"
                >
                  <div className="bg-green-100 text-green-600 p-3 rounded-full">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold font-display text-sm">
                      Same-Day Service
                    </h4>
                    <p className="text-xs text-gray-500">
                      Available across NYC
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section id="services" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-[var(--color-tandia-red)] font-bold tracking-wider uppercase text-sm mb-3">
                Our Expertise
              </h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4 tracking-tight">
                Premium services for a <br className="hidden md:block" />{" "}
                seamless transition.
              </h3>
              <p className="text-gray-600 text-lg">
                We handle the heavy lifting and the deep cleaning, so you
                don&apos;t have to lift a finger.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Truck,
                  title: "Local & Long Distance",
                  desc: "Reliable moving across town or across the country with full tracking.",
                },
                {
                  icon: Building2,
                  title: "Commercial Relocation",
                  desc: "Minimal downtime office moves tailored to your business needs.",
                },
                {
                  icon: Package,
                  title: "White-Glove Packing",
                  desc: "Careful wrapping and packing of all your belongings.",
                },
                {
                  icon: Sparkles,
                  title: "Move-In/Out Cleaning",
                  desc: "Detailed deep cleaning ensuring the space is spotless.",
                },
                {
                  icon: ShieldCheck,
                  title: "Furniture Handling",
                  desc: "Expert disassembly, protection, and reassembly.",
                },
                {
                  icon: Clock,
                  title: "Same-Day Services",
                  desc: "Urgent moving and cleaning handled with speed and care.",
                },
              ].map((service, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group bg-[var(--color-tandia-beige)] rounded-3xl p-8 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100"
                >
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-[var(--color-tandia-red)] group-hover:text-white transition-colors duration-300 text-gray-900">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold font-display mb-3">
                    {service.title}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    {service.desc}
                  </p>
                  <a
                    href="#book"
                    className="inline-flex items-center text-sm font-bold text-gray-900 group-hover:text-[var(--color-tandia-red)] transition-colors"
                  >
                    Learn more <ArrowRight className="w-4 h-4 ml-1" />
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US / FEATURES */}
        <section className="py-24 bg-[var(--color-tandia-black)] text-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-[var(--color-tandia-red)] font-bold tracking-wider uppercase text-sm mb-3">
                  The Tandia Standard
                </h2>
                <h3 className="text-4xl md:text-5xl font-display font-bold mb-6 tracking-tight leading-tight">
                  Why settle for less when <br /> you can have the best?
                </h3>
                <p className="text-gray-400 text-lg mb-8 max-w-lg leading-relaxed">
                  We&apos;ve redefined the logistics of moving and cleaning. No
                  hidden fees, no unreliable crews—just professional service you
                  can trust.
                </p>

                <div className="space-y-6">
                  {[
                    "Licensed, Bonded, and Fully Insured",
                    "Transparent Affordable Pricing",
                    "Highly Trained Professional Teams",
                    "100% Satisfaction Guarantee",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="bg-white/10 p-2 rounded-full text-[var(--color-tandia-red)]">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <span className="font-medium text-gray-200">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-12 flex items-center gap-8 border-t border-white/10 pt-8">
                  <div>
                    <div className="text-4xl font-display font-bold mb-1">
                      5+
                    </div>
                    <div className="text-gray-400 text-sm">Years Exp.</div>
                  </div>
                  <div>
                    <div className="text-4xl font-display font-bold mb-1">
                      2k+
                    </div>
                    <div className="text-gray-400 text-sm">Moves Done</div>
                  </div>
                  <div>
                    <div className="text-4xl font-display font-bold mb-1">
                      4.9
                    </div>
                    <div className="text-gray-400 text-sm">Star Rating</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative h-[500px] lg:h-[700px] rounded-[3rem] overflow-hidden"
              >
                <div className="absolute inset-0 bg-gray-800 animate-pulse" />
                <Image
                  src="https://picsum.photos/seed/clean/800/1200"
                  alt="Professional cleaning service"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* PROCESS SECTION */}
        <section id="process" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-[var(--color-tandia-red)] font-bold tracking-wider uppercase text-sm mb-3">
                How It Works
              </h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-gray-900 tracking-tight">
                Simple. Transparent. Efficient.
              </h3>
            </div>

            <div className="grid md:grid-cols-3 gap-12 relative">
              <div className="hidden md:block absolute top-[40px] left-[15%] right-[15%] h-[2px] bg-gray-100 border-t-2 border-dashed border-gray-200 z-0" />

              {[
                {
                  step: "01",
                  title: "Book Online",
                  desc: "Get an instant quote and pick a date that works for you. Clear pricing upfront.",
                },
                {
                  step: "02",
                  title: "We Move & Clean",
                  desc: "Our expert team arrives on time, fully equipped to handle moving and deep cleaning.",
                },
                {
                  step: "03",
                  title: "You Relax",
                  desc: "Step into your spotless new space while we handle the heavy lifting.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="relative z-10 text-center"
                >
                  <div className="w-20 h-20 mx-auto bg-white border-8 border-[var(--color-tandia-beige)] shadow-xl rounded-full flex items-center justify-center mb-6">
                    <span className="text-2xl font-display font-bold text-[var(--color-tandia-red)]">
                      {item.step}
                    </span>
                  </div>
                  <h4 className="text-2xl font-display font-bold mb-4">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed max-w-sm mx-auto">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY SECTION */}
        <section className="py-2 bg-white">
          <div className="flex overflow-hidden">
            <motion.div
              animate={{ x: [0, -1000] }}
              transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
              className="flex gap-4 px-2 whitespace-nowrap min-w-max"
            >
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="relative w-72 h-80 rounded-2xl overflow-hidden shadow-md"
                >
                  <Image
                    src={`https://picsum.photos/seed/move${i}/400/500`}
                    alt={`Gallery view ${i}`}
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* REVIEWS SECTION */}
        <section id="reviews" className="py-24 bg-[var(--color-tandia-beige)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-[var(--color-tandia-red)] font-bold tracking-wider uppercase text-sm mb-3">
              Testimonials
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-16 tracking-tight">
              Trusted by hundreds of families.
            </h3>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "Sarah Jenkins",
                  text: "The team was incredible. They packed my entire apartment and did a move-out clean that got my full deposit back. Worth every penny.",
                },
                {
                  name: "Marcus T.",
                  text: "Real professionals. Arrived early, wrapped everything perfectly, and moved us across the state without a single scratch on our furniture.",
                },
                {
                  name: "Emily Robinson",
                  text: "I bundled their moving and move-in deep cleaning service. Walking into a spotless new house was the best feeling ever.",
                },
              ].map((review, i) => (
                <div
                  key={i}
                  className="bg-white p-10 rounded-3xl text-left shadow-sm hover:shadow-lg transition-shadow relative"
                >
                  <Quote className="absolute top-8 right-8 w-10 h-10 text-[var(--color-tandia-beige)]" />
                  <div className="flex text-yellow-400 mb-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-8 font-medium">
                    &quot;{review.text}&quot;
                  </p>
                  <div className="font-bold font-display">{review.name}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">
                    Verified Client
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRICING & BOOKING SECTION (SPLIT) */}
        <section id="book" className="py-24 bg-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-[var(--color-tandia-beige)] hidden lg:block rounded-l-[4rem]"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-12 gap-16">
              {/* Left Column: Pricing Preview & Info */}
              <div className="lg:col-span-5">
                <h2 className="text-[var(--color-tandia-red)] font-bold tracking-wider uppercase text-sm mb-3">
                  Straightforward Pricing
                </h2>
                <h3 className="text-4xl font-display font-bold text-gray-900 mb-6 tracking-tight">
                  Transparent quotes. <br /> No surprises.
                </h3>
                <p className="text-gray-600 mb-10 leading-relaxed">
                  Bundle moving and cleaning for the best value. Get a custom
                  quote based on your specific inventory and property size.
                </p>

                <div className="space-y-4 mb-10">
                  <div className="p-6 border border-gray-200 rounded-2xl hover:border-[var(--color-tandia-red)] transition-colors bg-white">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-bold font-display text-lg">
                        Studio / 1 BR Move
                      </h4>
                      <div className="text-[var(--color-tandia-red)] font-bold">
                        From $350
                      </div>
                    </div>
                    <p className="text-sm text-gray-500">
                      2 Movers + Truck + Basic Wrap
                    </p>
                  </div>

                  <div className="p-6 border border-[var(--color-tandia-red)] bg-red-50/30 rounded-2xl relative shadow-sm">
                    <div className="absolute -top-3 right-4 bg-[var(--color-tandia-red)] text-white text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full">
                      Most Popular
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-bold font-display text-lg">
                        Move + Deep Clean
                      </h4>
                      <div className="text-[var(--color-tandia-red)] font-bold">
                        Bundle & Save
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">
                      Full move plus deep clean of old or new home
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Booking Form */}
              <div className="lg:col-span-7">
                <div className="bg-white/80 backdrop-blur-md border border-black/5 rounded-[32px] p-8 lg:p-10 shadow-2xl">
                  <h3 className="text-3xl font-display font-bold mb-8">
                    Get Your Free Quote
                  </h3>

                  <div className="bg-[var(--color-tandia-beige)] p-6 rounded-2xl mb-8 flex items-center justify-between border border-[var(--color-tandia-red)]/10">
                    <div>
                      <div className="font-display font-bold text-gray-900 border-b border-gray-200 pb-2 mb-2">
                        Quote Calculator Tool
                      </div>
                      <p className="text-sm text-gray-500">
                        Live Estimated Cost
                      </p>
                    </div>
                    <div className="text-3xl font-display font-bold text-[var(--color-tandia-red)]">
                      ~${estimatedQuote}
                    </div>
                  </div>

                  {formStatus === "success" ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center text-center py-16 gap-4"
                    >
                      <div className="bg-green-100 text-green-600 rounded-full p-4">
                        <CheckCircle2 className="w-10 h-10" />
                      </div>
                      <h4 className="text-2xl font-display font-bold">Quote Request Sent!</h4>
                      <p className="text-gray-500 max-w-xs">
                        We&apos;ve received your request and will get back to you with a firm quote within 15 minutes.
                      </p>
                      <button
                        onClick={() => setFormStatus("idle")}
                        className="mt-4 text-sm font-bold text-[var(--color-tandia-red)] hover:underline"
                      >
                        Submit another request
                      </button>
                    </motion.div>
                  ) : (
                    <form className="space-y-5" onSubmit={handleSubmit}>
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-2">
                            Service Needed
                          </label>
                          <select
                            value={serviceType}
                            onChange={(e) => setServiceType(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl focus:ring-2 focus:ring-[var(--color-tandia-red)] focus:border-transparent outline-none transition-all text-gray-700"
                          >
                            <option>Moving Only</option>
                            <option>Cleaning Only</option>
                            <option>Moving + Cleaning Bundle</option>
                            <option>Packing Services</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-2">
                            Property Size
                          </label>
                          <select
                            value={propertySize}
                            onChange={(e) => setPropertySize(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl focus:ring-2 focus:ring-[var(--color-tandia-red)] focus:border-transparent outline-none transition-all text-gray-700"
                          >
                            <option>Studio</option>
                            <option>1 Bedroom</option>
                            <option>2 Bedrooms</option>
                            <option>3 Bedrooms</option>
                            <option>4+ Bedrooms</option>
                            <option>Office / Commercial</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-2">
                            Name
                          </label>
                          <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleFormChange}
                            className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl focus:ring-2 focus:ring-[var(--color-tandia-red)] focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-2">
                            Phone
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            required
                            value={formData.phone}
                            onChange={handleFormChange}
                            className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl focus:ring-2 focus:ring-[var(--color-tandia-red)] focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                            placeholder="(929) 555-0000"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-2">
                            Email
                          </label>
                          <input
                            type="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleFormChange}
                            className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl focus:ring-2 focus:ring-[var(--color-tandia-red)] focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                            placeholder="john@example.com"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-2">
                            Target Date
                          </label>
                          <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleFormChange}
                            className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl focus:ring-2 focus:ring-[var(--color-tandia-red)] focus:border-transparent outline-none transition-all text-gray-700"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-2">
                          Additional Details
                        </label>
                        <textarea
                          rows={4}
                          name="details"
                          value={formData.details}
                          onChange={handleFormChange}
                          className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl focus:ring-2 focus:ring-[var(--color-tandia-red)] focus:border-transparent outline-none transition-all placeholder:text-gray-400 resize-none"
                          placeholder="Any large furniture, stairs, or special requests?"
                        ></textarea>
                      </div>

                      {formStatus === "error" && (
                        <p className="text-sm text-red-500 text-center">
                          Something went wrong. Please try again or call us directly.
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={formStatus === "loading"}
                        className="w-full bg-[var(--color-tandia-red)] text-white py-4 rounded-xl font-bold uppercase tracking-wide hover:opacity-90 transition-opacity shadow-lg shadow-red-200 disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {formStatus === "loading" ? "Sending…" : "Request Official Quote"}
                      </button>
                      <p className="text-center text-xs text-gray-500 mt-4">
                        This is a rough estimate. We typically respond with a firm
                        quote within 15 minutes.
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ ACCORDION SECTION */}
        <section id="faq" className="py-24 bg-[var(--color-tandia-beige)]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold text-gray-900 tracking-tight mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-600">
                Common questions about our moving and cleaning services.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: "Are you fully insured?",
                  a: "Yes, TANDIA Moving & Cleaning is fully licensed, bonded, and insured. We offer comprehensive valuation coverage to ensure your peace of mind during any service.",
                },
                {
                  q: "Do I need to supply cleaning products?",
                  a: "No, our deep cleaning teams arrive fully equipped with professional-grade, eco-friendly cleaning supplies and equipment.",
                },
                {
                  q: "How far in advance should I book?",
                  a: "We recommend booking at least 2 weeks in advance for moves, especially at the end of the month. However, we do accommodate same-day and emergency requests based on availability.",
                },
                {
                  q: "What is included in the Move-Out Deep Clean?",
                  a: "Our move-out clean includes scrubbing baseboards, inside cabinets/drawers, inside the oven and fridge, interior windows, and deep sanitation of all bathrooms and kitchens to ensure deposit recovery.",
                },
              ].map((faq, i) => (
                <FAQItem key={i} question={faq.q} answer={faq.a} />
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-gray-950 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16 border-b border-gray-800 pb-16">
            <div className="md:col-span-1">
              <div className="text-3xl font-bold font-display tracking-tight text-white mb-6">
                <span className="text-[var(--color-tandia-red)]">TANDIA</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Premium moving and cleaning services tailored to make your
                transition effortless.
              </p>
              <div className="flex gap-4">
                {/* Social Placeholders */}
                <div className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-[var(--color-tandia-red)] transition-colors cursor-pointer">
                  <span className="font-bold font-display">IG</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-[var(--color-tandia-red)] transition-colors cursor-pointer">
                  <span className="font-bold font-display">FB</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold font-display mb-6">Services</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Residential Moving
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Commercial Relocation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Packing Services
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Deep Cleaning
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Move-in/Out Cleaning
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold font-display mb-6">Contact</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex items-center gap-3">
                  <Phone size={16} /> (929) 655-8321
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={16} /> jamalthom3@gmail.com
                </li>
                <li className="flex items-center gap-3">
                  <MapPin size={16} /> New York City, NY
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold font-display mb-6">Business Hours</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex justify-between">
                  <span>Mon - Fri</span> <span>7:00 AM - 8:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span> <span>8:00 AM - 5:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span> <span>9:00 AM - 5:00 PM</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
            <p>
              &copy; {new Date().getFullYear()} TANDIA Moving & Cleaning. All
              rights reserved.
            </p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING ACTION BUTTON */}
      <button
        onClick={() => setChatOpen(true)}
        className="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 w-16 h-16 bg-[var(--color-tandia-red)] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-[60] group border-4 border-white cursor-pointer"
        aria-label="Open Chat"
      >
        <MessageCircle size={28} />
      </button>

      {/* CHAT PLACEHOLDER */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-28 right-6 lg:right-10 w-80 bg-white rounded-3xl shadow-2xl z-[60] overflow-hidden border border-gray-200 flex flex-col"
          >
            <div className="bg-[var(--color-tandia-red)] text-white p-4 flex justify-between items-center">
              <div className="font-display font-bold flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400" />
                Live Chat
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="text-white hover:text-gray-200"
              >
                <X size={20} />
              </button>
            </div>
            <div className="h-64 bg-gray-50 p-4 overflow-y-auto flex flex-col gap-3">
              <div className="text-xs text-center text-gray-400 my-2">
                Today
              </div>
              <div className="bg-white p-3 rounded-2xl rounded-tl-sm text-sm text-gray-700 shadow-sm self-start max-w-[85%]">
                Hi there! 👋 I&apos;m from the TANDIA team. Looking for a quote
                or have a quick question?
              </div>
            </div>
            <div className="p-3 bg-white border-t border-gray-100 flex items-center">
              <input
                type="text"
                placeholder="Type your message..."
                className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-[var(--color-tandia-red)]"
              />
              <button className="ml-2 bg-[var(--color-tandia-red)] text-white p-2 rounded-full">
                <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Simple Accordion Component for FAQ
function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-2xl bg-white overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
      >
        <span className="font-bold font-display text-gray-900">{question}</span>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-gray-500" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500" />
        )}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-6 pb-5 text-gray-600 leading-relaxed text-sm"
          >
            {answer}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
