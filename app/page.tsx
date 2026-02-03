
import { client } from "@/lib/sanity.client";
import { MOCK_PROPERTIES } from "@/lib/mockData";
import { PropertyCard } from "@/components/property/PropertyCard";
import { Header } from "@/components/layout/Header";

// Force dynamic if fetching from Sanity, or revalidate frequently
export const revalidate = 60;

async function getProperties() {
  const query = `*[_type == "property"]{
    _id,
    title,
    location,
    priceRange,
    mainImage,
    slug
  }`;

  const data = await client.fetch(query).catch(() => []);
  return data.length > 0 ? data : MOCK_PROPERTIES;
}

export default async function Home() {
  const properties = await getProperties();

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/20 z-10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519046904884-53103b34b271?q=80&w=2500&auto=format&fit=crop')] bg-cover bg-center parallax" />

        <div className="relative z-20 text-center text-white p-6 animate-fade-in-up">
          <span className="text-sm font-sans uppercase tracking-[0.3em] mb-4 block opacity-80">The Private Archive</span>
          <h1 className="text-5xl md:text-8xl font-serif mb-8 leading-tight">
            Silence is the<br />New Luxury.
          </h1>
          <p className="max-w-md mx-auto text-lg font-sans opacity-90 mb-12 font-light">
            A curated collection of the world’s most secluded honeymoon estates. No packages. No agents. Just you and the horizon.
          </p>
        </div>
      </section>

      {/* Collection Grid */}
      <section id="collection" className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-primary text-xs font-sans uppercase tracking-[0.2em] mb-2 block">The Collection</span>
              <h2 className="text-4xl md:text-5xl font-serif">Curated Sanctuaries</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {properties.map((property: any) => (
              <PropertyCard key={property._id} property={property} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
