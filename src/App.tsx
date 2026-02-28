import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, Globe2, Search, Truck, TrendingUp, Anchor, Users, ChevronRight, 
  Leaf, Droplet, Sparkles, Map, LayoutDashboard, FileText, BarChart, Activity,
  ArrowUpRight
} from 'lucide-react';
import { useEffect, useState, useRef } from 'react';
import createGlobe from 'cobe';

// --- Components ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#0A0F1A]/90 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-4 md:py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <div className="w-3 h-3 bg-[#0A0F1A] rounded-full" />
          </div>
          <span className="font-serif text-xl font-medium tracking-wide text-white">
            Wellness Partners
          </span>
        </div>
        <div className="hidden lg:flex gap-10 text-xs font-medium tracking-[0.15em] uppercase text-white/60">
          <a href="#expertise" className="hover:text-white transition-colors">Expertise</a>
          <a href="#industries" className="hover:text-white transition-colors">Industries</a>
          <a href="#digital-hub" className="hover:text-white transition-colors">Portal</a>
        </div>
        <button className={`hidden md:flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-medium tracking-widest uppercase transition-all duration-300 ${
          scrolled 
            ? 'bg-white text-[#0A0F1A] hover:bg-white/90' 
            : 'bg-white/10 text-white hover:bg-white hover:text-[#0A0F1A] backdrop-blur-md border border-white/20'
        }`}>
          Enter Portal <ArrowUpRight className="w-3 h-3" />
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#0A0F1A]">
      <div className="absolute inset-0 z-0 opacity-60 mix-blend-screen">
        <iframe 
          src='https://my.spline.design/particleshand-vSTdhgfNIHjZ9DsTIf7gbo9d/' 
          frameBorder='0' 
          width='100%' 
          height='100%'
          className="w-full h-full"
          title="Interactive 3D Particles Hand"
        ></iframe>
      </div>

      <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#0A0F1A]/60 via-transparent to-[#0A0F1A] pointer-events-none"></div>

      <div className="relative z-20 h-full flex flex-col justify-center items-center text-center px-4 md:px-6 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="max-w-5xl mx-auto"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-6 md:mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
            <span className="text-white/70 uppercase tracking-[0.2em] text-[10px] font-medium">
              Global Trade & Strategic Advisory
            </span>
          </motion.div>
          
          <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl lg:text-[100px] text-white leading-[1.1] md:leading-[0.9] mb-6 md:mb-8 tracking-tight">
            Navigating Global <br className="hidden md:block" />
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Complexity.</span>
          </h1>
          <p className="text-base md:text-xl text-white/50 font-light max-w-2xl mx-auto mb-10 md:mb-12 leading-relaxed px-4 md:px-0">
            We bridge markets, optimize supply chains, and deliver strategic value for the world's leading enterprises.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pointer-events-auto">
            <button className="px-6 py-3 md:px-8 md:py-4 bg-white text-[#0A0F1A] rounded-full text-sm font-medium hover:bg-gray-200 transition-all duration-300 flex items-center justify-center gap-2 group">
              Discover Our Approach 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3 text-white/40 pointer-events-none"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.div 
          animate={{ height: ["0px", "48px", "0px"], y: [0, 24, 48] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] bg-white/40"
        ></motion.div>
      </motion.div>
    </section>
  );
};

const StatementSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "center center"]
  });

  const text = "Built for the modern economy, Wellness Partners operates 24/7 to make global trade seamless. Hand off your logistical complexities, so you can focus on what really matters.";
  const words = text.split(" ");

  return (
    <section id="expertise" ref={containerRef} className="py-24 md:py-40 px-4 md:px-6 bg-[#0A0F1A] text-white min-h-screen flex flex-col justify-center relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent opacity-50"></div>
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <h2 className="font-serif text-3xl sm:text-4xl md:text-6xl lg:text-7xl leading-[1.2] md:leading-[1.1] mb-10 md:mb-16 flex flex-wrap justify-center gap-x-2 md:gap-x-3 gap-y-2">
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + (1 / words.length);
            const opacity = useTransform(scrollYProgress, [start, end], [0.1, 1]);
            const y = useTransform(scrollYProgress, [start, end], [20, 0]);
            const filter = useTransform(scrollYProgress, [start, end], ["blur(8px)", "blur(0px)"]);
            return (
              <motion.span key={i} style={{ opacity, y, filter }} className="inline-block">
                {word}
              </motion.span>
            );
          })}
        </h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex justify-center"
        >
          <button className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/50 hover:text-white transition-colors flex items-center gap-2 border-b border-white/20 hover:border-white pb-2 group">
            Read our manifesto <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

const DivisionsSection = () => {
  const services = [
    {
      icon: <Globe2 className="w-5 h-5" />,
      title: "Global Business",
      subtitle: "글로벌 비즈니스",
      description: "Driving international expansion and establishing strategic operations across borderless markets."
    },
    {
      icon: <Search className="w-5 h-5" />,
      title: "Global Sourcing",
      subtitle: "해외 소싱",
      description: "Identifying and securing high-quality materials and products from vetted international networks."
    },
    {
      icon: <Truck className="w-5 h-5" />,
      title: "Trade & Distribution",
      subtitle: "무역 및 유통",
      description: "Optimizing end-to-end supply chains for seamless delivery and robust market distribution."
    },
    {
      icon: <Anchor className="w-5 h-5" />,
      title: "Global Trade",
      subtitle: "글로벌 무역",
      description: "Navigating complex geopolitical landscapes to facilitate secure and efficient cross-border commerce."
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: "New Biz Development",
      subtitle: "신사업 개발",
      description: "Pioneering innovative ventures and identifying untapped opportunities for sustainable growth."
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Global Partnership",
      subtitle: "글로벌 파트너십",
      description: "Cultivating strategic alliances with industry leaders to create synergistic global ecosystems."
    }
  ];

  return (
    <section className="py-24 md:py-32 px-4 md:px-6 bg-[#0A0F1A] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20 gap-6 md:gap-8">
          <div className="max-w-2xl">
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-4 block">Our Capabilities</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-white mb-4 md:mb-6 leading-tight">Business Divisions.</h2>
            <p className="text-white/50 text-base md:text-lg font-light leading-relaxed">
              Beyond simple distribution, we are solution providers. We design macro value chains and optimize end-to-end supply networks.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5 rounded-3xl overflow-hidden">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 md:p-10 bg-[#0A0F1A] hover:bg-white/[0.02] transition-colors group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/0 to-transparent group-hover:via-blue-500/50 transition-all duration-500"></div>
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center text-white/70 mb-6 md:mb-8 group-hover:scale-110 group-hover:border-blue-500/30 group-hover:text-blue-400 transition-all duration-500">
                {service.icon}
              </div>
              <div className="mb-3 md:mb-4">
                <span className="text-[10px] font-medium text-white/30 uppercase tracking-widest block mb-1 md:mb-2">{service.subtitle}</span>
                <h3 className="text-lg md:text-xl font-serif text-white group-hover:text-blue-100 transition-colors">{service.title}</h3>
              </div>
              <p className="text-white/40 font-light text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const IndustriesSection = () => {
  const industries = [
    {
      icon: <Leaf className="w-6 h-6" />,
      title: "Eco-Resources & Metals",
      subtitle: "친환경 자원 및 산업 원자재",
      description: "Sustainable forestry, premium Binchotan, and essential industrial metals including copper and iron. We build high-efficiency B2B value chains for global industrial markets, emphasizing responsible sourcing and carbon reduction.",
      tags: ["Copper & Iron", "Premium Binchotan", "Industrial Metals"]
    },
    {
      icon: <Droplet className="w-6 h-6" />,
      title: "Premium F&B",
      subtitle: "프리미엄 식음료",
      description: "Traceable supply chains for top-tier Hass avocado oil, premium tropical fruits, and diverse organic food ingredients. We meet the global wellness trend with uncompromising food safety and high-value raw materials.",
      tags: ["Tropical Fruits", "Hass Avocado Oil", "Organic Ingredients"]
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Beauty & Cosmetics",
      subtitle: "뷰티 및 화장품",
      description: "Cross-border commerce for innovative skincare and wellness brands. We analyze local consumer trends to secure robust distribution networks and ensure successful market entry.",
      tags: ["Cross-border Commerce", "Skincare", "Market Entry"]
    }
  ];

  const duplicatedIndustries = [...industries, ...industries, ...industries];

  return (
    <section id="industries" className="py-24 md:py-40 bg-[#0A0F1A] overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-6 mb-12 md:mb-20 text-center max-w-3xl">
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-4 block">Portfolio</span>
        <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-white mb-4 md:mb-6">Industries We Transform.</h2>
        <p className="text-white/50 text-base md:text-lg font-light">
          Re-imagining global agriculture, food systems, and consumer goods through rigorous ESG standards and strategic sourcing.
        </p>
      </div>

      <div className="relative w-full flex overflow-hidden py-6 md:py-10">
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-64 bg-gradient-to-r from-[#0A0F1A] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-64 bg-gradient-to-l from-[#0A0F1A] to-transparent z-10 pointer-events-none"></div>

        <motion.div 
          animate={{ x: ["0%", "-33.333333%"] }} 
          transition={{ ease: "linear", duration: 25, repeat: Infinity }}
          className="flex gap-4 md:gap-8 px-4 w-max"
        >
          {duplicatedIndustries.map((ind, index) => (
            <div 
              key={index}
              className="w-[280px] sm:w-[340px] md:w-[480px] bg-white/5 p-6 md:p-10 rounded-2xl md:rounded-[2rem] border border-white/10 flex flex-col shrink-0 hover:bg-white/10 transition-all duration-500 group cursor-pointer backdrop-blur-sm"
            >
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/70 mb-6 md:mb-8 group-hover:scale-110 group-hover:bg-white group-hover:text-[#0A0F1A] transition-all duration-500">
                {ind.icon}
              </div>
              <span className="text-[10px] font-medium text-white/30 uppercase tracking-widest mb-2 md:mb-3">{ind.subtitle}</span>
              <h3 className="font-serif text-2xl md:text-3xl text-white mb-3 md:mb-4 group-hover:text-blue-100 transition-colors">{ind.title}</h3>
              <p className="text-white/40 font-light leading-relaxed mb-8 md:mb-10 flex-grow text-xs md:text-sm">
                {ind.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {ind.tags.map((tag, i) => (
                  <span key={i} className="text-[9px] md:text-[10px] font-medium bg-white/5 border border-white/10 text-white/60 px-3 py-1.5 md:px-4 md:py-2 rounded-full group-hover:bg-white/20 transition-colors uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const DigitalHubSection = () => {
  return (
    <section id="digital-hub" className="py-20 md:py-24 px-4 md:px-6 bg-gray-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gray-400 uppercase tracking-[0.2em] text-xs md:text-sm font-medium mb-3 md:mb-4 block">
              Frictionless B2B Commerce
            </span>
            <h2 className="font-serif text-3xl md:text-5xl mb-4 md:mb-6 leading-tight">
              The Client Portal.<br/>
              <span className="text-gray-400 italic">Trade at the speed of thought.</span>
            </h2>
            <p className="text-gray-400 text-base md:text-lg font-light mb-8 md:mb-10 leading-relaxed">
              Experience Amazon-level simplicity in global B2B trade. Our proprietary dashboard integrates real-time inventory, dynamic pricing, and DCSA-standard electronic trade documents into a single, intuitive interface.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-3 md:gap-4">
                <div className="shrink-0 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Map className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-medium text-base md:text-lg mb-1">Interactive Supply Chain Mapping</h4>
                  <p className="text-xs md:text-sm text-gray-400 font-light">End-to-end traceability with 3D spatial context. Monitor your cargo and assess geopolitical risks in real-time.</p>
                </div>
              </div>
              <div className="flex gap-3 md:gap-4">
                <div className="shrink-0 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-medium text-base md:text-lg mb-1">Automated e-Documents (DCSA API)</h4>
                  <p className="text-xs md:text-sm text-gray-400 font-light">Seamlessly manage Commercial Invoices (CI), electronic Bills of Lading (eBL), and Packing Lists (PL) without the paperwork.</p>
                </div>
              </div>
              <div className="flex gap-3 md:gap-4">
                <div className="shrink-0 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <LayoutDashboard className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-medium text-base md:text-lg mb-1">Cognitive UI Dashboard</h4>
                  <p className="text-xs md:text-sm text-gray-400 font-light">F-pattern layouts, motion cues for anomalies, and multi-layer views tailored for CFOs and logistics managers.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Abstract Dashboard Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mt-8 lg:mt-0"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 blur-3xl rounded-full"></div>
            <div className="relative bg-[#0A0A0A] border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
              {/* Mock Header */}
              <div className="flex items-center justify-between px-4 md:px-6 py-3 md:py-4 border-b border-white/10">
                <div className="flex items-center gap-2 md:gap-3">
                  <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-red-500"></div>
                  <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="text-[10px] md:text-xs text-gray-500 font-mono">portal.wellnesspartners.com</div>
              </div>
              {/* Mock Content */}
              <div className="p-4 md:p-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2 space-y-4">
                  <div className="h-28 md:h-32 bg-white/5 rounded-xl border border-white/5 p-4 flex flex-col justify-between">
                    <span className="text-[10px] md:text-xs text-gray-500 uppercase">Global Inventory</span>
                    <div className="flex items-end gap-2">
                      <span className="text-2xl md:text-3xl font-serif">12,450</span>
                      <span className="text-xs md:text-sm text-green-400 mb-1">+14%</span>
                    </div>
                  </div>
                  <div className="h-40 md:h-48 bg-white/5 rounded-xl border border-white/5 p-4 relative overflow-hidden">
                    <span className="text-xs text-gray-500 uppercase relative z-10">Live Supply Chain Map</span>
                    {/* Abstract Map Dots */}
                    <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent"></div>
                    <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-blue-400 rounded-full shadow-[0_0_10px_rgba(96,165,250,0.8)] animate-pulse"></div>
                    <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-green-400 rounded-full shadow-[0_0_10px_rgba(74,222,128,0.8)] animate-pulse"></div>
                    <svg className="absolute inset-0 w-full h-full opacity-20" preserveAspectRatio="none">
                      <path d="M 50 100 Q 150 50 250 80 T 400 60" fill="none" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
                    </svg>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="h-20 bg-white/5 rounded-xl border border-white/5 p-4">
                    <span className="text-xs text-gray-500 uppercase block mb-2">Pending eBL</span>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="w-3/4 h-full bg-blue-500"></div>
                    </div>
                  </div>
                  <div className="h-20 bg-white/5 rounded-xl border border-white/5 p-4">
                    <span className="text-xs text-gray-500 uppercase block mb-2">Customs Clearance</span>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="w-1/2 h-full bg-green-500"></div>
                    </div>
                  </div>
                  <div className="h-36 bg-white/5 rounded-xl border border-white/5 p-4 flex flex-col justify-center items-center text-center">
                    <BarChart className="w-8 h-8 text-gray-600 mb-2" />
                    <span className="text-xs text-gray-400">Generate Report</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const GlobalNetworkSection = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let phi = 0;
    let width = 0;
    
    const onResize = () => {
      if (canvasRef.current) {
        width = canvasRef.current.offsetWidth;
      }
    };
    window.addEventListener('resize', onResize);
    onResize();

    if (!canvasRef.current) return;

    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: 0,
      theta: 0.3,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [0.1, 0.15, 0.25], // Dark navy landmasses
      markerColor: [0.2, 0.8, 1], // Cyan markers
      glowColor: [0.05, 0.1, 0.2], // Deep blue glow
      markers: [
        { location: [37.5665, 126.9780], size: 0.05 }, // Seoul
        { location: [40.7128, -74.0060], size: 0.05 }, // New York
        { location: [1.3521, 103.8198], size: 0.05 }, // Singapore
        { location: [35.6762, 139.6503], size: 0.05 }, // Tokyo
        { location: [51.5074, -0.1278], size: 0.05 }, // London
        { location: [17.9757, 102.6331], size: 0.05 }, // Vientiane
        { location: [-6.2088, 106.8456], size: 0.05 }, // Jakarta
      ],
      onRender: (state) => {
        state.phi = phi;
        phi += 0.002;
        state.width = width * 2;
        state.height = width * 2;
      },
    });

    return () => {
      globe.destroy();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section className="py-24 md:py-32 px-4 md:px-6 bg-[#0A0F1A] relative overflow-hidden flex flex-col items-center justify-center min-h-[600px] md:min-h-[900px]">
      <div className="absolute top-16 md:top-24 text-center z-10 w-full px-4 md:px-6">
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-3 md:mb-4 block">Global Reach</span>
        <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-white mb-4 md:mb-6">Borderless Operations.</h2>
        <p className="text-white/50 text-base md:text-lg font-light max-w-2xl mx-auto">
          Our global footprint spans across key strategic nodes, ensuring resilient supply chains and uninterrupted market access.
        </p>
      </div>

      {/* Globe Container */}
      <div className="relative w-full max-w-[900px] aspect-square flex items-center justify-center mt-12 md:mt-20">
        <div className="absolute inset-0 rounded-full bg-blue-500/5 blur-[100px]"></div>
        
        <canvas
          ref={canvasRef}
          className="relative z-0 w-full h-full opacity-90"
          style={{ width: '100%', height: '100%', contain: 'layout paint size' }}
        />

        {/* Floating Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5, type: "spring" }}
          className="absolute z-10 bg-[#0A0F1A]/80 backdrop-blur-xl p-6 md:p-8 rounded-2xl md:rounded-3xl border border-white/10 max-w-[280px] sm:max-w-sm w-[90%] text-center shadow-2xl"
        >
          <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 border border-blue-500/20">
            <div className="relative flex items-center justify-center">
              <Activity className="w-4 h-4 md:w-5 md:h-5 text-blue-400 relative z-10" />
              <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-20"></div>
            </div>
          </div>
          <h3 className="text-lg md:text-xl font-serif text-white mb-2">Network Active</h3>
          <p className="text-xs md:text-sm text-white/40 font-light mb-6 md:mb-8 leading-relaxed">
            Real-time synchronization across 40+ countries. Connecting suppliers, distributors, and partners worldwide.
          </p>
          <button className="w-full py-2.5 md:py-3 bg-white hover:bg-gray-200 text-[#0A0F1A] rounded-xl text-[10px] md:text-xs font-medium tracking-widest uppercase transition-colors flex items-center justify-center gap-2">
            <Globe2 className="w-4 h-4" /> View Live Map
          </button>
        </motion.div>
      </div>
    </section>
  );
};

const StatsSection = () => {
  return (
    <section className="py-20 md:py-32 px-4 md:px-6 bg-[#0A0F1A] text-white border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-[#0A0F1A] to-[#0A0F1A]"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 divide-y md:divide-y-0 md:divide-x divide-white/10">
          <div className="text-center md:text-left pt-6 md:pt-0 md:pr-12 lg:pr-16 group">
            <p className="text-5xl md:text-6xl lg:text-8xl font-serif mb-2 md:mb-4 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 group-hover:to-white transition-all duration-500">40+</p>
            <p className="text-white/40 text-[9px] md:text-[10px] uppercase tracking-[0.2em]">Countries Operated In</p>
          </div>
          <div className="text-center md:text-left pt-6 md:pt-0 md:px-12 lg:px-16 group">
            <p className="text-5xl md:text-6xl lg:text-8xl font-serif mb-2 md:mb-4 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 group-hover:to-white transition-all duration-500">$2.4B</p>
            <p className="text-white/40 text-[9px] md:text-[10px] uppercase tracking-[0.2em]">Annual Trade Volume</p>
          </div>
          <div className="text-center md:text-left pt-6 md:pt-0 md:pl-12 lg:pl-16 group">
            <p className="text-5xl md:text-6xl lg:text-8xl font-serif mb-2 md:mb-4 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 group-hover:to-white transition-all duration-500">99.8%</p>
            <p className="text-white/40 text-[9px] md:text-[10px] uppercase tracking-[0.2em]">Fulfillment Accuracy</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#05080F] pt-20 md:pt-32 pb-10 md:pb-12 px-4 md:px-6 border-t border-white/5 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-16 mb-16 md:mb-24">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6 md:mb-8">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-[#0A0F1A] rounded-full" />
              </div>
              <span className="font-serif text-xl font-medium tracking-wide">
                Wellness Partners
              </span>
            </div>
            <p className="text-white/40 text-xs md:text-sm max-w-sm mb-8 md:mb-10 leading-relaxed">
              A premier global trading firm dedicated to optimizing supply chains, engineering spaces, and connecting markets with unparalleled precision and trust.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all cursor-pointer">
                in
              </div>
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all cursor-pointer">
                tw
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-medium text-white mb-6 md:mb-8 text-xs md:text-sm tracking-wider uppercase">Company</h4>
            <ul className="space-y-4 md:space-y-5 text-xs md:text-sm text-white/40">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Expertise & Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Strategic Advisory</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium text-white mb-6 md:mb-8 text-xs md:text-sm tracking-wider uppercase">Legal & Systems</h4>
            <ul className="space-y-4 md:space-y-5 text-xs md:text-sm text-white/40">
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2">Client Portal <ArrowUpRight className="w-3 h-3" /></a></li>
              <li><a href="#" className="hover:text-white transition-colors">ESG & Sustainability</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-[9px] md:text-[10px] uppercase tracking-widest text-white/30">
          <p className="mb-4 md:mb-0 text-center md:text-left">© {new Date().getFullYear()} Wellness Partners Inc. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            <span className="hover:text-white/60 transition-colors cursor-pointer">Seoul</span>
            <span className="hover:text-white/60 transition-colors cursor-pointer">New York</span>
            <span className="hover:text-white/60 transition-colors cursor-pointer">Singapore</span>
            <span className="hover:text-white/60 transition-colors cursor-pointer">Tokyo</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0F1A] font-sans selection:bg-blue-500/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <StatementSection />
        <DivisionsSection />
        <GlobalNetworkSection />
        <IndustriesSection />
        <DigitalHubSection />
        <StatsSection />
      </main>
      <Footer />
    </div>
  );
}
