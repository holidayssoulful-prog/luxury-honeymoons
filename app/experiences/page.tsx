
import { Header } from "@/components/layout/Header";
import Image from "next/image";

export default function ExperiencesPage() {
    const experiences = [
        {
            title: "Private Sandbank Dinner",
            description: "A culinary journey on your own vanishing island. Accessible only by boat.",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2500&auto=format&fit=crop"
        },
        {
            title: "Midnight Submarine Expedition",
            description: "Explore the deep reef bioluminescence in a private submersible.",
            image: "https://images.unsplash.com/photo-1551244072-5d12893278ab?q=80&w=2500&auto=format&fit=crop"
        },
        {
            title: "Desert Stargazing",
            description: "Astronomer-guided tour of the cosmos from your private dune.",
            image: "https://images.unsplash.com/photo-1502657877623-f66bf489d236?q=80&w=2500&auto=format&fit=crop"
        }
    ];

    return (
        <main className="min-h-screen pt-32 pb-24">
            <Header />
            <div className="container mx-auto px-6">
                <h1 className="text-5xl md:text-7xl font-serif mb-16">Curated Moments</h1>

                <div className="space-y-32">
                    {experiences.map((exp, i) => (
                        <div key={i} className={`flex flex-col md:flex-row gap-12 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                            <div className="w-full md:w-3/5 aspect-[16/9] relative bg-gray-100 overflow-hidden">
                                <Image
                                    src={exp.image}
                                    alt={exp.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="w-full md:w-2/5">
                                <span className="text-xs font-sans uppercase tracking-[0.2em] mb-4 block text-primary">0{i + 1}</span>
                                <h2 className="text-3xl md:text-4xl font-serif mb-6">{exp.title}</h2>
                                <p className="text-lg text-foreground/70 font-sans leading-relaxed">
                                    {exp.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
