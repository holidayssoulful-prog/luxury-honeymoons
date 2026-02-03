
import { Header } from "@/components/layout/Header";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function JournalPage() {
    const articles = [
        {
            title: "Why Silence is the New Luxury",
            excerpt: "In an age of constant notification, the most expensive commodity is peace. We explore the rise of 'Digital Detox' sanctuaries.",
            image: "https://images.unsplash.com/photo-1544161515-4ae6ce6ca8b8?q=80&w=2500&auto=format&fit=crop",
            date: "October 12, 2025"
        },
        {
            title: "The Death of the Buffet",
            excerpt: "Bespoke dining is shifting from choice to curation. Why the best chefs are now dictating your menu.",
            image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2500&auto=format&fit=crop",
            date: "September 28, 2025"
        },
        {
            title: "Beyond the Overwater Villa",
            excerpt: "Glass floors are yesterday's news. The future of honeymoon architecture is subterranean.",
            image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2500&auto=format&fit=crop",
            date: "August 15, 2025"
        }
    ];

    return (
        <main className="min-h-screen pt-32 pb-24">
            <Header />
            <div className="container mx-auto px-6">
                <span className="text-xs font-sans uppercase tracking-[0.2em] mb-6 block text-primary">The Journal</span>
                <h1 className="text-5xl md:text-7xl font-serif mb-16">Thought Leadership</h1>

                <div className="grid grid-cols-1 gap-16 max-w-4xl">
                    {articles.map((article, i) => (
                        <div key={i} className="group cursor-pointer border-b border-gray-100 pb-16 last:border-0">
                            <div className="relative aspect-[21/9] mb-8 overflow-hidden bg-gray-100">
                                <Image
                                    src={article.image}
                                    alt={article.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                            <div className="flex justify-between items-start gap-8">
                                <div>
                                    <span className="text-xs font-sans uppercase tracking-[0.2em] mb-4 block text-gray-400">{article.date}</span>
                                    <h2 className="text-3xl md:text-4xl font-serif mb-4 group-hover:text-primary transition-colors">{article.title}</h2>
                                    <p className="text-lg text-foreground/70 font-sans leading-relaxed max-w-2xl">
                                        {article.excerpt}
                                    </p>
                                </div>
                                <ArrowUpRight className="w-6 h-6 text-gray-300 group-hover:text-primary transition-colors" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
