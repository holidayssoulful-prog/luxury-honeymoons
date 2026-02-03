"use client";

import { useFormStatus } from "react-dom";
import { ArrowRight, Loader2 } from "lucide-react";

export function SubmitButton() {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            disabled={pending}
            className="w-full bg-black text-white py-4 text-xs uppercase tracking-[0.2em] hover:bg-gray-900 transition-colors flex items-center justify-center gap-3 disabled:opacity-50"
        >
            {pending ? <Loader2 className="animate-spin w-4 h-4" /> : "Submit Application"}
            {!pending && <ArrowRight className="w-4 h-4" />}
        </button>
    );
}
