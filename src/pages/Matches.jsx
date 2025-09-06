import React, { useEffect, useState } from "react";

export default function Matches() {
    const [matches, setMatches] = useState(null);
    const [selectedMatch, setSelectedMatch] = useState(null);

    useEffect(() => {
        fetch("/src/data/matches.json")
            .then((res) => res.json())
            .then(setMatches);
    }, []);

    if (!matches) return <p className="text-center py-12">Loading matches...</p>;

    return (
        <div className="container mx-auto px-6 py-12 mt-10">
            {/* UPCOMING MATCHES */}
            <section className="mb-16">
                <h2 className="text-3xl font-heading mb-8">Upcoming Matches</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {matches.upcoming.map((match) => (
                        <div
                            key={match.id}
                            onClick={() => setSelectedMatch(match)}
                            className="cursor-pointer bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition transform hover:-translate-y-1"
                        >
                            <p className="inline-block text-xs font-semibold text-white bg-earth-500 px-3 py-1 rounded-full mb-4">
                                {match.league}
                            </p>
                            <div className="flex items-center justify-between">
                                <TeamCard team={match.homeTeam} />
                                <div className="text-center">
                                    <p className="font-bold text-lg text-brand">{match.date}</p>
                                    <p className="text-xs text-gray-500">{match.stadium}</p>
                                    <p className="mt-3 text-earth-600 font-heading text-2xl">VS</p>
                                </div>
                                <TeamCard team={match.awayTeam} />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* PAST MATCHES */}
            <section>
                <h2 className="text-3xl font-heading mb-8">Past Matches</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {matches.past.map((match) => (
                        <div
                            key={match.id}
                            onClick={() => setSelectedMatch(match)}
                            className="cursor-pointer bg-white rounded-2xl shadow border border-gray-200 p-6 hover:shadow-md transition"
                        >
                            <p className="inline-block text-xs font-semibold text-white bg-gray-700 px-3 py-1 rounded-full mb-4">
                                {match.league}
                            </p>
                            <div className="flex items-center justify-between">
                                <TeamCard team={match.homeTeam} />
                                <div className="text-center">
                                    <p className="font-bold text-lg text-brand">{match.date}</p>
                                    <p className="text-xs text-gray-500">{match.stadium}</p>
                                    <p className="mt-2 font-heading text-2xl text-earth-600">
                                        {match.score}
                                    </p>
                                </div>
                                <TeamCard team={match.awayTeam} />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* MODAL */}
            {selectedMatch && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl shadow-lg w-full max-w-2xl p-8 relative">
                        {/* Close Button */}
                        <button
                            onClick={() => setSelectedMatch(null)}
                            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                        >
                            ✕
                        </button>

                        {/* Header */}
                        <h2 className="text-2xl font-heading mb-4 text-center">
                            {selectedMatch.league}
                        </h2>
                        <p className="text-center text-gray-500 mb-6">
                            {selectedMatch.date} • {selectedMatch.stadium}
                        </p>

                        {/* Teams */}
                        <div className="flex justify-between items-center mb-6">
                            <TeamCard team={selectedMatch.homeTeam} big />
                            <div className="text-center font-heading text-xl text-earth-600">
                                {selectedMatch.score ? selectedMatch.score : "VS"}
                            </div>
                            <TeamCard team={selectedMatch.awayTeam} big />
                        </div>

                        {/* Extra Info */}
                        <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-700">
                            <div>
                                <h3 className="font-semibold mb-2">Match Stats</h3>
                                <ul className="list-disc list-inside">
                                    <li>Possession: 55% - 45%</li>
                                    <li>Shots on Target: 7 - 5</li>
                                    <li>Corners: 6 - 3</li>
                                    <li>Fouls: 10 - 8</li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-semibold mb-2">Lineups</h3>
                                <p className="text-xs">⚽ Coming Soon</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

/* Reusable Team Card Component */
function TeamCard({ team, big }) {
    return (
        <div className="flex flex-col items-center">
            <div
                className={`${big ? "h-20 w-20" : "h-16 w-16"
                    } rounded-full border-2 border-gray-300 shadow-md flex items-center justify-center bg-white mb-2`}
            >
                <img
                    src={team.logo}
                    alt={team.name}
                    className={`${big ? "h-16 w-16" : "h-12 w-12"} object-contain`}
                />
            </div>
            <span
                className={`font-medium ${big ? "text-base" : "text-sm"} text-gray-800`}
            >
                {team.name}
            </span>
        </div>
    );
}
