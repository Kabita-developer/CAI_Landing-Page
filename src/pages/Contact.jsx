import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Contact = () => {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: 'Web Development',
    message: '',
  });

  const services = useMemo(
    () => [
      'Web Development',
      'App Development',
      'AI Solutions',
      'Digital Marketing',
      'Graphics Design',
      'E-commerce Development',
      'SEO & AEO Services',
    ],
    []
  );

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    // UI-only: no backend wiring requested
  };

  const itemEnter = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="relative">
      <Navbar />

      <main className="bg-background">
        {/* Hero */}
        <section className="relative pt-32 pb-16 overflow-hidden bg-dark">
          <div className="absolute top-[-20%] right-[-10%] w-[55%] h-[55%] bg-secondary/20 rounded-full blur-[120px] animate-pulse-soft" />
          <div className="absolute bottom-[-20%] left-[-10%] w-[45%] h-[45%] bg-accent/20 rounded-full blur-[110px] animate-float" />

          <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="max-w-3xl"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-secondary font-bold text-sm mb-6">
                Contact Us
              </span>
              <h1 className="text-4xl lg:text-6xl font-black text-white leading-[1.1] mb-6">
                Let’s Build Something <span className="text-gradient">Exceptional</span>
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed">
                Share your requirements and we’ll respond with a clear plan, timeline, and a quote tailored to your goals.
              </p>
            </motion.div>
          </div>

          {/* Wave Divider */}
          <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
            <svg
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              className="relative block w-full h-[60px] lg:h-[100px] fill-background"
            >
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C57.21,103.6,114.45,110.1,172.56,101,228.45,92.31,273.43,65.29,321.39,56.44Z" />
            </svg>
          </div>
        </section>

        {/* Content */}
        <section className="section-padding">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left: Info */}
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ staggerChildren: 0.08 }}
                className="lg:col-span-5"
              >
                <motion.div variants={itemEnter} className="mb-8">
                  <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-4 block">
                    Cripcocode Artificial Intelligence Pvt Ltd
                  </span>
                  <h2 className="text-3xl lg:text-4xl font-black text-dark mb-4 leading-tight">
                    Talk to our team for a <span className="text-gradient">fast</span> response
                  </h2>
                  <p className="text-slate-600 leading-relaxed text-lg">
                    We help businesses build modern digital products, AI solutions, and growth systems with a clear, measurable
                    outcome.
                  </p>
                </motion.div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {[
                    {
                      icon: <Mail className="w-5 h-5" />,
                      label: 'Email',
                      value: 'cripcocodeartificialintelligen@gmail.com',
                      valueClassName: 'break-all',
                    },
                    {
                      icon: <Phone className="w-5 h-5" />,
                      label: 'Phone',
                      value: '+91 91 8617318068',
                    },
                    {
                      icon: <MapPin className="w-5 h-5" />,
                      label: 'Address',
                      value: 'Dum Dum Cant, NagerbazarKolkata, West Bengal, India, 700028',
                    },
                    {
                      icon: <Clock className="w-5 h-5" />,
                      label: 'Hours',
                      value: 'Mon–Sat: 10am – 7pm',
                    },
                  ].map((card) => (
                    <motion.div
                      key={card.label}
                      variants={itemEnter}
                      whileHover={{ y: -6 }}
                      className="bg-white rounded-3xl border border-slate-100 shadow-soft hover:shadow-premium transition-all duration-300 p-6"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center mb-4">
                        {card.icon}
                      </div>
                      <p className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2">{card.label}</p>
                      <p className={`text-dark font-bold leading-snug ${card.valueClassName ?? ''}`}>{card.value}</p>
                    </motion.div>
                  ))}
                </div>

                <motion.div variants={itemEnter} className="mt-10">
                  <div className="glass-card rounded-3xl p-6 lg:p-8">
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <h3 className="text-xl font-black text-dark mb-2">Prefer a quick call?</h3>
                        <p className="text-slate-600 leading-relaxed">
                          Share a brief and we’ll schedule a consultation.
                        </p>
                      </div>
                      <div className="shrink-0">
                        <div className="w-12 h-12 rounded-2xl premium-gradient text-white flex items-center justify-center shadow-lg">
                          <ArrowRight className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Right: Form */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="lg:col-span-7"
              >
                <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-premium/40 shadow-soft p-8 lg:p-12 relative overflow-hidden">
                  <div className="absolute -top-24 -right-24 w-56 h-56 bg-secondary/10 rounded-full blur-2xl" />
                  <div className="absolute -bottom-24 -left-24 w-56 h-56 bg-accent/10 rounded-full blur-2xl" />

                  <div className="relative">
                    <h3 className="text-2xl lg:text-3xl font-black text-dark mb-3">Send us a message</h3>
                    <p className="text-slate-600 mb-8 leading-relaxed">
                      Fill out the form and our team will get back to you shortly.
                    </p>

                    <form onSubmit={onSubmit} className="grid md:grid-cols-2 gap-6">
                      <div className="md:col-span-1">
                        <label className="text-sm font-bold text-dark mb-2 block">Full Name</label>
                        <input
                          name="fullName"
                          value={form.fullName}
                          onChange={onChange}
                          type="text"
                          placeholder="Your name"
                          className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-5 py-4 text-dark placeholder:text-slate-400 focus:outline-none focus:border-secondary focus:bg-white transition-colors"
                        />
                      </div>

                      <div className="md:col-span-1">
                        <label className="text-sm font-bold text-dark mb-2 block">Email</label>
                        <input
                          name="email"
                          value={form.email}
                          onChange={onChange}
                          type="email"
                          placeholder="you@example.com"
                          className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-5 py-4 text-dark placeholder:text-slate-400 focus:outline-none focus:border-secondary focus:bg-white transition-colors"
                        />
                      </div>

                      <div className="md:col-span-1">
                        <label className="text-sm font-bold text-dark mb-2 block">Phone</label>
                        <input
                          name="phone"
                          value={form.phone}
                          onChange={onChange}
                          type="tel"
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-5 py-4 text-dark placeholder:text-slate-400 focus:outline-none focus:border-secondary focus:bg-white transition-colors"
                        />
                      </div>

                      <div className="md:col-span-1">
                        <label className="text-sm font-bold text-dark mb-2 block">Company (Optional)</label>
                        <input
                          name="company"
                          value={form.company}
                          onChange={onChange}
                          type="text"
                          placeholder="Company name"
                          className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-5 py-4 text-dark placeholder:text-slate-400 focus:outline-none focus:border-secondary focus:bg-white transition-colors"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="text-sm font-bold text-dark mb-2 block">Service</label>
                        <select
                          name="service"
                          value={form.service}
                          onChange={onChange}
                          className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-5 py-4 text-dark focus:outline-none focus:border-secondary focus:bg-white transition-colors"
                        >
                          {services.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="md:col-span-2">
                        <label className="text-sm font-bold text-dark mb-2 block">Message</label>
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={onChange}
                          rows={6}
                          placeholder="Tell us about your project..."
                          className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-5 py-4 text-dark placeholder:text-slate-400 focus:outline-none focus:border-secondary focus:bg-white transition-colors resize-none"
                        />
                      </div>

                      <div className="md:col-span-2 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between pt-2">
                        <button type="submit" className="btn-primary inline-flex items-center gap-2">
                          Send Message
                          <Send className="w-4 h-4" />
                        </button>
                        <p className="text-sm text-slate-500">
                          By submitting, you agree to be contacted by our team.
                        </p>
                      </div>
                    </form>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;

