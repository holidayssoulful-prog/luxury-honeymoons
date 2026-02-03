
import Image from "next/image";
import { urlFor } from "@/lib/sanity.client";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function PropertyHero({ title, location, image }: { title: string, location: string, image: any }) {
    return (
        <div className="relative h-screen w-full overflow-hidden">
            {image && (
                <Image
                    src={image?.asset?.url || urlFor(image).url()}
                    alt={title}
                    fill
                    priority
                    className="object-cover animate-ken-burns"
                />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 text-white">
                <div className="container mx-auto">
                    <span className="block text-xs font-sans uppercase tracking-[0.3em] mb-4 opacity-80">{location}</span>
                    <h1 className="text-5xl md:text-8xl font-serif leading-tight">{title}</h1>
                </div>
            </div>
        </div>
    );
}
