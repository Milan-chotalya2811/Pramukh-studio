import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    ArrowUpRight, ArrowRight, Check, ChevronDown,
    Zap, Globe, Layout, Users, Award, Clock, Star,
    MessageSquare, Phone, Mail, Instagram, Linkedin
} from 'lucide-react';

const Hero = () => (
    <section className="pt-32 pb-20 md:pt-48 md:pb-32 bg-background">
        <div className="section-container grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
            >
                <div className="editorial-label">Established 2011</div>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] mb-8">
                    World-Class <br />
                    <span className="text-muted">Manufacturing Partner</span> <br />
                    For Global Brands.
                </h1>
                <p className="text-muted text-lg md:text-xl max-w-lg mb-12 leading-relaxed">
                    Surgical precision in ethnic wear. Empowering boutiques and retailers with systematic manufacturing and heritage craftsmanship.
                </p>
                <div className="flex flex-wrap gap-4 mb-12">
                    <button className="btn-primary flex items-center gap-2">
                        Get Started <ArrowRight size={18} />
                    </button>
                    <button className="btn-dark">View Catalogue</button>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex -space-x-3">
                        {[1, 2, 3, 4].map(i => (
                            <img key={i} src={`https://i.pravatar.cc/100?img=${i + 10}`} className="w-10 h-10 rounded-full border-2 border-background" alt="Partner" />
                        ))}
                    </div>
                    <div>
                        <div className="flex gap-1 text-accent">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                        </div>
                        <p className="text-xs font-bold">4.9/5 from 200+ Global Partners</p>
                    </div>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="grid grid-cols-2 gap-4"
            >
                <div className="space-y-4">
                    <div className="aspect-[4/5] rounded-[32px] overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1590736704728-f47ec056d59e?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Fashion" />
                    </div>
                    <div className="aspect-square rounded-[32px] overflow-hidden bg-accent/10 flex items-center justify-center p-8">
                        <img src="https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover rounded-2xl" alt="Textile" />
                    </div>
                </div>
                <div className="space-y-4 pt-12">
                    <div className="aspect-square rounded-[32px] overflow-hidden bg-foreground">
                        <img src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Minimal" />
                    </div>
                    <div className="aspect-[4/5] rounded-[32px] overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Detail" />
                    </div>
                </div>
            </motion.div>
        </div>
    </section>
);

const WhatWeDo = () => (
    <section className="py-24 bg-background">
        <div className="section-container">
            <div className="mb-20">
                <div className="editorial-label">Services</div>
                <h2 className="text-4xl md:text-6xl font-bold mb-6">What We Do.</h2>
                <p className="text-muted text-lg max-w-xl">We provide an end-to-end manufacturing ecosystem for private labels and large scale retailers.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
                {[
                    { title: "Custom Design", desc: "Collaborative design process to bring your unique vision to the production floor.", icon: <Layout className="text-accent" /> },
                    { title: "Quality Control", desc: "Multi-stage inspection ensuring every garment meets international export standards.", icon: <Award className="text-accent" /> },
                    { title: "Global Shipping", desc: "Seamless logistics to major hubs worldwide with door-to-door tracking.", icon: <Globe className="text-accent" /> }
                ].map((item, i) => (
                    <div key={i} className="bento-card hover:translate-y-[-8px] transition-transform duration-500">
                        <div className="w-12 h-12 bg-accent/5 rounded-2xl flex items-center justify-center mb-6">
                            {item.icon}
                        </div>
                        <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                        <p className="text-muted leading-relaxed mb-6">{item.desc}</p>
                        <div className="flex gap-2">
                            <span className="text-[10px] bg-background px-3 py-1 rounded-full border border-foreground/5">Surgical Craft</span>
                            <span className="text-[10px] bg-background px-3 py-1 rounded-full border border-foreground/5">B2B Only</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="aspect-video md:aspect-square rounded-[32px] overflow-hidden relative group">
                    <img src="https://images.unsplash.com/photo-1594236371755-be2361099e09?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Process" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500" />
                </div>
                <div className="aspect-video md:aspect-square rounded-[32px] overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1558583055-d7ac00b1adca?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Machine" />
                </div>
                <div className="aspect-video md:aspect-square rounded-[32px] overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1524234107056-1c1f48f64ab8?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Studio" />
                </div>
            </div>
        </div>
    </section>
);

const Benefits = () => (
    <section className="py-24 bg-surface/50">
        <div className="section-container">
            <div className="mb-20">
                <div className="editorial-label">Why Us</div>
                <h2 className="text-4xl md:text-6xl font-bold mb-6">Our Benefits.</h2>
                <p className="text-muted text-lg max-w-xl">Optimized for reliability, speed, and uncompromising quality in every thread.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {[
                    { t: "Fast Turnaround", d: "From design to delivery, we operate on optimized timelines for retailers.", icon: <Zap /> },
                    { t: "Wholesale Only", d: "We protect our partners by never selling direct to retail customers.", icon: <Users /> },
                    { t: "15Y Experience", d: "Half a decade of perfecting ethnic wear engineering and scaling.", icon: <Clock /> },
                    { t: "Scale Ready", d: "Capability to handle 50 to 50,000 units with consistent quality.", icon: <Award /> },
                    { t: "Fabric Sourcing", d: "Direct access to India's finest silk and cotton weavers in Surat/Ahmedabad.", icon: <Layout /> },
                    { t: "White Labeling", d: "Full branding and packaging support for your private label dreams.", icon: <Check /> }
                ].map((item, i) => (
                    <div key={i} className="p-8 border-b md:border-r border-foreground/5 last:border-0 hover:bg-surface transition-colors duration-500 group">
                        <div className="mb-6 text-accent group-hover:scale-110 transition-transform">
                            {item.icon}
                        </div>
                        <h3 className="text-xl font-bold mb-4">{item.t}</h3>
                        <p className="text-muted text-sm leading-relaxed">{item.d}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const SelectedWork = () => (
    <section className="py-24 bg-background">
        <div className="section-container">
            <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div>
                    <div className="editorial-label">Portfolio</div>
                    <h2 className="text-4xl md:text-6xl font-bold mb-6">Selected Work.</h2>
                </div>
                <button className="text-accent font-bold flex items-center gap-2 group">
                    View All Case Studies <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                    "https://images.unsplash.com/photo-1594236371755-be2361099e09",
                    "https://images.unsplash.com/photo-1558583055-d7ac00b1adca",
                    "https://images.unsplash.com/photo-1524234107056-1c1f48f64ab8",
                    "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3",
                    "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633",
                    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d"
                ].map((src, i) => (
                    <div key={i} className="rounded-[32px] overflow-hidden group relative aspect-[16/10]">
                        <img src={`${src}?auto=format&fit=crop&q=80&w=1200`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" alt="Work" />
                        <div className="absolute bottom-8 left-8">
                            <h4 className="text-white text-2xl font-bold">Project 0{i + 1}</h4>
                            <p className="text-white/60 text-sm">Luxury Boutique Collection</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const Pricing = () => (
    <section className="py-24 bg-surface/30">
        <div className="section-container">
            <div className="mb-20 text-center mx-auto max-w-2xl">
                <div className="editorial-label">Pricing</div>
                <h2 className="text-4xl md:text-6xl font-bold mb-6">Flexible Trade Plans.</h2>
                <p className="text-muted text-lg">Transparent manufacturing tiers designed to scale with your business growth.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 items-stretch">
                <div className="bento-card flex flex-col">
                    <h3 className="text-xl font-bold mb-4">Sample Core</h3>
                    <p className="text-muted text-sm mb-8">Perfect for testing new designs and small boutique drops.</p>
                    <div className="text-4xl font-bold mb-8">$1,200<span className="text-sm text-muted font-normal"> / start</span></div>
                    <ul className="space-y-4 mb-12 flex-grow">
                        {['Up to 5 Designs', '50 Units total', 'Standard QC', 'Lab Labeling'].map(t => (
                            <li key={t} className="flex items-center gap-3 text-sm text-muted"><Check size={16} className="text-accent" /> {t}</li>
                        ))}
                    </ul>
                    <button className="btn-dark w-full">Request Quote</button>
                </div>

                <div className="bento-card !bg-foreground text-background flex flex-col relative overflow-hidden">
                    <div className="absolute top-4 right-[-40px] bg-accent text-white py-1 px-12 rotate-45 text-[10px] font-bold">BEST VALUE</div>
                    <h3 className="text-xl font-bold mb-4">Trade Partner</h3>
                    <p className="text-background/60 text-sm mb-8">Designed for established retailers and high-freq labels.</p>
                    <div className="text-4xl font-bold mb-8">$4,500<span className="text-sm text-background/40 font-normal"> / start</span></div>
                    <ul className="space-y-4 mb-12 flex-grow">
                        {['Unlimited Designs', '500 Units MOQ', 'Priority QC Lines', 'Custom Packaging'].map(t => (
                            <li key={t} className="flex items-center gap-3 text-sm text-background/60"><Check size={16} className="text-accent" /> {t}</li>
                        ))}
                    </ul>
                    <button className="btn-primary w-full !bg-white !text-foreground">Scale Business</button>
                </div>

                <div className="bento-card flex flex-col">
                    <h3 className="text-xl font-bold mb-4">Enterprise</h3>
                    <p className="text-muted text-sm mb-8">Optimized for global export houses and chain retailers.</p>
                    <div className="text-4xl font-bold mb-8">Custom<span className="text-sm text-muted font-normal"> / bespoke</span></div>
                    <ul className="space-y-4 mb-12 flex-grow">
                        {['Dedicated Factory Lines', '10,000+ Units', 'Global Logistics Desk', 'Legal Compliance'].map(t => (
                            <li key={t} className="flex items-center gap-3 text-sm text-muted"><Check size={16} className="text-accent" /> {t}</li>
                        ))}
                    </ul>
                    <button className="btn-dark w-full">Contact Sales</button>
                </div>
            </div>
        </div>
    </section>
);

const Testimonials = () => (
    <section className="py-24 bg-background">
        <div className="section-container">
            <div className="mb-20">
                <div className="editorial-label">Testimonials</div>
                <h2 className="text-4xl md:text-6xl font-bold mb-6">Success Stories.</h2>
            </div>

            <div className="grid lg:grid-cols-12 gap-8">
                <div className="lg:col-span-4 bento-card !bg-foreground text-background flex flex-col justify-center items-center text-center p-12">
                    <div className="text-7xl font-bold mb-4">4.9/5</div>
                    <p className="text-background/40 text-sm uppercase tracking-widest mb-8">Trusted by 200+ Partners</p>
                    <div className="flex gap-2 mb-12">
                        {[1, 2, 3, 4, 5].map(i => <Star key={i} size={24} fill="#FF5C00" className="text-accent" />)}
                    </div>
                    <button className="btn-primary w-full">View All Reviews</button>
                </div>

                <div className="lg:col-span-8 grid md:grid-cols-2 gap-8">
                    {[
                        { name: "Sarah Chen", role: "MD, Silk & Saffron", text: "The systematic approach at Pramukh Studio is unmatched in India. Every delivery is consistent." },
                        { name: "Rahul Mehta", role: "Founder, Heritage Drops", text: "Scaling from 100 to 1000 units was seamless with their priority trade partner plan." },
                        { name: "Elena Rossi", role: "Creative Director, Milan Wear", text: "The quality of embroidery and finishing is exactly what European luxury boutiques demand." },
                        { name: "Anil Kapoor", role: "Retailer, Surat Hub", text: "The best B2B partner for ethnic wear. They truly understand wholesale protection logic." }
                    ].map((item, i) => (
                        <div key={i} className="bento-card">
                            <p className="italic text-muted mb-8 italic">"{item.text}"</p>
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center font-bold text-accent">{item.name[0]}</div>
                                <div>
                                    <h4 className="font-bold text-sm">{item.name}</h4>
                                    <p className="text-[10px] text-muted uppercase tracking-widest">{item.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
);

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);
    const questions = [
        { q: "What is your typical production turnaround time?", a: "For trade partners, standard turnaround is 4 to 6 weeks from final design approval to delivery." },
        { q: "Do you offer private labeling services?", a: "Yes, we support full white labeling, including custom tags, woven labels, and branded packaging for your brand." },
        { q: "What is the Minimum Order Quantity (MOQ)?", a: "Our sample plan starts at 50 units for boutiques, while our trade plans are optimized for 500+ units." },
        { q: "Do you handle international shipping?", a: "We have dedicated logistics partners for duty-included shipping to US, UK, Europe, and Middle East hubs." }
    ];

    return (
        <section className="py-24 bg-surface/20">
            <div className="section-container grid md:grid-cols-2 gap-16">
                <div>
                    <div className="editorial-label">Help Center</div>
                    <h2 className="text-4xl md:text-6xl font-bold mb-6">Questions.</h2>
                    <p className="text-muted text-lg">Everything you need to know about our partnership model and production specs.</p>
                </div>
                <div className="space-y-4">
                    {questions.map((item, i) => (
                        <div key={i} className="border-b border-foreground/10 pb-6 cursor-pointer group" onClick={() => setOpenIndex(openIndex === i ? -1 : i)}>
                            <div className="flex justify-between items-center py-4">
                                <h3 className={`text-xl font-bold transition-colors ${openIndex === i ? 'text-accent' : 'group-hover:text-accent'}`}>{item.q}</h3>
                                <ChevronDown className={`transition-transform duration-300 ${openIndex === i ? 'rotate-180 text-accent' : ''}`} />
                            </div>
                            <div className={`overflow-hidden transition-all duration-500 ${openIndex === i ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                                <p className="text-muted leading-relaxed pb-4">{item.a}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Contact = () => (
    <section className="py-24 bg-background">
        <div className="section-container">
            <div className="grid lg:grid-cols-2 gap-16">
                <div>
                    <div className="editorial-label">Contact</div>
                    <h2 className="text-4xl md:text-7xl font-bold mb-8">Let's Talk.</h2>
                    <p className="text-muted text-xl mb-16 max-w-sm">Ready to scale your production? Our manufacturing experts are here to help you build your empire.</p>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="bento-card p-6 border-accent/20">
                            <Mail size={20} className="text-accent mb-4" />
                            <h4 className="text-xs font-bold uppercase tracking-widest text-muted mb-2">Email Us</h4>
                            <p className="text-sm font-bold">trade@iraneya.com</p>
                        </div>
                        <div className="bento-card p-6">
                            <Phone size={20} className="text-accent mb-4" />
                            <h4 className="text-xs font-bold uppercase tracking-widest text-muted mb-2">Call Hub</h4>
                            <p className="text-sm font-bold">+91 79 xxx xxxxx</p>
                        </div>
                    </div>
                </div>

                <div className="bento-card !bg-foreground text-background p-12">
                    <form className="space-y-8" onSubmit={e => e.preventDefault()}>
                        <div className="space-y-4">
                            <label className="text-xs font-bold uppercase tracking-widest opacity-40">Your Name</label>
                            <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-accent" placeholder="milan" />
                        </div>
                        <div className="space-y-4">
                            <label className="text-xs font-bold uppercase tracking-widest opacity-40">Business Email</label>
                            <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-accent" placeholder="milan@example.com" />
                        </div>
                        <div className="grid grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <label className="text-xs font-bold uppercase tracking-widest opacity-40">Order Volume</label>
                                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-accent">
                                    <option className="bg-foreground">50-500 Units</option>
                                    <option className="bg-foreground">500-2000 Units</option>
                                    <option className="bg-foreground">2000+ Units</option>
                                </select>
                            </div>
                            <div className="space-y-4">
                                <label className="text-xs font-bold uppercase tracking-widest opacity-40">Business Type</label>
                                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-accent">
                                    <option className="bg-foreground">Boutique</option>
                                    <option className="bg-foreground">Exporter</option>
                                    <option className="bg-foreground">Private Label</option>
                                </select>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <label className="text-xs font-bold uppercase tracking-widest opacity-40">Your Message</label>
                            <textarea className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-accent min-h-[120px]" placeholder="Tell us about your project..." />
                        </div>
                        <button className="btn-primary w-full py-5 text-lg">Send Trade Inquiry</button>
                    </form>
                </div>
            </div>
        </div>
    </section>
);

const TrustStrip = () => (
    <section className="py-12 bg-white border-y border-foreground/5 overflow-hidden">
        <div className="section-container flex items-center justify-between opacity-30 grayscale gap-12">
            {['VOGUE', 'ELLE', 'GRAZIA', 'HARPER', 'FORBES', 'GQ'].map(l => (
                <span key={l} className="text-2xl font-black italic tracking-tighter">{l}</span>
            ))}
        </div>
    </section>
);

const Home = () => {
    return (
        <main className="selection:bg-accent selection:text-white">
            <Hero />
            <TrustStrip />
            <WhatWeDo />
            <Benefits />
            <SelectedWork />
            <Pricing />
            <Testimonials />
            <FAQ />
            <Contact />
            <footer className="py-20 bg-foreground text-background border-t border-white/5">
                <div className="section-container">
                    <div className="grid md:grid-cols-4 gap-12 mb-20">
                        <div className="col-span-2">
                            <div className="text-2xl font-bold tracking-tighter mb-6">IRANEYA<span className="text-[10px] align-top text-accent">™</span></div>
                            <p className="text-background/40 max-w-sm mb-8 leading-relaxed">
                                Pramukh Studio – Premier manufacturing hub for world-class ethnic wear. Systematic engineering for the textile industry.
                            </p>
                            <div className="flex gap-4">
                                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer"><Instagram size={18} /></div>
                                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer"><Linkedin size={18} /></div>
                                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer"><MessageSquare size={18} /></div>
                            </div>
                        </div>
                        <div>
                            <h5 className="font-bold mb-6 text-sm">Services</h5>
                            <ul className="space-y-4 text-sm text-background/40">
                                <li>Custom Design</li>
                                <li>Bulk Production</li>
                                <li>Export Logistics</li>
                                <li>Fabric Sourcing</li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="font-bold mb-6 text-sm">Company</h5>
                            <ul className="space-y-4 text-sm text-background/40">
                                <li>Our Process</li>
                                <li>B2B Policies</li>
                                <li>Privacy</li>
                                <li>Trade Terms</li>
                            </ul>
                        </div>
                    </div>
                    <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] uppercase tracking-widest text-background/20">
                        <p>© 2026 Pramukh Studio. All rights reserved.</p>
                        <div className="flex gap-8">
                            <span>Terms</span>
                            <span>Privacy</span>
                            <span>Cookies</span>
                        </div>
                    </div>
                </div>
            </footer>
        </main>
    );
};

export default Home;
