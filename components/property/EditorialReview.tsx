export function EditorialReview({ note }: { note: string }) {
    if (!note) return null;

    return (
        <div className="py-24 bg-[#F8F5F2] border-y border-[#E6E1DC]">
            <div className="container mx-auto px-6 max-w-4xl text-center">
                <span className="text-primary text-xs font-sans uppercase tracking-[0.2em] mb-6 block">The Honest Review</span>
                <p className="font-serif text-2xl md:text-3xl leading-relaxed text-foreground italic">
                    "{note}"
                </p>
                <div className="mt-8 w-16 h-[1px] bg-primary/30 mx-auto" />
            </div>
        </div>
    );
}
