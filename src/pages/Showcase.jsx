import React from 'react';

const videos = [
    { title: "Production Lifecycle", id: "7T0G_Dlv0vY" },
    { title: "S/S 25 Runway", id: "98e-p6vW-Vw" },
    { title: "Artisan Spotlight", id: "V6v-6-6-6-6" }, // Placeholder for variety
    { title: "Showroom Tour", id: "dQw4w9WgXcQ" },
    { title: "Logistics Excellence", id: "dQw4w9WgXcQ" },
    { title: "Brand Identity", id: "dQw4w9WgXcQ" }
];

const Showcase = () => {
    return (
        <section className="bg-foreground text-background pt-40 pb-32 min-h-screen overflow-hidden">
            <div className="section-container">
                <header className="mb-24 text-center">
                    <span className="editorial-label text-background/50">Motion Gallery</span>
                    <h1 className="text-6xl md:text-[10vw] mb-12 font-serif uppercase leading-none tracking-tighter">
                        Showcase <br />
                        <span className="italic pl-[10vw]">In Motion.</span>
                    </h1>
                </header>

                <div className="grid md:grid-cols-2 gap-12">
                    {videos.map((video, i) => (
                        <div key={i} className="group relative">
                            <div className="aspect-video bg-background/10 rounded-sm overflow-hidden border border-background/5 shadow-2xl relative">
                                <iframe
                                    className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100"
                                    src={`https://www.youtube.com/embed/${video.id}?autoplay=0&mute=1`}
                                    title={video.title}
                                    frameBorder="0"
                                    allowFullScreen
                                ></iframe>
                                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-foreground via-transparent to-transparent opacity-60" />
                                <div className="absolute bottom-8 left-8">
                                    <span className="text-xs uppercase tracking-widest text-background/40 block mb-2">0{i + 1} / Film</span>
                                    <h3 className="text-3xl font-serif italic">{video.title}</h3>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-40 text-center">
                    <h2 className="text-4xl md:text-6xl font-serif mb-12">Experience the <span className="italic">Texture</span> of IRANEYA™</h2>
                    <p className="text-background/40 max-w-xl mx-auto mb-16 italic">High-definition production clips, BTS content, and seasonal launches available on our official portal.</p>
                    <button className="btn-secondary !text-background border-background/20 hover:bg-background hover:text-foreground">Visit YouTube Channel</button>
                </div>
            </div>
        </section>
    );
};

export default Showcase;
