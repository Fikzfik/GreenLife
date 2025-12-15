"use client";

import React from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FocusCards } from "@/components/ui/focus-cards";

export default function GalleryPage() {
    const cards = [
        {
            title: "Deep Forest Exploration",
            src: "/gallery-forest.png",
        },
        {
            title: "Valley Ecosystems",
            src: "/gallery-valley.png",
        },
        {
            title: "Pristine Waters",
            src: "/gallery-river.png",
        },
        {
            title: "Clean Energy Future",
            src: "/gallery-solar.png",
        },
        {
            title: "The Path Less Traveled",
            src: "/gallery-path.png",
        },
        {
            title: "Community in Action",
            src: "/gallery-community.png",
        },
    ];

    return (
        <div className="min-h-screen bg-stone-50 font-sans selection:bg-emerald-200 selection:text-emerald-900">
            <SiteHeader />
            <main className="pt-24 pb-20">
                <div className="container mx-auto px-6 mb-12 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">Nature's Gallery</h1>
                    <p className="text-stone-600 max-w-2xl mx-auto">
                        Explore the breathtaking beauty of our planet and the communities working to protect it.
                    </p>
                </div>
                <FocusCards cards={cards} />
            </main>
            <SiteFooter />
        </div>
    );
}
