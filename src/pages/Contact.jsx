import React from 'react';
import { ArrowUpRight, Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
    return (
        <section className="bg-background pt-40 pb-32 min-h-screen">
            <div className="section-container">
                <header className="mb-24">
                    <span className="editorial-label">Inquiry & Visit</span>
                    <h1 className="text-6xl md:text-9xl mb-8 font-serif italic text-foreground">Contact.</h1>
                    <p className="text-muted text-xl max-w-2xl leading-relaxed">
                        Our facilities in Ahmedabad and Surat are open for trade visits by appointment.
                        Connect with our dispatch and production teams.
                    </p>
                </header>

                <div className="grid lg:grid-cols-3 gap-24">
                    <div className="lg:col-span-2">
                        <form className="space-y-12">
                            <div className="grid md:grid-cols-2 gap-12">
                                <div className="space-y-4">
                                    <label className="text-[10px] uppercase tracking-widest text-muted">Full Name</label>
                                    <input type="text" className="w-full bg-transparent border-b border-foreground/20 py-4 focus:outline-none focus:border-foreground transition-all" />
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] uppercase tracking-widest text-muted">Email Address</label>
                                    <input type="email" className="w-full bg-transparent border-b border-foreground/20 py-4 focus:outline-none focus:border-foreground transition-all" />
                                </div>
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] uppercase tracking-widest text-muted">Company / Brand Name</label>
                                <input type="text" className="w-full bg-transparent border-b border-foreground/20 py-4 focus:outline-none focus:border-foreground transition-all" />
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] uppercase tracking-widest text-muted">Business Nature</label>
                                <select className="w-full bg-transparent border-b border-foreground/20 py-4 focus:outline-none focus:border-foreground transition-all">
                                    <option>Wholesale / Retailer</option>
                                    <option>Exporters</option>
                                    <option>Boutique Owners</option>
                                    <option>Designer Label</option>
                                </select>
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] uppercase tracking-widest text-muted">Your Inquiry</label>
                                <textarea rows={5} className="w-full bg-transparent border-b border-foreground/20 py-4 focus:outline-none focus:border-foreground transition-all resize-none"></textarea>
                            </div>
                            <button className="btn-primary !rounded-none px-16 py-6 group flex items-center gap-4">
                                Send Trade Inquiry
                                <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </form>
                    </div>

                    <div className="space-y-24">
                        <div>
                            <span className="editorial-label text-accent">Headquarters</span>
                            <h3 className="text-3xl mb-4 font-serif">Ahmedabad</h3>
                            <div className="space-y-4 text-muted">
                                <p className="flex items-start gap-4"><MapPin size={18} /> 102, Heritage Plaza, C.G. Road, Ahmedabad</p>
                                <p className="flex items-center gap-4"><Phone size={18} /> +91-XXXXXXXXXX</p>
                                <p className="flex items-center gap-4"><Mail size={18} /> hq@pramukhstudio.com</p>
                            </div>
                        </div>
                        <div>
                            <span className="editorial-label text-accent">Production Unit</span>
                            <h3 className="text-3xl mb-4 font-serif">Surat</h3>
                            <div className="space-y-4 text-muted">
                                <p className="flex items-start gap-4"><MapPin size={18} /> A-Wing, Silk Tower, Ring Road, Surat</p>
                                <p className="flex items-center gap-4"><Phone size={18} /> +91-XXXXXXXXXX</p>
                                <p className="flex items-center gap-4"><Mail size={18} /> production@pramukhstudio.com</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
