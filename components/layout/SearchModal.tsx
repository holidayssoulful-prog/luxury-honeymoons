"use client";

import { useState, useEffect } from "react";
import { X, Search, ArrowRight } from "lucide-react";
import Link from "next/link";
import { client, urlFor } from "@/lib/sanity.client";
import Image from "next/image";

interface SearchModalProps {
    isOpen: boolean;
    onClose: () => void;
}

// Minimal type for search results
interface PropertyResult {
    _id: string;
    title: string;
    slug: { current: string };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    mainImage: any;
    location: string;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<PropertyResult[]>([]);
    const [loading, setLoading] = useState(false);

    // Debounced search effect
    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            if (query.trim().length > 2) {
                setLoading(true);
                // GROQ Query for title match
                const searchQuery = `*[_type == "property" && title match "${query}*"]{
            _id,
            title,
            slug,
            mainImage,
            location
        }`;
                const data = await client.fetch(searchQuery).catch(() => []);
                setResults(data);
                setLoading(false);
            } else {
                setResults([]);
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [query]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-start justify-center pt-24 px-4 bg-black/60 backdrop-blur-md">
            <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 transition-colors"
            >
                <X className="w-6 h-6 text-white" />
            </button>

            <div className="w-full max-w-2xl bg-white rounded-lg overflow-hidden shadow-2xl">
                <div className="flex items-center p-6 border-b border-gray-100">
                    <Search className="w-6 h-6 text-gray-400 mr-4" />
                    <input
                        type="text"
                        placeholder="Search properties (e.g. Amangiri)..."
                        className="flex-1 text-xl outline-none font-serif placeholder:font-sans placeholder:text-gray-300"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        autoFocus
                    />
                </div>

                <div className="max-h-[60vh] overflow-y-auto">
                    {loading && (
                        <div className="p-8 text-center text-gray-400 font-sans text-sm">Searching...</div>
                    )}

                    {!loading && query.length > 2 && results.length === 0 && (
                        <div className="p-8 text-center text-gray-400 font-sans text-sm">No results found.</div>
                    )}

                    {results.map((result) => (
                        <Link
                            key={result._id}
                            href={`/properties/${result.slug.current}`}
                            onClick={onClose}
                            className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0"
                        >
                            <div className="relative w-16 h-12 bg-gray-200 overflow-hidden">
                                {result.mainImage && (
                                    <Image
                                        src={result.mainImage.asset?.url || urlFor(result.mainImage).url()}
                                        alt={result.title}
                                        fill
                                        className="object-cover"
                                    />
                                )}
                            </div>
                            <div className="flex-1">
                                <h4 className="font-serif text-lg">{result.title}</h4>
                                <p className="text-xs font-sans text-gray-500 uppercase tracking-wider">{result.location}</p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-gray-300" />
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
