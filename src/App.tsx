import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Building2, ChevronRight, Compass, Layers, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';

export default function App() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const yBg = useTransform(heroScroll, [0, 1], ["0%", "40%"]);
  const opacityText = useTransform(heroScroll, [0, 1], [1, 0]);
  const yText = useTransform(heroScroll, [0, 1], ["0%", "50%"]);

  return (
    <div className="min-h-screen bg-obsidian text-white overflow-x-hidden selection:bg-gold-500 selection:text-black">
      {/* Global Architectural Grid Overlay */}
      <div className="fixed inset-0 pointer-events-none bg-grid z-0 opacity-50" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
        <div className="max-w-[100rem] mx-auto px-6 h-24 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <Building2 className="w-8 h-8 text-white group-hover:text-gold-500 transition-colors duration-500" strokeWidth={1.5} />
            <span className="font-display font-bold text-xl tracking-[0.3em] uppercase">
              Aracadis
            </span>
          </div>
          <div className="hidden md:flex items-center gap-12 text-xs font-semibold tracking-[0.2em] uppercase text-gray-300">
            <a href="#vision" className="hover:text-white transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-gold-500 hover:after:w-full after:transition-all after:duration-300">Vision</a>
            <a href="#projects" className="hover:text-white transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-gold-500 hover:after:w-full after:transition-all after:duration-300">Projects</a>
            <a href="#expertise" className="hover:text-white transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-gold-500 hover:after:w-full after:transition-all after:duration-300">Expertise</a>
            <a href="#contact" className="flex items-center gap-2 text-gold-500 hover:text-white transition-colors">
              Initiate <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section with Parallax */}
      <section ref={heroRef} id="vision" className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y: yBg }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-obsidian/40 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
            alt="Futuristic skyscraper at golden hour" 
            className="w-full h-full object-cover scale-110"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <motion.div 
          style={{ opacity: opacityText, y: yText }}
          className="relative z-20 w-full max-w-[100rem] mx-auto px-6 flex flex-col items-center text-center mt-20"
        >
          <div className="overflow-hidden mb-4">
            <motion.p 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              className="text-gold-500 tracking-[0.3em] uppercase text-sm font-medium"
            >
              The Future of Architecture
            </motion.p>
          </div>
          
          <h1 className="font-display text-[12vw] leading-[0.85] font-black tracking-tighter uppercase mix-blend-overlay text-white/90">
            <motion.span 
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
              className="block"
            >
              Structural
            </motion.span>
            <motion.span 
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
              className="block text-outline"
            >
              Mastery
            </motion.span>
          </h1>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4"
        >
          <span className="text-[10px] uppercase tracking-widest text-gray-400 rotate-90 mb-8">Scroll</span>
          <div className="w-[1px] h-16 bg-white/20 overflow-hidden">
            <motion.div 
              animate={{ y: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="w-full h-full bg-gold-500"
            />
          </div>
        </motion.div>
      </section>

      {/* Marquee Banner */}
      <div className="relative z-20 py-6 border-y border-white/10 bg-obsidian overflow-hidden flex">
        <div className="animate-marquee flex gap-8 items-center text-3xl md:text-5xl font-display font-bold uppercase text-outline whitespace-nowrap">
          <span>Engineering The Skyline</span><span className="text-gold-500 text-xl">✦</span>
          <span>Visionary Design</span><span className="text-gold-500 text-xl">✦</span>
          <span>Parametric Structures</span><span className="text-gold-500 text-xl">✦</span>
          <span>Uncompromising Integrity</span><span className="text-gold-500 text-xl">✦</span>
          {/* Duplicate for seamless loop */}
          <span>Engineering The Skyline</span><span className="text-gold-500 text-xl">✦</span>
          <span>Visionary Design</span><span className="text-gold-500 text-xl">✦</span>
          <span>Parametric Structures</span><span className="text-gold-500 text-xl">✦</span>
          <span>Uncompromising Integrity</span><span className="text-gold-500 text-xl">✦</span>
        </div>
      </div>

      {/* Services / Editorial Layout */}
      <section id="expertise" className="relative z-20 py-32 bg-obsidian">
        <div className="max-w-[100rem] mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <h2 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tighter leading-none">
              Our <br/><span className="text-gold-500">Expertise.</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-md font-light leading-relaxed">
              We push the boundaries of what's possible, combining advanced computational design with uncompromising structural principles.
            </p>
          </div>

          <div className="flex flex-col">
            {[
              {
                num: "01",
                title: "Structural Analysis",
                desc: "Rigorous finite element analysis and seismic design for supertall structures and complex geometries. We ensure stability in the most demanding environments."
              },
              {
                num: "02",
                title: "Parametric Design",
                desc: "Algorithmic optimization of structural systems to minimize material usage while maximizing performance, creating organic, breathtaking forms."
              },
              {
                num: "03",
                title: "Mega-Project Mgmt",
                desc: "End-to-end delivery of massive urban infrastructure, ensuring precision execution from concept to completion with cutting-edge BIM technology."
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="group flex flex-col md:flex-row items-start md:items-center justify-between py-12 border-t border-white/10 hover:border-gold-500 transition-colors duration-500 cursor-pointer"
              >
                <div className="flex items-center gap-8 md:w-1/2 mb-6 md:mb-0">
                  <span className="font-display text-4xl md:text-6xl font-light text-white/20 group-hover:text-gold-500 transition-colors duration-500">
                    {service.num}
                  </span>
                  <h3 className="font-display text-3xl md:text-5xl font-bold uppercase tracking-tight group-hover:translate-x-4 transition-transform duration-500">
                    {service.title}
                  </h3>
                </div>
                <div className="md:w-1/3 flex items-center justify-between w-full">
                  <p className="text-gray-400 font-light leading-relaxed pr-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
                    {service.desc}
                  </p>
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-gold-500 group-hover:border-gold-500 transition-all duration-500 shrink-0">
                    <ArrowUpRight className="w-5 h-5 text-white group-hover:text-black transition-colors" />
                  </div>
                </div>
              </motion.div>
            ))}
            <div className="border-t border-white/10 w-full" />
          </div>
        </div>
      </section>

      {/* Portfolio Gallery - Asymmetric Grid */}
      <section id="projects" className="relative z-20 py-32 bg-charcoal-900">
        <div className="max-w-[100rem] mx-auto px-6">
          <div className="mb-24 text-center">
            <h2 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-6">Selected Works</h2>
            <div className="w-px h-24 bg-gradient-to-b from-gold-500 to-transparent mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
            {[
              {
                img: "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?q=80&w=2010&auto=format&fit=crop",
                title: "The Vertex Tower",
                category: "Commercial",
                offset: "md:mt-0"
              },
              {
                img: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=2071&auto=format&fit=crop",
                title: "Aura Residences",
                category: "Luxury Residential",
                offset: "md:mt-32"
              },
              {
                img: "https://images.unsplash.com/photo-1506146332389-18140dc7b2fb?q=80&w=1964&auto=format&fit=crop",
                title: "Nexus Bridge",
                category: "Infrastructure",
                offset: "md:mt-0"
              },
              {
                img: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2070&auto=format&fit=crop",
                title: "Echo Museum",
                category: "Cultural",
                offset: "md:mt-32"
              }
            ].map((project, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`relative group ${project.offset}`}
              >
                <div className="overflow-hidden aspect-[3/4] bg-obsidian">
                  <img 
                    src={project.img} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 group-hover:opacity-100 grayscale group-hover:grayscale-0"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 p-8 w-full flex justify-between items-end">
                  <div>
                    <p className="text-gold-500 text-xs tracking-[0.2em] uppercase mb-3 font-medium">{project.category}</p>
                    <h3 className="font-display text-3xl font-bold uppercase tracking-tight">{project.title}</h3>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-32 text-center">
            <a href="#" className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] hover:text-gold-500 transition-colors group">
              View Full Archive 
              <span className="w-8 h-[1px] bg-white group-hover:bg-gold-500 transition-colors" />
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section - Minimalist */}
      <section id="contact" className="relative z-20 py-32 bg-obsidian">
        <div className="max-w-[100rem] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <div>
              <h2 className="font-display text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-12">
                Let's <br/><span className="text-outline-gold">Build</span><br/> Together.
              </h2>
              
              <div className="space-y-12 mt-20">
                <div className="flex flex-col gap-2">
                  <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-semibold">Headquarters</p>
                  <p className="font-display text-xl">100 Skyline Blvd, Metropolis, NY 10001</p>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-semibold">Direct Line</p>
                  <p className="font-display text-xl hover:text-gold-500 transition-colors cursor-pointer">+1 (555) 019-8273</p>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-semibold">Inquiries</p>
                  <p className="font-display text-xl hover:text-gold-500 transition-colors cursor-pointer">vision@aracadis.engineering</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
                <div className="relative group">
                  <input 
                    type="text" 
                    required
                    className="w-full bg-transparent border-b border-white/20 py-4 text-xl text-white focus:outline-none focus:border-gold-500 transition-colors peer placeholder-transparent"
                    placeholder="Name"
                    id="name"
                  />
                  <label htmlFor="name" className="absolute left-0 top-4 text-gray-500 text-xl transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:text-gold-500 peer-focus:tracking-[0.2em] peer-focus:uppercase peer-valid:-top-6 peer-valid:text-xs peer-valid:text-gray-500 peer-valid:tracking-[0.2em] peer-valid:uppercase cursor-text">
                    Your Name
                  </label>
                </div>
                
                <div className="relative group">
                  <input 
                    type="email" 
                    required
                    className="w-full bg-transparent border-b border-white/20 py-4 text-xl text-white focus:outline-none focus:border-gold-500 transition-colors peer placeholder-transparent"
                    placeholder="Email"
                    id="email"
                  />
                  <label htmlFor="email" className="absolute left-0 top-4 text-gray-500 text-xl transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:text-gold-500 peer-focus:tracking-[0.2em] peer-focus:uppercase peer-valid:-top-6 peer-valid:text-xs peer-valid:text-gray-500 peer-valid:tracking-[0.2em] peer-valid:uppercase cursor-text">
                    Email Address
                  </label>
                </div>

                <div className="relative group">
                  <textarea 
                    required
                    rows={1}
                    className="w-full bg-transparent border-b border-white/20 py-4 text-xl text-white focus:outline-none focus:border-gold-500 transition-colors peer placeholder-transparent resize-none overflow-hidden"
                    placeholder="Project Details"
                    id="details"
                  />
                  <label htmlFor="details" className="absolute left-0 top-4 text-gray-500 text-xl transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:text-gold-500 peer-focus:tracking-[0.2em] peer-focus:uppercase peer-valid:-top-6 peer-valid:text-xs peer-valid:text-gray-500 peer-valid:tracking-[0.2em] peer-valid:uppercase cursor-text">
                    Project Details
                  </label>
                </div>

                <button 
                  type="submit"
                  className="group relative inline-flex items-center justify-center px-8 py-4 font-bold uppercase tracking-[0.2em] text-white overflow-hidden border border-white/20 hover:border-gold-500 transition-colors w-full md:w-auto"
                >
                  <span className="absolute inset-0 w-full h-full bg-gold-500 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
                  <span className="relative group-hover:text-black transition-colors duration-500 flex items-center gap-2">
                    Submit Inquiry <ArrowUpRight className="w-5 h-5" />
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-20 bg-obsidian py-12 border-t border-white/10">
        <div className="max-w-[100rem] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Building2 className="w-6 h-6 text-gold-500" strokeWidth={1.5} />
            <span className="font-display font-bold tracking-[0.3em] uppercase">
              Aracadis
            </span>
          </div>
          <p className="text-gray-600 text-xs tracking-widest uppercase">
            &copy; {new Date().getFullYear()} Aracadis Engineering. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs font-semibold tracking-widest uppercase text-gray-500">
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
