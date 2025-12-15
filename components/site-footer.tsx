import React from "react";
import Link from "next/link";
import { Leaf } from "lucide-react";

export function SiteFooter() {
    return (
        <footer className="bg-stone-950 text-stone-400 py-12 border-t border-stone-900">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-6 h-6 bg-emerald-700 rounded flex items-center justify-center text-white">
                                <Leaf size={14} />
                            </div>
                            <span className="text-lg font-bold text-white tracking-tight">GreenLife</span>
                        </div>
                        <p className="max-w-xs leading-relaxed">
                            Empowering individuals to live sustainably through education, community, and conscious choices.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-4">Explore</h4>
                        <ul className="space-y-2">
                            <li><Link href="/#mission" className="hover:text-emerald-500 transition-colors">Our Mission</Link></li>
                            <li><Link href="/gallery" className="hover:text-emerald-500 transition-colors">Gallery</Link></li>
                            <li><Link href="#" className="hover:text-emerald-500 transition-colors">Events</Link></li>
                            <li><Link href="#" className="hover:text-emerald-500 transition-colors">Shop</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-4">Social</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-emerald-500 transition-colors">Instagram</a></li>
                            <li><a href="#" className="hover:text-emerald-500 transition-colors">Twitter</a></li>
                            <li><a href="#" className="hover:text-emerald-500 transition-colors">LinkedIn</a></li>
                        </ul>
                    </div>
                </div>
                <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
                    <p>&copy; 2025 GreenLife Initiative. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white">Privacy Policy</a>
                        <a href="#" className="hover:text-white">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
