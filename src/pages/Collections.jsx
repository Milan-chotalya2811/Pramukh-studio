import React from 'react';
import { motion } from 'framer-motion';

const images = [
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
    "https://images.unsplash.com/photo-1610030469617-3f3bb6f1d69d",
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f",
    "https://images.unsplash.com/photo-1523381210434-271e8be1f52b",
    "https://images.unsplash.com/photo-1506152983158-b4a74a01c721",
    "https://images.unsplash.com/photo-1511499767011-0602626e8321",
    "https://images.unsplash.com/photo-1496217590455-aa63a8350eea",
    "https://images.unsplash.com/photo-1516762689617-e1cffcef479d",
    "https://images.unsplash.com/photo-1537832816519-689ad163238b",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b"
];

const Collections = () => {
    return (
        <section className="bg-background pt-40 pb-32">
            <div className="section-container">
                <header className="mb-24 text-center">
                    <span className="editorial-label">Our Archive</span>
                    <h1 className="text-6xl md:text-9xl mb-8 font-serif italic">Collections.</h1>
                    <p className="text-muted text-xl max-w-2xl mx-auto">
                        A curated showcase of our finest manufacturing output. From S/S 25 exclusives to timeless festive staples.
                    </p>
                </header>

                <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                    {images.map((src, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i % 0.2 }}
                            className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-sm"
                        >
                            <img
                                src={`${src}?auto=format&fit=crop&q=80&w=1200`}
                                alt={`Collection Item ${i}`}
                                className="w-full grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-foreground/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                                <span className="text-background text-[10px] uppercase tracking-widest font-bold border border-background/20 px-4 py-2">View Detail</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-32 text-center">
                    <p className="text-muted mb-8 tracking-widest uppercase text-xs">More than 500+ designs in our physical showroom</p>
                    <button className="btn-primary">Request Full Digital Catalogue</button>
                </div>
            </div>
        </section>
    );
};

export default Collections;
