
import { client } from "@/lib/sanity.client";
import { MOCK_PROPERTIES } from "@/lib/mockData";
import { PropertyHero } from "@/components/property/PropertyHero";
import { EditorialReview } from "@/components/property/EditorialReview";
import { PerksList } from "@/components/property/PerksList";
import { Header } from "@/components/layout/Header";
import { RequestModal } from "@/components/booking/RequestModal";
import { notFound } from "next/navigation";
import ClientBookingWrapper from "./ClientBookingWrapper";

export const revalidate = 60; // ISR

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function getProperty(slug: string) {
    const query = `*[_type == "property" && slug.current == "${slug}"][0]`;
    const data = await client.fetch(query).catch(() => null);

    if (!data) {
        return MOCK_PROPERTIES.find(p => p.slug.current === slug) || null;
    }
    return data;
}

export default async function PropertyPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const property = await getProperty(slug);

    if (!property) {
        notFound();
    }

    return (
        <main>
            <Header />
            <PropertyHero
                title={property.title}
                location={property.location}
                image={property.mainImage}
            />

            <EditorialReview note={property.editorialNote} />

            <section className="py-24 px-6 container mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
                <div>
                    <span className="text-xs font-sans uppercase tracking-[0.2em] mb-6 block text-gray-400">The Experience</span>
                    <div className="prose prose-lg prose-serif text-foreground/80">
                        {/* Fallback description if block content missing */}
                        <p>
                            An sanctuary crafted for those who seek the extraordinary. Every element of this estate has been curated to ensure absolute privacy and immersion in the natural world.
                        </p>
                    </div>
                </div>
                <div>
                    <span className="text-xs font-sans uppercase tracking-[0.2em] mb-6 block text-gray-400">Signatures</span>
                    <PerksList perks={property.perks} />

                    <div className="mt-12 p-8 bg-gray-50 border border-gray-100 text-center">
                        <p className="font-serif text-2xl mb-2">{property.priceRange}</p>
                        <p className="text-xs text-gray-400 uppercase tracking-widest mb-6">Per Night / Inclusive</p>
                        <ClientBookingWrapper propertyTitle={property.title} />
                    </div>
                </div>
            </section>
        </main>
    );
}
