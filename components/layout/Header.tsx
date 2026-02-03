"use client";

import Link from "next/link";
import { Search, Menu } from "lucide-react";
import { useState } from "react";
import { SearchModal } from "./SearchModal";

export function Header() {
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    return (
        <>
            <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-white/10">
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    {/* Left: Menu & Search */}
                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => setIsSearchOpen(true)}
                            className="p-2 hover:bg-black/5 rounded-full transition-colors"
                        >
                            <Search className="w-5 h-5 text-foreground" />
                        </button>
                        <nav className="hidden md:flex space-x-8">
                            <Link href="/destinations" className="text-xs uppercase tracking-[0.2em] hover:text-primary transition-colors">
                                Collection
                            </Link>
                            <Link href="/experiences" className="text-xs uppercase tracking-[0.2em] hover:text-primary transition-colors">
                                Experiences
                            </Link>
                            <Link href="/journal" className="text-xs uppercase tracking-[0.2em] hover:text-primary transition-colors">
                                Journal
                            </Link>
                            <Link href="/about" className="text-xs uppercase tracking-[0.2em] hover:text-primary transition-colors">
                                About
                            </Link>
                        </nav>
                    </div>

                    {/* Center: Logo */}
                    <Link href="/" className="absolute left-1/2 -translate-x-1/2">
                        <h1 className="font-serif text-2xl tracking-widest font-medium text-foreground">
                            ULTRALUXURYHONEYMOONS
                        </h1>
                    </Link>

                    {/* Right: CTA */}
                    <div className="flex items-center">
                        <Link
                            href="/inquire"
                            className="text-xs tracking-[0.2em] uppercase font-sans font-medium text-foreground px-6 py-3 border border-foreground/20 hover:bg-foreground hover:text-background transition-all duration-300"
                        >
                            Request Invitation
                        </Link>
                    </div>
                </div>
            </header>

            <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
        </>
    );
}
