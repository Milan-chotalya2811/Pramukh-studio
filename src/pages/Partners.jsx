import React from 'react';
import { motion } from 'framer-motion';

const Partners = () => {
    return (
        <section className="bg-foreground text-background pt-40 pb-32 min-h-screen">
            <div className="section-container">
                <header className="mb-24">
                    <span className="editorial-label text-background/50">Global Expansion</span>
                    <h1 className="text-5xl md:text-9xl mb-8 font-serif leading-none">Trade Partners.</h1>
                    <p className="text-background/60 text-lg md:text-xl max-w-2xl leading-relaxed">
                        We partner with the world's most discerning retailers, boutiques, and fashion houses.
                        Join our exclusive B2B network.
                    </p>
                </header>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-background/10 border border-background/10 mb-24 md:mb-32">
                    {[
                        "Elite Boutiques", "Heritage Stores", "Global Exporters", "Luxury Showrooms",
                        "Fashion Houses", "Design Collectives", "Wholesale Hubs", "Wedding Specialists",
                        "Textile Guilds", "High-Street Labels", "Corporate Chains", "Designer Studios"
                    ].map((partner, i) => (
                        <div key={i} className="bg-foreground p-8 md:p-16 flex items-center justify-center group hover:bg-surface/5 transition-all duration-700 cursor-pointer text-center">
                            <span className="text-lg md:text-2xl font-serif opacity-30 group-hover:opacity-100 group-hover:scale-110 transition-all">{partner}</span>
                        </div>
                    ))}
                </div>

                <div className="grid md:grid-cols-2 gap-16 md:gap-24">
                    <div>
                        <h3 className="text-3xl md:text-4xl mb-8">Why Partner with Us?</h3>
                        <div className="space-y-8 md:space-y-12">
                            {[
                                { t: "Exclusive Designs", d: "Access to collections that are never sold through retail channels." },
                                { t: "Surgical Precision", d: "Manufacturing consistency that exceeds industry standards." },
                                { t: "Dispatch Guarantee", d: "Strict timelines to ensure your inventory is never delayed." }
                            ].map((item, i) => (
                                <div key={i} className="group">
                                    <span className="text-xs text-background/40 italic mb-2 block">0{i + 1} / Benefits</span>
                                    <h4 className="text-xl md:text-2xl mb-2 group-hover:italic transition-all">{item.t}</h4>
                                    <p className="text-background/50 leading-relaxed text-sm md:text-base">{item.d}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-surface/5 p-8 md:p-12 rounded-sm border border-background/5 flex flex-col justify-center text-center">
                        <h2 className="text-4xl md:text-5xl mb-8 italic">Ready to scale?</h2>
                        <p className="text-background/60 mb-8 md:mb-12 max-w-md mx-auto text-sm md:text-base">Apply for a trade account today and get access to our real-time inventory and pricing.</p>
                        <button className="btn-primary !bg-background !text-foreground font-bold hover:!opacity-80 transition-opacity w-full sm:w-auto mx-auto">Submit Trade Application</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Partners;
