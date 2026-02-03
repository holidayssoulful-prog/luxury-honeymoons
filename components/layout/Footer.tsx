
import Link from "next/link";
import { Instagram, Twitter } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-black text-white py-24">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="font-serif text-3xl mb-8">ULTRALUXURYHONEYMOONS</h3>
                        <p className="max-w-md text-white/60 font-sans font-light leading-relaxed">
                            Curating the world's most secluded escapes for the discerning few.
                            Silence, space, and service since 2025.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-sans text-xs uppercase tracking-[0.2em] mb-6 text-white/40">Sitemap</h4>
                        <ul className="space-y-4 font-sans text-sm text-white/80">
                            <li><Link href="/destinations" className="hover:text-white transition-colors">Collection</Link></li>
                            <li><Link href="/experiences" className="hover:text-white transition-colors">Experiences</Link></li>
                            <li><Link href="/journal" className="hover:text-white transition-colors">Journal</Link></li>
                            <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-sans text-xs uppercase tracking-[0.2em] mb-6 text-white/40">Application</h4>
                        <ul className="space-y-4 font-sans text-sm text-white/80">
                            <li><Link href="/inquire" className="hover:text-white transition-colors">Request Access</Link></li>
                            <li><span className="opacity-50">Member Login</span></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-xs font-sans text-white/40 tracking-wider">© 2026 ULTRALUXURYHONEYMOONS.</p>

                    <div className="flex gap-6">
                        <Instagram className="w-5 h-5 text-white/60 hover:text-white transition-colors cursor-pointer" />
                        <Twitter className="w-5 h-5 text-white/60 hover:text-white transition-colors cursor-pointer" />
                    </div>
                </div>
            </div>
        </footer>
    );
}
