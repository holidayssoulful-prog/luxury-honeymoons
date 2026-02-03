import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/lib/sanity.client";
import { ArrowRight } from "lucide-react";

interface PropertyProps {
    _id: string;
    title: string;
    location: string;
    priceRange: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    mainImage: any;
    slug: { current: string };
}

export function PropertyCard({ property }: { property: PropertyProps }) {
    return (
        <Link href={`/properties/${property.slug.current}`} className="group block">
            <div className="relative aspect-[4/5] mb-6 overflow-hidden bg-gray-100">
                {property.mainImage && (
                    <Image
                        src={property.mainImage?.asset?.url || urlFor(property.mainImage).url()}
                        alt={property.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                )}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
            </div>

            <div className="flex justify-between items-start">
                <div>
                    <p className="text-xs font-sans uppercase tracking-[0.2em] mb-2 text-foreground/60">{property.location}</p>
                    <h3 className="text-2xl font-serif text-foreground mb-1 group-hover:text-primary transition-colors">{property.title}</h3>
                    <p className="text-xs font-sans text-primary mt-2">{property.priceRange}</p>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-x-[-10px] group-hover:translate-x-0">
                    <ArrowRight className="w-5 h-5 text-primary" />
                </div>
            </div>
        </Link>
    );
}
