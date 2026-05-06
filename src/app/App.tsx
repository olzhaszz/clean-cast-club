import { useState } from 'react';
import { Menu, X, DollarSign, ShoppingBag, Search, CheckCircle2, AlertTriangle, Users, FileText, Instagram, Send } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    cityCountry: '',
    instagram: '',
    role: '',
    frequency: '',
    actions: [] as string[],
    seenGhostGear: '',
    whyJoin: '',
    consent: false,
  });

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const handleCheckboxChange = (action: string) => {
    setFormData(prev => ({
      ...prev,
      actions: prev.actions.includes(action)
        ? prev.actions.filter(a => a !== action)
        : [...prev.actions, action]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#003B4F]/95 backdrop-blur-sm border-b border-[#64DDE6]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="text-2xl sm:text-3xl text-white tracking-wider" style={{ fontFamily: "'Playfair Display', serif" }}>
                GHOST GEAR
              </h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('problem')} className="text-white hover:text-[#64DDE6] transition-colors">
                Problem
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-white hover:text-[#64DDE6] transition-colors">
                How It Works
              </button>
              <button onClick={() => scrollToSection('join')} className="text-white hover:text-[#64DDE6] transition-colors">
                Join
              </button>
              <button onClick={() => scrollToSection('resources')} className="text-white hover:text-[#64DDE6] transition-colors">
                Resources
              </button>
              <button
                onClick={() => scrollToSection('join')}
                className="px-6 py-2.5 bg-[#64DDE6] text-[#003B4F] rounded-full hover:bg-[#B8F3F0] transition-colors"
              >
                Join Club
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white p-2"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden py-4 border-t border-[#64DDE6]/20"
            >
              <div className="flex flex-col gap-4">
                <button onClick={() => scrollToSection('problem')} className="text-white hover:text-[#64DDE6] text-left">
                  Problem
                </button>
                <button onClick={() => scrollToSection('how-it-works')} className="text-white hover:text-[#64DDE6] text-left">
                  How It Works
                </button>
                <button onClick={() => scrollToSection('join')} className="text-white hover:text-[#64DDE6] text-left">
                  Join
                </button>
                <button onClick={() => scrollToSection('resources')} className="text-white hover:text-[#64DDE6] text-left">
                  Resources
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1543083356-ee85ba172c9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kcyUyMHB1bGxpbmclMjBmaXNoaW5nJTIwbmV0JTIwZnJvbSUyMG9jZWFuJTIwd2F0ZXJ8ZW58MXx8fHwxNzc4MTA5MjQ1fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Hands pulling fishing net from ocean"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#003B4F]/80 via-[#005F73]/70 to-[#0A9396]/60" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl text-white mb-6">
              Join the Clean Cast Club
            </h1>
            <p className="text-2xl sm:text-3xl text-[#B8F3F0] mb-4">
              Help stop ghost gear before it keeps trapping marine life.
            </p>
            <p className="text-xl text-white/90 mb-12 max-w-3xl mx-auto">
              Check your gear. Report lost nets. Clean up what you can.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => scrollToSection('join')}
                className="px-8 py-4 bg-[#64DDE6] text-[#003B4F] rounded-full hover:bg-[#B8F3F0] transition-all transform hover:scale-105"
              >
                Join the #CleanCastClub
              </button>
              <button
                onClick={() => scrollToSection('problem')}
                className="px-8 py-4 border-2 border-white text-white rounded-full hover:bg-white/10 transition-all"
              >
                Learn about ghost gear
              </button>
            </div>
            <div className="mt-8 inline-block px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-[#64DDE6]/30">
              <p className="text-[#B8F3F0] text-sm">Fish clean. Leave no ghosts.</p>
            </div>
          </motion.div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <svg viewBox="0 0 1440 120" className="w-full h-auto">
            <path
              fill="#B8F3F0"
              d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            />
          </svg>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="py-20 bg-[#B8F3F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1768851719323-61ab229fb60e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxhYmFuZG9uZWQlMjBmaXNoaW5nJTIwbmV0JTIwdW5kZXJ3YXRlciUyMGNvcmFsJTIwcmVlZnxlbnwxfHx8fDE3NzgxMDkyNDV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Underwater coral reef"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl sm:text-5xl text-[#003B4F] mb-6">
                What is ghost gear?
              </h2>
              <p className="text-lg text-[#005F73] mb-8 leading-relaxed">
                Ghost gear is lost or abandoned fishing equipment, especially nets, lines, and traps, that continues to drift, trap marine life, and damage ocean ecosystems.
              </p>

              {/* Stats Cards */}
              <div className="grid gap-4">
                <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-[#64DDE6]/30">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-[#64DDE6] rounded-full">
                      <AlertTriangle className="text-[#003B4F]" size={24} />
                    </div>
                    <div>
                      <h3 className="text-2xl text-[#003B4F] mb-1">640,000 tons</h3>
                      <p className="text-[#005F73]">of fishing gear enter the ocean each year</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-[#64DDE6]/30">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-[#64DDE6] rounded-full">
                      <Users className="text-[#003B4F]" size={24} />
                    </div>
                    <div>
                      <h3 className="text-2xl text-[#003B4F] mb-1">800+ species</h3>
                      <p className="text-[#005F73]">affected worldwide</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-[#64DDE6]/30">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-[#64DDE6] rounded-full">
                      <FileText className="text-[#003B4F]" size={24} />
                    </div>
                    <div>
                      <h3 className="text-2xl text-[#003B4F] mb-1">600+ years</h3>
                      <p className="text-[#005F73]">nets can persist in the ocean</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Wave Divider */}
      <div className="relative">
        <svg viewBox="0 0 1440 120" className="w-full h-auto">
          <path
            fill="#B8F3F0"
            d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          />
        </svg>
      </div>

      {/* Why It Happens Section */}
      <section className="py-20 bg-[#005F73]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl text-white mb-4">
              Why does it keep happening?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-[#64DDE6]/20"
            >
              <div className="p-4 bg-[#64DDE6] rounded-full w-16 h-16 flex items-center justify-center mb-6">
                <DollarSign className="text-[#003B4F]" size={32} />
              </div>
              <h3 className="text-2xl text-white mb-4">Cheap to replace</h3>
              <p className="text-[#B8F3F0] leading-relaxed">
                Retrieving damaged nets costs time, fuel, and money.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-[#64DDE6]/20"
            >
              <div className="p-4 bg-[#64DDE6] rounded-full w-16 h-16 flex items-center justify-center mb-6">
                <ShoppingBag className="text-[#003B4F]" size={32} />
              </div>
              <h3 className="text-2xl text-white mb-4">Low-cost seafood demand</h3>
              <p className="text-[#B8F3F0] leading-relaxed">
                Pressure for cheap seafood encourages risky fishing practices.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-[#64DDE6]/20"
            >
              <div className="p-4 bg-[#64DDE6] rounded-full w-16 h-16 flex items-center justify-center mb-6">
                <Search className="text-[#003B4F]" size={32} />
              </div>
              <h3 className="text-2xl text-white mb-4">No traceability</h3>
              <p className="text-[#B8F3F0] leading-relaxed">
                Lost nets are rarely linked back to a vessel, company, or brand.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Wave Divider */}
      <div className="relative">
        <svg viewBox="0 0 1440 120" className="w-full h-auto">
          <path
            fill="#005F73"
            d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          />
        </svg>
      </div>

      {/* Clean Cast Club Section */}
      <section id="how-it-works" className="relative py-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1565803974275-dccd2f933cbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMGNsZWFudXAlMjB2b2x1bnRlZXJzJTIwY29sbGVjdGluZyUyMG9jZWFuJTIwZGVicmlzfGVufDF8fHx8MTc3ODEwOTI0Nnww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Beach cleanup volunteers"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A9396]/90 via-[#0A9396]/80 to-[#0A9396]/90" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl text-white mb-6">
              What is the Clean Cast Club?
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              A community of fishers, students, divers, and ocean lovers who take simple actions to prevent ghost gear.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-2xl"
            >
              <div className="p-4 bg-[#64DDE6] rounded-full w-16 h-16 flex items-center justify-center mb-6">
                <CheckCircle2 className="text-[#003B4F]" size={32} />
              </div>
              <h3 className="text-2xl text-[#003B4F] mb-4">Check your gear</h3>
              <p className="text-[#005F73] leading-relaxed">
                Before and after fishing, inspect nets, lines, hooks, and traps.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-2xl"
            >
              <div className="p-4 bg-[#64DDE6] rounded-full w-16 h-16 flex items-center justify-center mb-6">
                <Send className="text-[#003B4F]" size={32} />
              </div>
              <h3 className="text-2xl text-[#003B4F] mb-4">Report lost nets</h3>
              <p className="text-[#005F73] leading-relaxed">
                Use local reporting systems, marina contacts, or cleanup organizations when gear is found.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-2xl"
            >
              <div className="p-4 bg-[#64DDE6] rounded-full w-16 h-16 flex items-center justify-center mb-6">
                <Users className="text-[#003B4F]" size={32} />
              </div>
              <h3 className="text-2xl text-[#003B4F] mb-4">Clean up safely</h3>
              <p className="text-[#005F73] leading-relaxed">
                Remove small abandoned gear only when it is safe, legal, and possible.
              </p>
            </motion.div>
          </div>

          <div className="bg-[#EAD8B7]/20 backdrop-blur-sm border border-[#EAD8B7]/40 rounded-2xl p-6 max-w-4xl mx-auto">
            <p className="text-sm text-white text-center">
              <strong>Important:</strong> Never put yourself at risk. Report large or dangerous gear instead of removing it alone.
            </p>
          </div>
        </div>
      </section>

      {/* Registration Section */}
      <section id="join" className="relative py-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1769671926606-fef1e790185d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxtJTIwb2NlYW4lMjB3YXRlciUyMGdyYWRpZW50JTIwYmx1ZXxlbnwxfHx8fDE3NzgxMDkyNDd8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Ocean gradient"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#003B4F]/95 via-[#005F73]/90 to-[#0A9396]/85" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl sm:text-5xl text-white mb-4">
              Join the #CleanCastClub
            </h2>
            <p className="text-xl text-[#B8F3F0]">
              Answer a few quick questions and get your Clean Cast Club action pledge.
            </p>
          </motion.div>

          {formSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl p-12 text-center shadow-2xl"
            >
              <div className="p-6 bg-[#64DDE6] rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="text-[#003B4F]" size={48} />
              </div>
              <h3 className="text-3xl text-[#003B4F] mb-4">Welcome to the Clean Cast Club</h3>
              <p className="text-xl text-[#005F73]">Your ocean action starts now.</p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 sm:p-12 shadow-2xl"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Full Name */}
                <div>
                  <label className="block text-[#003B4F] mb-2">Full name *</label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-[#0A9396]/30 rounded-xl focus:border-[#64DDE6] focus:outline-none transition-colors"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[#003B4F] mb-2">Email address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-[#0A9396]/30 rounded-xl focus:border-[#64DDE6] focus:outline-none transition-colors"
                  />
                </div>

                {/* City/Country */}
                <div>
                  <label className="block text-[#003B4F] mb-2">City / Country *</label>
                  <input
                    type="text"
                    required
                    value={formData.cityCountry}
                    onChange={(e) => setFormData({ ...formData, cityCountry: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-[#0A9396]/30 rounded-xl focus:border-[#64DDE6] focus:outline-none transition-colors"
                  />
                </div>

                {/* Instagram Handle */}
                <div>
                  <label className="block text-[#003B4F] mb-2">Instagram handle (optional)</label>
                  <input
                    type="text"
                    value={formData.instagram}
                    onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
                    placeholder="@username"
                    className="w-full px-4 py-3 bg-white border-2 border-[#0A9396]/30 rounded-xl focus:border-[#64DDE6] focus:outline-none transition-colors"
                  />
                </div>

                {/* Role */}
                <div>
                  <label className="block text-[#003B4F] mb-2">I am a... *</label>
                  <select
                    required
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-[#0A9396]/30 rounded-xl focus:border-[#64DDE6] focus:outline-none transition-colors"
                  >
                    <option value="">Select one</option>
                    <option value="fisher">Fisher</option>
                    <option value="student">Student</option>
                    <option value="diver">Diver</option>
                    <option value="beach-visitor">Beach visitor</option>
                    <option value="ocean-supporter">Ocean supporter</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Frequency */}
                <div>
                  <label className="block text-[#003B4F] mb-2">How often are you near the ocean, river, lake, or fishing area? *</label>
                  <select
                    required
                    value={formData.frequency}
                    onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-[#0A9396]/30 rounded-xl focus:border-[#64DDE6] focus:outline-none transition-colors"
                  >
                    <option value="">Select one</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                    <option value="few-times-year">A few times a year</option>
                    <option value="rarely">Rarely</option>
                  </select>
                </div>

                {/* Actions */}
                <div>
                  <label className="block text-[#003B4F] mb-3">Which action can you commit to? (select all that apply) *</label>
                  <div className="space-y-3">
                    {[
                      'Check my gear before and after fishing',
                      'Report lost or abandoned fishing gear',
                      'Join or organize a cleanup',
                      'Share awareness posts online',
                      'Choose more responsible seafood'
                    ].map((action) => (
                      <label key={action} className="flex items-start gap-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={formData.actions.includes(action)}
                          onChange={() => handleCheckboxChange(action)}
                          className="mt-1 w-5 h-5 rounded border-2 border-[#0A9396]/30 text-[#64DDE6] focus:ring-[#64DDE6]"
                        />
                        <span className="text-[#005F73] group-hover:text-[#003B4F] transition-colors">{action}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Seen Ghost Gear */}
                <div>
                  <label className="block text-[#003B4F] mb-2">Have you seen abandoned fishing gear before? *</label>
                  <select
                    required
                    value={formData.seenGhostGear}
                    onChange={(e) => setFormData({ ...formData, seenGhostGear: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-[#0A9396]/30 rounded-xl focus:border-[#64DDE6] focus:outline-none transition-colors"
                  >
                    <option value="">Select one</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                    <option value="not-sure">Not sure</option>
                  </select>
                </div>

                {/* Photo Upload */}
                <div>
                  <label className="block text-[#003B4F] mb-2">Upload photo of found ghost gear (optional)</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="w-full px-4 py-3 bg-white border-2 border-[#0A9396]/30 rounded-xl focus:border-[#64DDE6] focus:outline-none transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-[#64DDE6] file:text-[#003B4F] hover:file:bg-[#B8F3F0]"
                  />
                </div>

                {/* Why Join */}
                <div>
                  <label className="block text-[#003B4F] mb-2">Why do you want to join? (optional)</label>
                  <textarea
                    value={formData.whyJoin}
                    onChange={(e) => setFormData({ ...formData, whyJoin: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 bg-white border-2 border-[#0A9396]/30 rounded-xl focus:border-[#64DDE6] focus:outline-none transition-colors resize-none"
                  />
                </div>

                {/* Consent */}
                <div>
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      required
                      checked={formData.consent}
                      onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                      className="mt-1 w-5 h-5 rounded border-2 border-[#0A9396]/30 text-[#64DDE6] focus:ring-[#64DDE6]"
                    />
                    <span className="text-[#005F73] group-hover:text-[#003B4F] transition-colors">
                      I agree to receive campaign updates from Ghost Gear. *
                    </span>
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-[#64DDE6] text-[#003B4F] rounded-full hover:bg-[#B8F3F0] transition-all transform hover:scale-105"
                >
                  Submit My Pledge
                </button>
              </form>
            </motion.div>
          )}
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20 bg-[#B8F3F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl text-[#003B4F] mb-4">
              Make it visible. Make it viral.
            </h2>
            <p className="text-xl text-[#005F73] max-w-3xl mx-auto">
              Post your cleanup, gear check, or ocean pledge with #CleanCastClub and tag three friends to continue the chain.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                image: "https://images.unsplash.com/photo-1543933756-f1e68f5a3a80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxhYmFuZG9uZWQlMjBmaXNoaW5nJTIwbmV0JTIwdW5kZXJ3YXRlciUyMGNvcmFsJTIwcmVlZnxlbnwxfHx8fDE3NzgxMDkyNDV8MA&ixlib=rb-4.1.0&q=80&w=1080",
                caption: "Before fishing: check your gear."
              },
              {
                image: "https://images.unsplash.com/photo-1618477460923-47da30de9ca4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxiZWFjaCUyMGNsZWFudXAlMjB2b2x1bnRlZXJzJTIwY29sbGVjdGluZyUyMG9jZWFuJTIwZGVicmlzfGVufDF8fHx8MTc3ODEwOTI0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
                caption: "Found gear? Report it."
              },
              {
                image: "https://images.unsplash.com/photo-1537198000630-8420420cd522?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxjYWxtJTIwb2NlYW4lMjB3YXRlciUyMGdyYWRpZW50JTIwYmx1ZXxlbnwxfHx8fDE3NzgxMDkyNDd8MA&ixlib=rb-4.1.0&q=80&w=1080",
                caption: "Clean cast. Clean ocean."
              }
            ].map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-xl"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.caption}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Instagram className="text-[#0A9396]" size={20} />
                    <span className="text-[#003B4F]">@cleancastclub</span>
                  </div>
                  <p className="text-[#005F73]">{post.caption}</p>
                  <p className="text-[#64DDE6] mt-2">#CleanCastClub #StopTheGhost</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <button className="px-8 py-4 bg-[#64DDE6] text-[#003B4F] rounded-full hover:bg-[#0A9396] hover:text-white transition-all transform hover:scale-105">
              Share your pledge
            </button>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section id="resources" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl text-[#003B4F] mb-4">
              Learn more and take action
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "What is ghost gear?", icon: FileText },
              { title: "How to report lost gear", icon: Send },
              { title: "Safe cleanup checklist", icon: CheckCircle2 },
              { title: "Responsible seafood guide", icon: ShoppingBag }
            ].map((resource, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-[#0A9396] to-[#005F73] rounded-2xl p-8 text-center hover:shadow-2xl transition-all transform hover:scale-105 cursor-pointer group"
              >
                <div className="p-4 bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#64DDE6] transition-colors">
                  <resource.icon className="text-[#003B4F]" size={32} />
                </div>
                <h3 className="text-xl text-white">{resource.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#003B4F] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Logo & Tagline */}
            <div>
              <h2 className="text-3xl text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                GHOST GEAR
              </h2>
              <p className="text-[#B8F3F0]">Protect our oceans. Stop the ghost.</p>
            </div>

            {/* Links */}
            <div>
              <h3 className="text-xl text-white mb-4">Connect</h3>
              <div className="flex gap-6">
                <a href="#" className="text-[#64DDE6] hover:text-[#B8F3F0] transition-colors">
                  <Instagram size={24} />
                </a>
                <a href="#" className="text-[#64DDE6] hover:text-[#B8F3F0] transition-colors">
                  <Send size={24} />
                </a>
              </div>
              <div className="mt-6 space-y-2">
                <a href="#" className="block text-[#B8F3F0] hover:text-white transition-colors">Contact</a>
                <a href="#" className="block text-[#B8F3F0] hover:text-white transition-colors">Sources</a>
              </div>
            </div>

            {/* Hashtags */}
            <div>
              <h3 className="text-xl text-white mb-4">Join the movement</h3>
              <div className="space-y-2">
                <p className="text-[#64DDE6]">#GhostGear</p>
                <p className="text-[#64DDE6]">#StopTheGhost</p>
                <p className="text-[#64DDE6]">#CleanCastClub</p>
              </div>
            </div>
          </div>

          <div className="border-t border-[#64DDE6]/20 pt-8 text-center">
            <p className="text-[#B8F3F0] text-sm">© 2026 Ghost Gear. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
