"use client";

import { Header } from "@/components/layout/Header";
import { SubmitButton } from "./SubmitButton";
import { submitInquiry } from "@/app/actions";
import { useState } from "react";
import { Check } from "lucide-react";

export default function InquirePage() {
    const [isSubmitted, setIsSubmitted] = useState(false);

    async function handleSubmit(formData: FormData) {
        // Appending hidden context is now done in the form or here if needed
        formData.append("property", "General Membership Application");

        await submitInquiry(formData);
        setIsSubmitted(true);
    }

    if (isSubmitted) {
        return (
            <main className="min-h-screen pt-32 pb-24 bg-[#F8F5F2]">
                <Header />
                <div className="container mx-auto px-6 max-w-2xl text-center pt-24 animate-fade-in-up">
                    <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-8">
                        <Check className="w-8 h-8" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-serif mb-6">Application Received</h1>
                    <p className="text-lg text-foreground/70 font-sans leading-relaxed mb-12">
                        Your profile is now with our membership committee.<br />
                        We review applications weekly. Expect a secure correspondence if selected.
                    </p>
                    <button
                        onClick={() => window.location.href = '/'}
                        className="text-xs uppercase tracking-[0.2em] underline hover:text-gray-600 transition-colors"
                    >
                        Return Home
                    </button>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen pt-32 pb-24 bg-[#F8F5F2]">
            <Header />
            <div className="container mx-auto px-6 max-w-2xl">
                <div className="text-center mb-16">
                    <span className="text-xs font-sans uppercase tracking-[0.2em] mb-6 block text-primary">The Application</span>
                    <h1 className="text-5xl md:text-6xl font-serif mb-6">Request Access</h1>
                    <p className="text-lg text-foreground/70 font-sans leading-relaxed">
                        ULTRALUXURYHONEYMOONS is a private community. We accept a limited number of new members each season to ensure our standard of service remains absolute.
                    </p>
                </div>

                <div className="bg-white p-8 md:p-12 shadow-sm border border-gray-100">
                    <form action={handleSubmit} className="space-y-8">

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-xs font-sans uppercase tracking-wider text-gray-500">First Name</label>
                                <input name="firstName" required className="w-full border-b border-gray-200 py-2 outline-none focus:border-black transition-colors font-serif text-xl" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-sans uppercase tracking-wider text-gray-500">Last Name</label>
                                <input name="lastName" required className="w-full border-b border-gray-200 py-2 outline-none focus:border-black transition-colors font-serif text-xl" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-sans uppercase tracking-wider text-gray-500">Private Email</label>
                            <input name="email" type="email" required className="w-full border-b border-gray-200 py-2 outline-none focus:border-black transition-colors font-serif text-xl" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-sans uppercase tracking-wider text-gray-500">Tell us about your travel philosophy</label>
                            <textarea name="vision" rows={4} className="w-full border-b border-gray-200 py-2 outline-none focus:border-black transition-colors font-serif text-xl resize-none" />
                        </div>

                        <div className="pt-8">
                            <SubmitButton />
                        </div>

                        <p className="text-center text-xs text-gray-400 font-sans mt-6">
                            By submitting this application, you acknowledge that membership is not guaranteed.
                        </p>
                    </form>
                </div>
            </div>
        </main>
    );
}
