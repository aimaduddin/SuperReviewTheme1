'use client';

import { motion } from 'motion/react';
import { Video, Megaphone, Users, Target, Globe, Zap, Star, MessageCircle, Heart, ArrowUpRight, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const CINEMATIC_EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: CINEMATIC_EASE } } // cinematic ease out
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-sans relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-white rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-gray-500 rounded-full blur-[150px]"></div>
      </div>
      {/* HEADER */}
      <header className="fixed top-0 inset-x-0 z-50 px-6 md:px-12 py-6 border-b border-white/5 bg-black/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-xl font-black tracking-tighter uppercase whitespace-nowrap">Super Review <span className="text-gray-500">Media</span></div>
          <nav className="hidden md:flex gap-8 text-[10px] font-medium tracking-[0.2em] uppercase text-gray-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a>
            <a href="#team" className="hover:text-white transition-colors">Team</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </nav>
          <a href="#contact" className="hidden md:inline-flex items-center justify-center border border-white/30 px-6 py-2.5 text-[10px] font-bold uppercase tracking-widest hover:border-white transition-colors">
            Book Call
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Image with blur & overlay for cinematic feel */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?q=80&w=2071&auto=format&fit=crop"
            alt="Cinematic Content Creation"
            fill
            className="object-cover object-center opacity-[0.35] scale-105"
            priority
            referrerPolicy="no-referrer"
          />
          {/* Gradients for blending */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/20 to-black pointer-events-none" />
        </div>

        <motion.div 
          className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-20"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.h1 
            variants={fadeUp}
            className="text-[12vw] sm:text-7xl lg:text-[110px] font-bold leading-[0.9] tracking-tighter mb-6 uppercase"
          >
            Super Review<br />
            <span className="text-gray-500">Media</span>
          </motion.h1>
          <motion.p 
            variants={fadeUp}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed font-light mb-8"
          >
            Borneo’s Leading Digital Media Hub. Menghasilkan kandungan kreatif berimpak tinggi bagi membantu perniagaan meningkatkan jenama dan jualan dalam landskap digital masa kini.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#contact" className="w-full sm:w-auto inline-flex items-center justify-center bg-white px-8 py-3 text-[10px] font-bold uppercase tracking-widest text-black hover:bg-gray-200 transition-colors">
              Book a Consultation
            </a>
            <a href="#portfolio" className="w-full sm:w-auto inline-flex items-center justify-center border border-white/30 px-8 py-3 text-[10px] font-bold uppercase tracking-widest text-white hover:border-white transition-colors">
              View Portfolio
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-32 px-6 relative z-10 bg-transparent border-t border-white/10 flex justify-center">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.p variants={fadeUp} className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-4">Pengenalan</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-6">Cerita Kami</motion.h2>
            <motion.p variants={fadeUp} className="text-gray-400 leading-relaxed font-light mb-6">
              Super Review Media beroperasi di bawah entiti berdaftar Super Review Enterprise, sebuah syarikat milik penuh Bumiputera yang diasaskan oleh anak tempatan Sarawak. Dengan pengalaman lebih daripada 3 tahun dalam industri pemasaran digital, kami telah mengendalikan pelbagai projek review, promosi dan liputan merentasi Sarawak, Semenanjung Malaysia, Indonesia, Brunei, dan Singapura.
            </motion.p>
            <motion.div variants={fadeUp} className="flex gap-12 mt-12 border-t border-white/10 pt-8">
              <div>
                <div className="text-3xl font-bold mb-1">11+</div>
                <div className="text-[9px] uppercase tracking-widest text-gray-500">Pakar Kreatif</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-1">3+</div>
                <div className="text-[9px] uppercase tracking-widest text-gray-500">Tahun Pengalaman</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-1">4</div>
                <div className="text-[9px] uppercase tracking-widest text-gray-500">Negara Liputan</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="flex flex-col justify-center"
          >
             <div className="space-y-12">
               <motion.div variants={fadeUp}>
                  <h3 className="text-sm font-bold uppercase tracking-widest mb-3">Visi Kami</h3>
                  <p className="text-sm text-gray-500 font-light leading-relaxed">Menjadi rakan strategik pemasaran digital yang dipercayai di Asia Tenggara dalam membantu perniagaan meningkatkan jualan melalui kandungan yang efektif dan berimpak tinggi.</p>
               </motion.div>
               <motion.div variants={fadeUp}>
                  <h3 className="text-sm font-bold uppercase tracking-widest mb-3">Misi Kami</h3>
                  <ul className="text-sm text-gray-500 font-light leading-relaxed list-disc list-inside space-y-2">
                    <li>Meningkatkan jualan secara konsisten melalui strategi digital</li>
                    <li>Menghasilkan kandungan kreatif yang relevan dengan pasaran</li>
                    <li>Menyediakan penyelesaian pemasaran yang praktikal</li>
                    <li>Membina hubungan jangka panjang bersama klien</li>
                  </ul>
               </motion.div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-32 px-6 relative z-10 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-12"
          >
            <motion.p variants={fadeUp} className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-4">Our Core Services</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-6">Premium Capabilities</motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-0 max-w-4xl">
            {[
              { 
                icon: Video, 
                title: "Produksi Kandungan Video", 
                desc: "Video promosi produk, kandungan pendek (TikTok, Reels), dan korporat penjenamaan." 
              },
              { 
                icon: Users, 
                title: "Pemasaran Influencer", 
                desc: "Penyediaan influencer mengikut segmen pasaran, kempen kolaborasi dan review berimpak tinggi." 
              },
              { 
                icon: Target, 
                title: "Strategi Kandungan & Kempen Sales", 
                desc: "Perancangan bulanan, copywriting, storytelling dan kempen pemasaran memfokuskan conversion." 
              },
              { 
                icon: Megaphone, 
                title: "Pemasaran Digital & Penjenamaan", 
                desc: "Pengurusan media sosial, iklan berbayar (FB/IG Ads), SEO & Google Maps Optimization." 
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: i * 0.15, ease: CINEMATIC_EASE } }
                }}
                className="group relative bg-transparent py-6 transition-colors duration-500 overflow-hidden border-t border-white/10 flex justify-between items-center hover:border-white last:border-b"
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex flex-col">
                    <h3 className="text-sm font-light tracking-tight">{service.title}</h3>
                    <p className="text-xs text-gray-600 group-hover:text-gray-400 mt-2 max-w-md transition-colors">{service.desc}</p>
                  </div>
                  <div className="flex-shrink-0">
                    <ArrowRight className="text-gray-600 w-4 h-4 group-hover:text-white transition-colors" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-32 px-6 border-y border-white/10 bg-transparent flex justify-center">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-12"
          >
            <motion.p variants={fadeUp} className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-4">Kenapa Pilih Kami</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-6">Kelebihan Syarikat</motion.h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-8 max-w-4xl">
            {[
              { icon: Target, title: "Result-Driven", desc: "Pendekatan berasaskan hasil dan data" },
              { icon: Globe, title: "Capaian Nusantara", desc: "Rangkaian Borneo hingga ke Nusantara" },
              { icon: Zap, title: "Konsultasi Strategik", desc: "Nasihat digital & pemasaran profesional" },
              { icon: Star, title: "Pasukan Dinamik", desc: "Tenaga muda, kreatif & inovatif" }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col"
              >
                <span className="text-xs font-bold mb-1">{feature.title}</span>
                <span className="text-[10px] text-gray-500">{feature.desc}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO PREVIEW */}
      <section id="portfolio" className="py-32 px-6 flex justify-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.p variants={fadeUp} className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-4">Portfolio Preview</motion.p>
              <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-2">Featured Work</motion.h2>
              <motion.p variants={fadeUp} className="text-[9px] uppercase tracking-widest mt-2 text-gray-600 italic">Latest content performance</motion.p>
            </motion.div>
            <a href="#" className="hidden md:inline-flex items-center text-xs font-bold uppercase tracking-widest text-white hover:text-gray-400 transition-colors">
              View All Work <ArrowUpRight className="ml-2 h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {/* Instagram style grid */}
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <motion.div 
                key={item}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: (item % 3) * 0.1 }}
                className="group relative aspect-square bg-gray-900 border border-white/10 overflow-hidden cursor-pointer"
              >
                <Image
                  src={`https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=1000&auto=format&fit=crop&seed=${item * 13}`}
                  alt="Portfolio Piece"
                  fill
                  className="object-cover transition-transform duration-1000 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center p-6 text-center backdrop-blur-sm">
                  <div className="flex gap-6 mb-4 text-white">
                    <span className="flex items-center text-[10px] font-bold tracking-tighter uppercase">
                      <Heart className="w-4 h-4 mr-2 fill-white" /> 
                      {((item * 17) % 50) + 10}.{(item * 7) % 9}k Likes
                    </span>
                  </div>
                  <span className="inline-flex items-center text-[10px] uppercase font-bold tracking-widest border border-white/30 px-6 py-3 hover:border-white transition-colors bg-black/50">
                    View Case Study
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 md:hidden">
            <a href="#" className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest text-white hover:text-gray-400 transition-colors">
              View All Work <ArrowUpRight className="ml-2 h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section id="process" className="py-32 px-6 bg-transparent border-t border-white/10 overflow-hidden flex justify-center">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-12"
          >
            <motion.p variants={fadeUp} className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-4">Process Flow</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-6">Methodology</motion.h2>
          </motion.div>

          <div className="relative">
            {/* Horizontal Line connector (desktop) */}
            <div className="hidden lg:block absolute top-[4px] left-[10px] right-24 h-[1px] bg-white/20" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8">
              {[
                { step: "01", title: "Strategy", desc: "Data-led roadmap defining target audiences and platform selection." },
                { step: "02", title: "Content", desc: "Cinematic production and high-converting asset generation." },
                { step: "03", title: "Campaign", desc: "Strategic deployment and influencer network activation." },
                { step: "04", title: "Results", desc: "Performance tracking, iteration, and documented ROI." }
              ].map((phase, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.15, ease: CINEMATIC_EASE }}
                  className="relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left"
                >
                  <div className="w-2 h-2 rounded-full border border-white/50 bg-black mx-auto lg:mx-0 mb-4 shrink-0 relative z-20" />
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-white mb-2">{phase.title}</div>
                  <p className="text-gray-500 leading-relaxed font-light text-[9px]">{phase.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section id="team" className="py-32 px-6 bg-black border-t border-white/10 flex justify-center">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-16 md:mb-24 flex flex-col items-center text-center"
          >
            <motion.p variants={fadeUp} className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-4">Pengurusan Atasan</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-6">Peneraju SRM</motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">
            {[
              {
                name: "Abdul Qayyum Al Said",
                role: "Pengarah Urusan",
                desc: "Berpengalaman lebih 4 tahun dalam sales & pemasaran serta memimpin lebih 40 ejen di seluruh Malaysia."
              },
              {
                name: "Nurul Lyiana",
                role: "Ketua Pegawai Eksekutif",
                desc: "Berpengalaman membimbing lebih 20 ahli pasukan dan fokus kepada pembangunan bakat serta prestasi jualan."
              },
              {
                name: "Nur Izmad",
                role: "Timbalan Pengurus Urusan",
                desc: "Berpengalaman dalam industri insurans dengan pencapaian jualan tahunan mencecah 5 juta GWP."
              }
            ].map((member, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.15, ease: CINEMATIC_EASE }}
                className="group flex flex-col text-center items-center"
              >
                <div className="w-full aspect-[3/4] relative overflow-hidden bg-gray-900 border border-white/10 mb-6">
                  {/* Placeholder for portrait, can be updated later */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                  <div className="absolute inset-0 flex items-center justify-center text-white/5 font-bold text-9xl">{i+1}</div>
                </div>
                <h3 className="text-lg font-bold uppercase tracking-widest">{member.name}</h3>
                <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 my-3">{member.role}</p>
                <p className="text-xs text-gray-400 font-light leading-relaxed max-w-sm">{member.desc}</p>
              </motion.div>
            ))}
          </div>
          
          <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             transition={{ delay: 0.8 }}
             className="mt-24 pt-12 border-t border-white/5 text-center"
          >
             <h4 className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-6">Tenaga Kerja Kami</h4>
             <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-xs font-light text-gray-400">
               <span>Videographer</span>
               <span>Video Editor</span>
               <span>Admin</span>
               <span>Akauntan</span>
               <span>Pengurus Operasi</span>
               <span>Ketua Konten Analisis</span>
             </div>
          </motion.div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section id="contact" className="py-40 px-6 relative overflow-hidden bg-transparent">
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white rounded-full blur-[100px]" />
        </div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10 flex flex-col items-center">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: CINEMATIC_EASE }}
            className="text-[12vw] sm:text-7xl lg:text-[110px] font-bold leading-[0.9] tracking-tighter mb-16 uppercase"
          >
            Jom Bina Jambatan<br />
            <span className="text-gray-500">Digital Bersama</span>
          </motion.h2>
          
          <motion.a 
            href="#"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: CINEMATIC_EASE }}
            className="inline-flex items-center border border-white/30 px-10 py-5 text-[11px] font-bold uppercase tracking-widest text-white hover:border-white transition-colors"
          >
            <MessageCircle className="mr-3 h-4 w-4" />
            Book a Consultation via WhatsApp
          </motion.a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 pt-24 pb-12 px-6 bg-transparent z-10 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-6 flex flex-col">
            <span className="text-sm font-medium">Jom Bina Jambatan Digital Bersama</span>
            <span className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Build your digital bridge with us today.</span>
          </div>
          
          <div className="md:col-span-6 flex flex-col md:flex-row md:justify-end items-start md:items-center gap-10">
            <div className="flex gap-6 text-[9px] uppercase tracking-widest text-gray-600">
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-white transition-colors">YouTube</a>
            </div>
            <button className="flex items-center gap-2 bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/30 px-4 py-2 rounded-full text-[9px] font-bold uppercase tracking-widest hover:bg-[#25D366]/30 transition-colors">
              WhatsApp Booking
            </button>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-32 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-gray-600 uppercase tracking-widest font-semibold">&copy; {new Date().getFullYear()} Super Review Media. All rights reserved.</p>
          <div className="flex gap-8 text-[10px] text-gray-600 uppercase tracking-widest font-semibold">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
