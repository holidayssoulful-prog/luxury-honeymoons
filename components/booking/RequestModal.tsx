"use client";

import { useState } from "react";
import { X, ArrowRight, Loader2 } from "lucide-react";
import { submitInquiry } from "@/app/actions";

interface RequestModalProps {
    isOpen: boolean;
    onClose: () => void;
    propertyTitle: string;
}

export function RequestModal({ isOpen, onClose, propertyTitle }: RequestModalProps) {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    if (!isOpen) return null;

    async function handleSubmit(formData: FormData) {
        setStatus('loading');
        // Appending hidden context
        formData.append("property", propertyTitle);

        const result = await submitInquiry(formData);

        if (result.success) {
            setStatus('success');
        } else {
            setStatus('error');
        }
    }

    return (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-white w-full max-w-md relative p-8 md:p-12 overflow-hidden">
                <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <X className="w-5 h-5" />
                </button>

                {status === 'success' ? (
                    <div className="text-center py-12 animate-fade-in">
                        <h3 className="font-serif text-3xl mb-4">Request Received.</h3>
                        <p className="text-gray-600 font-sans mb-8">
                            Our team is already reviewing your profile. Expect a secure correspondence within 4 hours.
                        </p>
                        <button onClick={onClose} className="bg-black text-white px-8 py-3 uppercase tracking-widest text-xs">
                            Close
                        </button>
                    </div>
                ) : (
                    <>
                        <span className="text-xs font-sans uppercase tracking-[0.2em] mb-4 block text-gray-400">Inquire Access</span>
                        <h3 className="font-serif text-3xl mb-2">{propertyTitle}</h3>
                        <p className="text-xs text-gray-500 mb-8">This application does not guarantee a reservation.</p>

                        <form action={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <input name="firstName" required placeholder="First Name" className="border-b border-gray-200 py-2 outline-none focus:border-black transition-colors font-serif placeholder:font-sans" />
                                <input name="lastName" required placeholder="Last Name" className="border-b border-gray-200 py-2 outline-none focus:border-black transition-colors font-serif placeholder:font-sans" />
                            </div>
                            <input name="email" type="email" required placeholder="Private Email" className="w-full border-b border-gray-200 py-2 outline-none focus:border-black transition-colors font-serif placeholder:font-sans" />
                            <textarea name="vision" rows={3} placeholder="Tell us about the occasion..." className="w-full border-b border-gray-200 py-2 outline-none focus:border-black transition-colors font-serif placeholder:font-sans resize-none" />

                            <button disabled={status === 'loading'} className="w-full bg-black text-white py-4 flex items-center justify-center gap-2 hover:bg-gray-900 transition-colors disabled:opacity-50">
                                {status === 'loading' ? <Loader2 className="animate-spin w-4 h-4" /> : "Submit Application"}
                                {!status && <ArrowRight className="w-4 h-4" />}
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
}
