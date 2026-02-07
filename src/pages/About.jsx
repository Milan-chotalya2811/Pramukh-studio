import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section className="bg-background pt-40 pb-32">
            <div className="section-container">
                <header className="mb-32 text-center">
                    <span className="editorial-label">Our Story</span>
                    <h1 className="text-6xl md:text-[10vw] leading-[0.8] mb-12 font-serif uppercase tracking-tighter">
                        Architects of <br />
                        <span className="italic">Heritage.</span>
                    </h1>
                </header>

                <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-start mb-24 md:mb-40">
                    <div className="md:sticky md:top-40 space-y-6">
                        <h2 className="text-3xl md:text-5xl mb-8">Pramukh Studio stands at the intersection of tradition and engineering.</h2>
                        <p className="text-muted text-lg md:text-xl leading-relaxed">
                            Founded with a vision to streamline Indian ethnic wear manufacturing, we've spent 15 years perfecting the art of "Surgical Craftsmanship".
                            Every garment is a result of meticulous planning and architectural design.
                        </p>
                    </div>
                    <div className="space-y-12 md:space-y-24">
                        <div className="aspect-[4/5] bg-surface overflow-hidden rounded-sm shadow-xl">
                            <img src="https://images.unsplash.com/photo-1590736704728-f47ec056d59e?auto=format&fit=crop&q=80&w=1200" alt="Process" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
                        </div>
                        <div className="aspect-video bg-surface overflow-hidden rounded-sm shadow-xl">
                            <img src="https://images.unsplash.com/photo-1529634801333-e00c3b54af59?auto=format&fit=crop&q=80&w=1200" alt="Detail" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
                        </div>
                    </div>
                </div>

                <div className="bg-foreground text-background p-24 md:p-40 text-center">
                    <span className="editorial-label text-background/40">The Mission</span>
                    <blockquote className="text-4xl md:text-6xl font-serif italic leading-tight mb-12">
                        "We don't just make clothes; we manufacture trust. Our responsibility is to the retailer's reputation."
                    </blockquote>
                    <p className="text-background/40 uppercase tracking-[0.5em] text-xs">— Founders, Pramukh Studio</p>
                </div>

                <div className="mt-40 grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                        "https://images.unsplash.com/photo-1594236371755-be2361099e09",
                        "https://images.unsplash.com/photo-1558583055-d7ac00b1adca",
                        "https://images.unsplash.com/photo-1524234107056-1c1f48f64ab8",
                        "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3",
                        "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633",
                        "https://images.unsplash.com/photo-1590736704728-f47ec056d59e",
                        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f",
                        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d",
                        "https://images.unsplash.com/photo-1550928431-fe43424fbc11",
                        "https://images.unsplash.com/photo-1469334031218-e382a71b716b",
                        "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb",
                        "https://images.unsplash.com/photo-1610030469617-3f3bb6f1d69d"
                    ].map((src, i) => (
                        <div key={i} className="aspect-[3/4] overflow-hidden bg-surface group">
                            <img src={`${src}?auto=format&fit=crop&q=80&w=800`} alt="Gallery" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
