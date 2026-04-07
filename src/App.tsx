/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ChevronRight, 
  HardHat, 
  Truck, 
  Construction, 
  ShieldCheck, 
  Globe, 
  Users, 
  Menu, 
  X,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import logo from './assets/logo.png';
import heroBg from './assets/hero_bg.png';
import aboutImg from './assets/about_machinery.png';
import infraImg from './assets/infrastructure_dev.png';
import projectMining from './assets/project_mining.png';
import projectGrading from './assets/project_grading.png';
import projectEarthworks from './assets/project_earthworks.png';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-industrial-charcoal/95 backdrop-blur-sm py-3 shadow-lg' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <a href="#home" className="flex items-center">
              <div className="bg-white p-1.5 rounded-sm flex items-center justify-center shadow-sm">
                <img 
                  src={logo} 
                  alt="Mincom Civils Logo" 
                  className={`transition-all duration-300 ${isScrolled ? 'h-6' : 'h-8'} w-auto`} 
                />
              </div>
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-white/80 hover:text-industrial-orange transition-colors uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className="bg-industrial-orange hover:bg-industrial-orange/90 text-white px-6 py-2.5 rounded-sm text-sm font-bold uppercase tracking-wider transition-all"
            >
              Get a Quote
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white p-2"
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-industrial-charcoal border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-white hover:text-industrial-orange transition-colors border-b border-white/5"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4">
                <a 
                  href="#contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-center bg-industrial-orange text-white py-4 rounded-sm font-bold uppercase"
                >
                  Get a Quote
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden bg-industrial-charcoal">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Large-scale earthworks operation with heavy machinery" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-industrial-charcoal via-industrial-charcoal/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-40 md:pt-0">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-6">
            <div className="h-[2px] w-12 bg-industrial-orange"></div>
            <span className="text-industrial-orange font-bold uppercase tracking-[0.3em] text-sm max-w-[200px] md:max-w-none">
              SADC Region Specialists
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-[1.1] mb-8 text-balance">
            Exquisite Earthworks & <span className="text-industrial-orange">Infrastructure Solutions</span>
          </h1>
          <p className="text-xl text-white/70 mb-10 leading-relaxed max-w-2xl">
            Mincom Civils delivers precision earthworks & infrastructure solutions across the SADC Region. Experience unmatched expertise in bulk earthmoving and sophisticated development.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#contact" 
              className="bg-industrial-orange hover:bg-industrial-orange/90 text-white px-8 py-4 rounded-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all group"
            >
              Partner with Mincom Civils <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#services" 
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-sm font-bold uppercase tracking-wider flex items-center justify-center transition-all"
            >
              Our Services
            </a>
          </div>
        </motion.div>
      </div>

      {/* Floating Stats or Details */}
      <div className="absolute bottom-0 left-0 w-full bg-industrial-orange/10 backdrop-blur-sm border-t border-white/10 py-8 hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-4 gap-8">
            {[
              { label: 'Availability', value: '24/7 Support', icon: Clock },
              { label: 'Region', value: 'SADC Coverage', icon: Globe },
              { label: 'Standards', value: 'ISO Certified', icon: ShieldCheck },
              { label: 'Fleet', value: 'Heavy Equipment', icon: Truck },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-4 border-r border-white/10 last:border-0">
                <stat.icon className="text-industrial-orange w-8 h-8" />
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-widest">{stat.label}</p>
                  <p className="text-white font-bold">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const AuthorityBanner = () => {
  return (
    <section className="py-16 bg-industrial-orange text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-1">
            <h2 className="text-3xl md:text-4xl font-display font-bold leading-tight">
              SADC’s Premier Bulk Earthworks & Infrastructure Development Specialists
            </h2>
          </div>
          <div className="lg:col-span-2">
            <p className="text-xl text-white/90 leading-relaxed">
              Mincom Civils has established itself as the leading provider of specialized bulk earthworks and infrastructure development solutions throughout the SADC Region. Our comprehensive approach combines advanced engineering expertise with a state-of-the-art heavy equipment fleet to deliver exceptional results for mining operations, commercial developments, and industrial facilities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block bg-industrial-orange/10 text-industrial-orange px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest mb-6">
              About Mincom Civils
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 text-industrial-charcoal leading-tight">
              Exceptional Earthworks & <span className="text-industrial-orange">Infrastructure Expertise</span>
            </h2>
            <p className="text-lg text-industrial-grey/80 mb-6 leading-relaxed">
              Mincom Civils delivers unparalleled excellence in large-scale bulk earthworks, precision earth moving, and sophisticated infrastructure development throughout the SADC Region. Experience unmatched expertise in every phase of your project.
            </p>
            <p className="text-lg text-industrial-grey/80 mb-10 leading-relaxed">
              Our state-of-the-art equipment fleet and specialized engineering expertise ensure that every project is executed with meticulous attention to detail, exceptional quality, and complete environmental compliance. Partner with Mincom Civils for reliable, high-capacity solutions.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {[
                'Large-scale excavation',
                'Site preparation',
                'Road construction',
                'Drainage systems',
                'Retaining walls',
                'Foundations',
                'Utilities installation',
                'Mining infrastructure'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-industrial-orange w-5 h-5 flex-shrink-0" />
                  <span className="font-medium text-industrial-charcoal">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-sm overflow-hidden shadow-2xl">
              <img 
                src={aboutImg} 
                alt="Heavy mining machinery in action" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 md:-bottom-8 md:-left-8 bg-industrial-charcoal p-6 md:p-10 rounded-sm shadow-xl">
              <div className="text-5xl font-display font-bold text-industrial-orange mb-2">8+</div>
              <div className="text-white font-bold uppercase tracking-widest text-sm">Years of Engineering<br/>Excellence</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const QualityCompliance = () => {
  return (
    <section className="py-24 bg-industrial-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-12 md:p-16 rounded-sm shadow-xl border border-black/5 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-industrial-orange"></div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-8 text-industrial-charcoal">
                Excellence in Specialized Services
              </h2>
              <p className="text-lg text-industrial-grey/80 mb-8 italic">
                "Every project is executed with meticulous attention to detail, exceptional quality, and complete environmental compliance."
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  'Strict quality control processes',
                  'Adherence to international safety standards',
                  'Complete environmental compliance',
                  'Meticulous attention to detail',
                  'Exceptional execution standards'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <ShieldCheck className="text-industrial-orange w-5 h-5 flex-shrink-0" />
                    <span className="font-bold text-industrial-charcoal text-sm uppercase tracking-wide">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-industrial-charcoal p-8 rounded-sm text-white">
              <h3 className="text-xl font-bold mb-4 text-industrial-orange">Exceptional Earthworks & Infrastructure Expertise</h3>
              <p className="text-white/70 leading-relaxed">
                Our commitment to excellence ensures that Mincom Civils remains the preferred partner for complex engineering projects across the SADC region. We don't just move earth; we build the foundations of progress.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: 'Premium Bulk Earthworks',
      icon: Construction,
      items: ['Large-scale excavation', 'Site preparation', 'Land clearing', 'Advanced soil management', 'Mining operations support']
    },
    {
      title: 'Precision Earth Moving',
      icon: Truck,
      items: ['Cut-and-fill operations', 'Expert grading', 'Specialized trenching', 'Material transportation', 'Heavy equipment operations']
    },
    {
      title: 'Sophisticated Infrastructure',
      icon: HardHat,
      items: ['Access roads & Haul roads', 'Engineered drainage systems', 'Retaining walls', 'Precision foundations', 'Utilities installation']
    },
    {
      title: 'Expert Project Management',
      icon: Users,
      items: ['Seamless execution', 'Precise coordination', 'Strict quality control', 'Environmental compliance', 'On-time delivery']
    }
  ];

  return (
    <section id="services" className="py-24 bg-industrial-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block bg-industrial-orange/10 text-industrial-orange px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest mb-6">
            Our Expertise
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-industrial-charcoal">
            Comprehensive Engineering Solutions
          </h2>
          <p className="text-lg text-industrial-grey/70">
            We provide high-capacity, heavy-equipment-driven infrastructure services tailored for mining, commercial, and industrial sectors.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-sm shadow-sm border border-black/5 hover:shadow-xl hover:-translate-y-1 transition-all group"
            >
              <div className="w-14 h-14 bg-industrial-charcoal group-hover:bg-industrial-orange flex items-center justify-center rounded-sm mb-8 transition-colors">
                <service.icon className="text-white w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-6 text-industrial-charcoal">{service.title}</h3>
              <ul className="space-y-3">
                {service.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-industrial-grey/70">
                    <ChevronRight className="w-4 h-4 text-industrial-orange flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const IntegratedSolutions = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <img 
              src={infraImg} 
              alt="Mining infrastructure and haul roads" 
              className="rounded-sm shadow-2xl"
            />
          </div>
          <div className="order-1 lg:order-2">
            <div className="inline-block bg-industrial-orange/10 text-industrial-orange px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest mb-6">
              Complete Solutions
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-8 text-industrial-charcoal">
              Integrated Earthworks to Infrastructure Solutions
            </h2>
            <p className="text-lg text-industrial-grey/80 mb-8 leading-relaxed">
              Our comprehensive infrastructure development services complement our earthworks expertise, providing complete solutions from initial site preparation through final infrastructure completion. This integrated approach ensures seamless execution, reduced delays, and superior project outcomes.
            </p>
            <a 
              href="#contact" 
              className="inline-flex items-center gap-2 text-industrial-orange font-bold uppercase tracking-widest hover:gap-4 transition-all"
            >
              Partner with Mincom Civils <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProjectsTeaser = () => {
  const projects = [
    { title: 'Mining Site Preparation', category: 'Mining', img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80" },
    { title: 'Industrial Haul Roads', category: 'Infrastructure', img: projectGrading },
    { title: 'Commercial Site Grading', category: 'Commercial', img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80" }
  ];

  return (
    <section id="projects" className="py-24 bg-industrial-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="inline-block bg-industrial-orange/10 text-industrial-orange px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest mb-6">
              Portfolio
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-industrial-charcoal">
              Our Projects Across the SADC Region
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <div key={i} className="group relative overflow-hidden rounded-sm aspect-[4/5]">
              <img 
                src={project.img} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-industrial-charcoal via-transparent to-transparent opacity-80"></div>
              <div className="absolute bottom-0 left-0 p-8">
                <p className="text-industrial-orange text-xs font-bold uppercase tracking-widest mb-2">{project.category}</p>
                <h3 className="text-white text-xl font-bold mb-4">{project.title}</h3>
                <ul className="text-white/60 text-xs space-y-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <li>• Large-scale excavation</li>
                  <li>• Haul & Access roads</li>
                  <li>• Drainage systems</li>
                  <li>• Infrastructure foundations</li>
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const features = [
    {
      title: 'State-of-the-Art Fleet',
      desc: "Mincom Civils' specialized equipment fleet includes advanced excavators, bulldozers, graders, loaders, and dump trucks — all maintained to the highest operational standards and operated by highly skilled professionals.",
      icon: Truck
    },
    {
      title: 'Safety First',
      desc: 'Adherence to international safety standards and strict on-site protocols by highly skilled professionals.',
      icon: ShieldCheck
    },
    {
      title: 'Environmental Focus',
      desc: 'Complete environmental compliance and sustainable land management practices on every project.',
      icon: CheckCircle2
    },
    {
      title: 'SADC Coverage',
      desc: 'Proven track record of successful project delivery across the entire SADC region for mining and industrial clients.',
      icon: Globe
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-industrial-charcoal text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-industrial-orange)_0%,_transparent_70%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block bg-industrial-orange/20 text-industrial-orange px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest mb-6">
              Why Mincom Civils
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
              The Trusted Partner for <span className="text-industrial-orange">High-Capacity</span> Projects
            </h2>
            <p className="text-lg text-white/70 mb-12 leading-relaxed">
              We combine specialized engineering expertise with a massive heavy equipment fleet to handle the most demanding infrastructure challenges.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((feature, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-white/5 rounded-sm flex items-center justify-center border border-white/10">
                    <feature.icon className="text-industrial-orange w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">{feature.title}</h4>
                    <p className="text-sm text-white/50">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src="https://plus.unsplash.com/premium_photo-1682142169420-d0ef7507ef01?auto=format&fit=crop&q=80&w=800" alt="Mining Site Preparation" className="rounded-sm w-full h-64 object-cover shadow-2xl" />
                <img src="https://plus.unsplash.com/premium_photo-1682144338642-76e1cb277c90?auto=format&fit=crop&q=80&w=800" alt="African Coal Mine Operations" className="rounded-sm w-full h-48 object-cover shadow-2xl" />
              </div>
              <div className="space-y-4 pt-8">
                <img src="https://plus.unsplash.com/premium_photo-1675874925904-3efb0eba9bed?auto=format&fit=crop&q=80&w=800" alt="Precision Grading Motor Grader" className="rounded-sm w-full h-48 object-cover shadow-2xl" />
                <img src="https://plus.unsplash.com/premium_photo-1764687915643-29a1a1d00d2a?auto=format&fit=crop&q=80&w=800" alt="Gold Mine Operations" className="rounded-sm w-full h-64 object-cover shadow-2xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <div className="inline-block bg-industrial-orange/10 text-industrial-orange px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest mb-6">
              Contact Us
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 text-industrial-charcoal">
              Ready to Start Your <span className="text-industrial-orange">Next Project?</span>
            </h2>
            <p className="text-lg text-industrial-grey/70 mb-12">
              Get in touch with our expert team for a detailed consultation and project estimation. We are available 24/7 to support your infrastructure needs.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-industrial-light rounded-sm flex items-center justify-center flex-shrink-0">
                  <Phone className="text-industrial-orange w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-industrial-grey/50 uppercase tracking-widest font-bold mb-1">Phone</p>
                  <a href="tel:+27128801197" className="text-xl font-bold text-industrial-charcoal hover:text-industrial-orange transition-colors">+27 (12) 880-1197</a>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-industrial-light rounded-sm flex items-center justify-center flex-shrink-0">
                  <Mail className="text-industrial-orange w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-industrial-grey/50 uppercase tracking-widest font-bold mb-1">Email</p>
                  <a href="mailto:hello@mincomcivils.com" className="text-xl font-bold text-industrial-charcoal hover:text-industrial-orange transition-colors">hello@mincomcivils.com</a>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-industrial-light rounded-sm flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-industrial-orange w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-industrial-grey/50 uppercase tracking-widest font-bold mb-1">Address</p>
                  <p className="text-xl font-bold text-industrial-charcoal">Canopus Drive, Midstream Ridge,<br/>Johannesburg, 1692</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-industrial-light p-8 md:p-12 rounded-sm border border-black/5">
            {formState === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-12"
              >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Inquiry Received!</h3>
                <p className="text-industrial-grey/70 mb-8">Thank you for reaching out. Our team will contact you shortly to discuss your project needs.</p>
                <button 
                  onClick={() => setFormState('idle')}
                  className="text-industrial-orange font-bold uppercase tracking-widest hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-industrial-grey/60">Your Name</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-white border border-black/10 px-4 py-3 rounded-sm focus:outline-none focus:border-industrial-orange transition-colors"
                      placeholder="John Muriwo"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-industrial-grey/60">Your Email</label>
                    <input 
                      required
                      type="email" 
                      className="w-full bg-white border border-black/10 px-4 py-3 rounded-sm focus:outline-none focus:border-industrial-orange transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-industrial-grey/60">Your Phone</label>
                  <input 
                    required
                    type="tel" 
                    className="w-full bg-white border border-black/10 px-4 py-3 rounded-sm focus:outline-none focus:border-industrial-orange transition-colors"
                    placeholder="+27 (12) 000-0000"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-industrial-grey/60">Describe Your Project Needs</label>
                  <textarea 
                    required
                    rows={4}
                    className="w-full bg-white border border-black/10 px-4 py-3 rounded-sm focus:outline-none focus:border-industrial-orange transition-colors resize-none"
                    placeholder="Tell us about your project requirements..."
                  ></textarea>
                </div>
                <button 
                  disabled={formState === 'submitting'}
                  type="submit"
                  className="w-full bg-industrial-charcoal hover:bg-industrial-orange text-white py-4 rounded-sm font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                >
                  {formState === 'submitting' ? 'Sending...' : 'Submit Inquiry'}
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  return (
    <section className="py-24 bg-industrial-orange text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">
          Contact Us Today
        </h2>
        <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-4xl mx-auto leading-relaxed">
          Experience unmatched expertise in specialized bulk earthworks, precision earth moving, and sophisticated infrastructure development across the SADC Region. Partner with Mincom Civils for your next project. Our specialized equipment fleet and experienced personnel are ready to deliver exceptional results that exceed expectations.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a 
            href="#contact" 
            className="bg-industrial-charcoal hover:bg-industrial-charcoal/90 text-white px-10 py-5 rounded-sm font-bold uppercase tracking-wider transition-all"
          >
            Schedule Consultation
          </a>
          <a 
            href="#contact" 
            className="bg-white text-industrial-charcoal hover:bg-white/90 px-10 py-5 rounded-sm font-bold uppercase tracking-wider transition-all"
          >
            Contact Our Team
          </a>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-industrial-charcoal text-white pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <a href="#home" className="flex items-center mb-8">
              <div className="bg-white p-1.5 rounded-sm flex items-center justify-center shadow-sm">
                <img src={logo} alt="Mincom Civils Logo" className="h-7 w-auto" />
              </div>
            </a>
            <p className="text-white/50 text-sm leading-relaxed mb-8">
              SADC’s Premier Bulk Earthworks & Infrastructure Development Specialists. Delivering excellence across mining, commercial, and industrial sectors.
            </p>
            <div className="flex gap-4">
              {/* Social icons could go here */}
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-8 text-industrial-orange">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Services', 'Projects', 'Why Us', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-white/60 hover:text-white transition-colors text-sm">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-8 text-industrial-orange">Our Services</h4>
            <ul className="space-y-4">
              {['Bulk Earthworks', 'Precision Grading', 'Infrastructure Development', 'Mining Support', 'Project Management'].map((item) => (
                <li key={item}>
                  <a href="#services" className="text-white/60 hover:text-white transition-colors text-sm">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-8 text-industrial-orange">Contact Info</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-industrial-orange" />
                +27 (12) 880-1197
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-industrial-orange" />
                hello@mincomcivils.com
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-industrial-orange mt-1" />
                Canopus Drive, Midstream Ridge,<br/>Johannesburg, 1692
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:row justify-between items-center gap-6">
          <p className="text-white/30 text-xs">
            © 2026 Mincom Civils, All Rights Reserved
          </p>
          <div className="flex gap-8 text-white/30 text-xs">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-industrial-orange selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <AuthorityBanner />
        <About />
        <QualityCompliance />
        <Services />
        <IntegratedSolutions />
        <ProjectsTeaser />
        <WhyChooseUs />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
