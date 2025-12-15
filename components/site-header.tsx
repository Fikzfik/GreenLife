"use client";

import React from "react";
import Link from "next/link";
import { Leaf, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-stone-50/80 backdrop-blur-md border-b border-stone-200">
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-emerald-700 rounded-lg flex items-center justify-center text-white">
                        <Leaf size={18} />
                    </div>
                    <span className="text-xl font-bold text-stone-900 tracking-tight">GreenLife</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <Link href="/#mission" className="text-stone-600 hover:text-emerald-700 transition-colors font-medium">Mission</Link>
                    <Link href="/#lifestyle" className="text-stone-600 hover:text-emerald-700 transition-colors font-medium">Lifestyle</Link>
                    <Link href="/gallery" className="text-stone-600 hover:text-emerald-700 transition-colors font-medium">Gallery</Link>
                    <Button className="bg-emerald-800 hover:bg-emerald-900 text-white rounded-full px-6">
                        Join Movement
                    </Button>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden text-stone-900" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full bg-stone-50 border-b border-stone-200 p-6 flex flex-col gap-4 shadow-lg">
                    <Link href="/#mission" className="text-stone-900 font-medium py-2">Mission</Link>
                    <Link href="/#lifestyle" className="text-stone-900 font-medium py-2">Lifestyle</Link>
                    <Link href="/gallery" className="text-stone-900 font-medium py-2">Gallery</Link>
                    <Button className="w-full bg-emerald-800 text-white">Join Movement</Button>
                </div>
            )}
        </nav>
    );
}
