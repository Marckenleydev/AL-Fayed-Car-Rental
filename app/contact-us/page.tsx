'use client';

import { useState } from 'react';
import { Navbar } from '../sections/Navbar';
import { contactMethods, faqs, locations } from '../data';
import { motion } from 'framer-motion';
import Footer from '../components/Footer';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    location: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    alert('Thank you for contacting us! We will be in touch shortly.');
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      service: '',
      location: '',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  


  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
    <Navbar/>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        </div>
        
        {/* ✅ Use motion.div with whileInView */}
        <motion.div 
          className="max-w-7xl mx-auto relative z-10"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <motion.div 
            className="mb-3 text-sm tracking-[0.3em] text-white/40 uppercase"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Get in Touch
          </motion.div>
          
          <motion.h1 
            className="text-6xl md:text-7xl lg:text-8xl font-extralight mb-6 tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            Let&apos;s Start
            <br />
            <span className="font-semibold italic">Your Journey</span>
          </motion.h1>
          
          <motion.p 
            className="text-xl text-white/60 max-w-2xl font-light"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Our dedicated team is ready to assist you with reservations, inquiries, or any questions about our luxury services.
          </motion.p>
        </motion.div>
      </section>

      {/* Contact Methods Grid */}
      <section className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <div 
                key={index}
                className="p-8 bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-500 group"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                <div className="text-3xl mb-4 text-white/30 group-hover:text-white/50 transition-colors">
                  {method.icon}
                </div>
                <h3 className="text-lg font-medium mb-2">{method.title}</h3>
                <div className="text-white/90 mb-3 font-light">{method.detail}</div>
                <p className="text-white/50 text-sm leading-relaxed">
                  {method.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="px-6 py-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <div className="mb-8">
              <div className="mb-3 text-sm tracking-[0.3em] text-white/40 uppercase">
                Send us a Message
              </div>
              <h2 className="text-4xl md:text-5xl font-light mb-4">
                Request a <span className="font-semibold italic">Consultation</span>
              </h2>
              <p className="text-white/60">
                Fill out the form below and our team will respond within 24 hours.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-white/60 mb-2">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm text-white/60 mb-2">Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-white/60 mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm text-white/60 mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-white/60 mb-2">Service Interest</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white focus:outline-none focus:border-white/30 transition-colors appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-black">Select a service</option>
                    <option value="daily-rental" className="bg-black">Daily Rental</option>
                    <option value="chauffeur" className="bg-black">Chauffeur Service</option>
                    <option value="long-term" className="bg-black">Long-term Rental</option>
                    <option value="corporate" className="bg-black">Corporate Solutions</option>
                    <option value="other" className="bg-black">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-white/60 mb-2">Preferred Location</label>
                  <select
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white focus:outline-none focus:border-white/30 transition-colors appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-black">Select a location</option>
                    <option value="monaco" className="bg-black">Monaco</option>
                    <option value="dubai" className="bg-black">Dubai</option>
                    <option value="los-angeles" className="bg-black">Los Angeles</option>
                    <option value="london" className="bg-black">London</option>
                    <option value="other" className="bg-black">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm text-white/60 mb-2">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors resize-none"
                  placeholder="Tell us about your requirements..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4 bg-white text-black font-medium hover:bg-white/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>

              <p className="text-white/40 text-sm">
                * Required fields. We respect your privacy and will never share your information.
              </p>
            </form>
          </div>

          {/* Location & Info */}
          <div>
            <div className="mb-8">
              <div className="mb-3 text-sm tracking-[0.3em] text-white/40 uppercase">
                Our Locations
              </div>
              <h2 className="text-4xl md:text-5xl font-light mb-4">
                Visit Us <span className="font-semibold italic">Worldwide</span>
              </h2>
              <p className="text-white/60">
                Experience our premium service at any of our global locations.
              </p>
            </div>

            <div className="space-y-6">
              {locations.map((location, index) => (
                <div 
                  key={index}
                  className="p-6 bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-500"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 0.1 + 0.3}s both`
                  }}
                >
                  <h3 className="text-2xl font-light mb-4">{location.city}</h3>
                  <div className="space-y-2 text-white/70 text-sm">
                    <p>{location.address}</p>
                    <p>{location.postal}</p>
                    <p className="pt-2 border-t border-white/10">
                      <span className="text-white/50">Phone:</span> {location.phone}
                    </p>
                    <p>
                      <span className="text-white/50">Email:</span> {location.email}
                    </p>
                    <p className="pt-2 border-t border-white/10">
                      <span className="text-white/50">Hours:</span> {location.hours}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="px-6 py-16 bg-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="aspect-[21/9] bg-white/5 border border-white/10 relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-4 text-white/20">◈</div>
                <p className="text-white/40">Interactive Map</p>
                <p className="text-white/30 text-sm mt-2">Global Presence</p>
              </div>
            </div>
            {/* In production, integrate Google Maps or similar */}
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1920&q=80" 
              alt="World Map"
              className="w-full h-full object-cover opacity-20"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="mb-3 text-sm tracking-[0.3em] text-white/40 uppercase">
              FAQ
            </div>
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              Frequently Asked <span className="font-semibold italic">Questions</span>
            </h2>
            <p className="text-white/60">
              Quick answers to common questions about our services
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="border-b border-white/10 pb-6"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                <h3 className="text-xl font-light mb-3">{faq.question}</h3>
                <p className="text-white/60 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-white/5 border border-white/10 text-center">
            <p className="text-white/70 mb-4">Still have questions?</p>
            <p className="text-white/50 text-sm">
              Our customer service team is available 24/7 to assist you.
              <br />
              Call us at <span className="text-white">+1 800 PRESTIGE</span> or email{' '}
              <span className="text-white">support@prestigedrive.com</span>
            </p>
          </div>
        </div>
      </section>

      {/* Emergency Contact Banner */}
      <section className="px-6 py-16 bg-gradient-to-r from-zinc-900 to-black border-y border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-3xl font-light mb-2">
                24/7 Emergency <span className="font-semibold italic">Support</span>
              </h3>
              <p className="text-white/60">
                Roadside assistance and emergency support available anytime, anywhere
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="tel:+18007637843"
                className="px-8 py-4 bg-red-600 text-white font-medium hover:bg-red-700 transition-colors text-center whitespace-nowrap"
              >
                Emergency: +1 800 PRESTIGE
              </a>
              <a 
                href="mailto:emergency@prestigedrive.com"
                className="px-8 py-4 border-2 border-white/20 text-white font-medium hover:bg-white/10 transition-colors text-center"
              >
                Email Support
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        select {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23ffffff' fill-opacity='0.6' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 1rem center;
          padding-right: 2.5rem;
        }
      `}</style>
    </div>
  );
}