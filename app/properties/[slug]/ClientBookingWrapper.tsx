"use client";

import { useState } from "react";
import { RequestModal } from "@/components/booking/RequestModal";

export default function ClientBookingWrapper({ propertyTitle }: { propertyTitle: string }) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setIsModalOpen(true)}
                className="w-full bg-primary text-white py-4 text-xs uppercase tracking-[0.2em] hover:bg-primary/90 transition-colors"
            >
                Request Access
            </button>
            <RequestModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                propertyTitle={propertyTitle}
            />
        </>
    );
}
