import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-earth-500 text-black py-12">
            <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">

                {/* Logo & About */}
                <div>
                    <h2 className="text-2xl font-heading mb-4">
                        SoccerVerse
                    </h2>
                    <p className="text-sm">
                        The ultimate hub for soccer lovers. Stay updated with matches,
                        players, and top scorers — all in one place.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold mb-4">
                        Quick Links
                    </h3>
                    <ul className="space-y-2 text-sm">
                        <li><Link to="/matches" className="hover:text-white transition">Matches</Link></li>
                        <li><Link to="/players" className="hover:text-white transition">Players</Link></li>
                        <li><Link to="/top" className="hover:text-white transition">Top 10</Link></li>
                        <li><Link to="/feedback" className="hover:text-white transition">Feedback</Link></li>
                        <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
                    </ul>
                </div>

                {/* Social Media */}
                <div>
                    <h3 className="text-lg font-semibold mb-4">
                        Follow Us
                    </h3>
                    <div className="flex gap-4 text-2xl">
                        <a href="#" className="hover:text-white transition"><FaFacebookF /></a>
                        <a href="#" className="hover:text-white transition"><FaTwitter /></a>
                        <a href="#" className="hover:text-white transition"><FaInstagram /></a>
                        <a href="#" className="hover:text-white transition"><FaYoutube /></a>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-black/20 mt-10 pt-6 text-center text-sm text-cream-400">
                © {new Date().getFullYear()} SoccerVerse. All rights reserved.
            </div>
        </footer>
    );
}
