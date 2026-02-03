import { Check } from "lucide-react";

export function PerksList({ perks }: { perks: string[] }) {
    if (!perks?.length) return null;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
            {perks.map((perk, i) => (
                <div key={i} className="flex items-center gap-3 font-sans text-sm text-foreground/80">
                    <Check className="w-4 h-4 text-primary" />
                    <span className="uppercase tracking-wider">{perk}</span>
                </div>
            ))}
        </div>
    );
}
