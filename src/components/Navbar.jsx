import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react"; // hamburger icons

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const location = useLocation();

    const menuLinks = [
        { name: "Home", path: "/" },
        { name: "Matches", path: "/matches" },
        { name: "Players", path: "/players" },
        { name: "Top 10", path: "/top" },
        { name: "Feedback", path: "/feedback" },
        { name: "Contact Us", path: "/contact" },
        { name: "Sitemap", path: "/sitemap" }
    ];

    return (
        <nav className="fixed w-full top-0 left-0 bg-white shadow z-50">
            <div className="container mx-auto px-6 flex justify-between items-center py-4">
                {/* Logo */}
                <Link to="/" className="text-2xl font-bold text-earth-500">
                    SoccerVerse
                </Link>

                {/* Desktop Menu */}
                <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
                    {menuLinks.map((link) => (
                        <li key={link.name}>
                            <Link
                                to={link.path}
                                className={`hover:text-earth-500 transition ${location.pathname === link.path ? "text-earth-500 font-semibold" : ""
                                    }`}
                            >
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-gray-700"
                    onClick={() => setOpen(!open)}
                >
                    {open ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {open && (
                <div className="md:hidden bg-white shadow-lg">
                    <ul className="flex flex-col p-6 gap-4 text-gray-700 font-medium">
                        {menuLinks.map((link) => (
                            <li key={link.name}>
                                <Link
                                    to={link.path}
                                    className={`block hover:text-earth-500 transition ${location.pathname === link.path ? "text-earth-500 font-semibold" : ""
                                        }`}
                                    onClick={() => setOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </nav>
    );
}
