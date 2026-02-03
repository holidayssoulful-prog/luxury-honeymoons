import { client } from "@/lib/sanity.client";
import { MOCK_PROPERTIES } from "@/lib/mockData";
import { PropertyCard } from "@/components/property/PropertyCard";
import Link from "next/link";
import { Header } from "@/components/layout/Header";

export const revalidate = 0; // Dynamic for search params

async function getProperties(filter?: string) {
    let query = `*[_type == "property"]`;

    if (filter === 'price_high') {
        query = `*[_type == "property"] | order(priceRange desc)`;
    } else if (filter === 'price_low') {
        query = `*[_type == "property"] | order(priceRange asc)`;
    }

    // Projection
    query += `{
    _id,
    title,
    location,
    priceRange,
    mainImage,
    slug
  }`;

    const data = await client.fetch(query).catch(() => []);

    // Handing Mock Data Sorting (since GROQ won't run on fallback)
    if (data.length === 0) {
        const mockData = [...MOCK_PROPERTIES];
        if (filter === 'price_high') {
            return mockData.sort((a, b) => {
                // Extract first number from string e.g. "$4,500..." -> 4500
                const priceA = parseInt(a.priceRange.replace(/[^0-9]/g, '').split(' ')[0]) || 0;
                const priceB = parseInt(b.priceRange.replace(/[^0-9]/g, '').split(' ')[0]) || 0;
                return priceB - priceA;
            });
        }
        if (filter === 'price_low') {
            return mockData.sort((a, b) => {
                const priceA = parseInt(a.priceRange.replace(/[^0-9]/g, '').split(' ')[0]) || 0;
                const priceB = parseInt(b.priceRange.replace(/[^0-9]/g, '').split(' ')[0]) || 0;
                return priceA - priceB;
            });
        }
        return mockData;
    }

    return data;
}

// Server Component with SearchParams
export default async function DestinationsPage({ searchParams }: { searchParams: Promise<{ filter?: string }> }) {
    const { filter } = await searchParams;
    const properties = await getProperties(filter);

    return (
        <>
            <Header />
            <main className="min-h-screen pt-32 pb-24">
                <div className="container mx-auto px-6">
                    <div className="max-w-xl mb-16">
                        <h1 className="text-5xl md:text-7xl font-serif mb-6">The Collection</h1>
                        <p className="text-lg text-foreground/70 font-sans leading-relaxed mb-8">
                            A strictly vetted portfolio of the world's most secluded sanctuaries.
                        </p>

                        <div className="flex gap-4">
                            <Link href="/destinations" className={`px-4 py-2 text-xs uppercase tracking-widest border ${!filter ? 'bg-black text-white border-black' : 'border-black/10 text-black/60'} transition-colors`}>
                                All
                            </Link>
                            <Link href="/destinations?filter=price_high" className={`px-4 py-2 text-xs uppercase tracking-widest border ${filter === 'price_high' ? 'bg-black text-white border-black' : 'border-black/10 text-black/60'} transition-colors`}>
                                Highest Price
                            </Link>
                            <Link href="/destinations?filter=price_low" className={`px-4 py-2 text-xs uppercase tracking-widest border ${filter === 'price_low' ? 'bg-black text-white border-black' : 'border-black/10 text-black/60'} transition-colors`}>
                                Lowest Price
                            </Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                        {properties.map((property: any) => (
                            <PropertyCard key={property._id} property={property} />
                        ))}
                    </div>
                </div>
            </main>
        </>
    );
}
