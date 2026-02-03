
import Image from "next/image";
import { Header } from "@/components/layout/Header";

export default function AboutPage() {
    return (
        <main className="min-h-screen pt-32 pb-24">
            <Header />
            <div className="container mx-auto px-6 max-w-4xl">
                <span className="text-xs font-sans uppercase tracking-[0.2em] mb-6 block text-primary">The Concierge</span>
                <h1 className="text-5xl md:text-6xl font-serif mb-12 leading-tight">
                    "We do not sell travel. We engineer memories."
                </h1>

                <div className="relative aspect-[21/9] mb-16 overflow-hidden bg-gray-100">
                    <Image
                        src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=2500&auto=format&fit=crop"
                        alt="The Private Office"
                        fill
                        className="object-cover"
                    />
                </div>

                <div className="prose prose-lg prose-serif text-foreground/80 max-w-none">
                    <p className="text-xl md:text-2xl leading-relaxed mb-8">
                        ULTRALUXURYHONEYMOONS was born from a frustration with the "Five Star" label. In a world where luxury is commoditized, true exclusivity is about what you <em>cannot</em> find on a search engine.
                    </p>
                    <p className="mb-8">
                        Our membership is capped. Our portfolio is ruthlessly curated. We accept less than 2% of the properties we review. Why? Because your honeymoon is not a vacation. It is a singular life event that demands perfection.
                    </p>
                    <div className="my-12 p-8 bg-[#F8F5F2] border-l-2 border-primary">
                        <h3 className="font-sans text-sm uppercase tracking-[0.2em] mb-4">The Promise</h3>
                        <p className="italic">
                            "If you can book it on Expedia, we don't sell it. If you have seen it on Instagram a thousand times, we avoid it. We look for the silence, the space, and the service that anticipates your breath."
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}
