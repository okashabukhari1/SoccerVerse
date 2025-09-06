import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [tournaments, setTournaments] = useState([]);
  const [matches, setMatches] = useState([]);
  const [league, setLeague] = useState({ league: "", standings: [] });

  useEffect(() => {
    fetch("/src/data/tournaments.json")
      .then((res) => res.json())
      .then(setTournaments);
  }, []);
  useEffect(() => {
    fetch("/src/data/upcmatches.json")
      .then((res) => res.json())
      .then(setMatches);
  }, []);
  useEffect(() => {
    fetch("/src/data/league.json")
      .then((res) => res.json())
      .then(setLeague);
  }, []);

  return (
    <div className="bg-white text-brand">
      {/* HERO */}
      <section className="relative bg-white h-[100vh] flex items-center overflow-hidden">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center relative z-10">
          {/* LEFT: Text Content */}
          <div className="text-center md:text-left space-y-6">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-gray-900">
              The <span className="text-earth-500">Future</span> of <br /> Football is Here
            </h1>
            <p className="text-gray-600 max-w-md mx-auto md:mx-0">
              Stay updated with live matches, player profiles, top scorers, and upcoming tournaments. SoccerVerse brings the game closer to you.
            </p>
            <div className="flex gap-4 justify-center md:justify-start">
              <button className="bg-earth-500 text-white px-8 py-3 rounded-full font-semibold shadow hover:bg-earth-600 transition">
                Get Started
              </button>
              <button className="border border-earth-500 text-earth-500 px-8 py-3 rounded-full font-semibold hover:bg-earth-500 hover:text-white transition">
                Learn More
              </button>
            </div>
          </div>

          {/* RIGHT: Player Image */}
          <div className="flex justify-center md:justify-end relative">
            <img
              src="/images/hero_image.png"
              alt="Football Player"
              className="max-h-[500px] object-contain drop-shadow-2xl relative z-10"
            />
          </div>
        </div>

        {/* Background Text */}
        <h1 className="absolute text-[6rem] md:text-[10rem] lg:text-[14rem] font-extrabold text-gray-900/10 z-0 select-none tracking-widest w-full text-center">
          FOOTBALL
        </h1>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0 h-[40%] bg-earth-500 clip-path-wave z-0"></div>
      </section>


      {/* UPCOMING MATCHES */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-heading mb-8">Upcoming Matches</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {matches.map((match) => (
              <div
                key={match.id}
                className="bg-white rounded-xl shadow-md border p-6 flex flex-col items-center hover:shadow-xl transition"
              >
                {/* League */}
                <p className="text-sm text-gray-500 mb-4">{match.league}</p>

                {/* Teams */}
                <div className="flex items-center justify-between w-full px-4">
                  {/* Home Team */}
                  <div className="flex flex-col items-center">
                    <img
                      src={match.homeTeam.logo}
                      alt={match.homeTeam.name}
                      className="h-12 w-12 rounded-full border mb-2"
                    />
                    <span className="text-sm font-medium text-gray-700">
                      {match.homeTeam.name}
                    </span>
                  </div>

                  {/* Match Info */}
                  <div className="text-center">
                    <p className="text-lg font-bold text-brand">
                      {new Date(match.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric"
                      })}
                    </p>
                    <p className="text-sm text-gray-500">{match.stadium}</p>
                    <p className="mt-2 text-earth-500 font-heading text-xl">VS</p>
                  </div>

                  {/* Away Team */}
                  <div className="flex flex-col items-center">
                    <img
                      src={match.awayTeam.logo}
                      alt={match.awayTeam.name}
                      className="h-12 w-12 rounded-full border mb-2"
                    />
                    <span className="text-sm font-medium text-gray-700">
                      {match.awayTeam.name}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* LEAGUE TABLE */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-heading mb-8">League Table</h2>

          <div className="bg-white rounded-xl shadow-md border p-6">
            <h3 className="text-lg font-semibold mb-4">{league.league}</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-left">
                    <th className="py-2 px-3">#</th>
                    <th className="py-2 px-3">Team</th>
                    <th className="py-2 px-3">P</th>
                    <th className="py-2 px-3">W</th>
                    <th className="py-2 px-3">D</th>
                    <th className="py-2 px-3">L</th>
                    <th className="py-2 px-3">Pts</th>
                  </tr>
                </thead>
                <tbody>
                  {league.standings.map((row) => (
                    <tr
                      key={row.pos}
                      className="border-b last:border-0 hover:bg-gray-50"
                    >
                      <td className="py-2 px-3">{row.pos}</td>
                      <td className="py-2 px-3 font-medium">{row.team}</td>
                      <td className="py-2 px-3">{row.p}</td>
                      <td className="py-2 px-3">{row.w}</td>
                      <td className="py-2 px-3">{row.d}</td>
                      <td className="py-2 px-3">{row.l}</td>
                      <td className="py-2 px-3 font-bold text-earth-500">
                        {row.pts}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>


      {/* UPCOMING TOURNAMENTS */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-heading mb-8">Upcoming Tournaments</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {tournaments.map((t) => (
              <div
                key={t.id}
                className="bg-white border rounded-xl p-6 text-center shadow hover:shadow-lg transition"
              >
                <img
                  src={t.logo}
                  alt={t.name}
                  className="h-16 w-16 mx-auto mb-4 rounded-full object-contain"
                />
                <p className="font-semibold text-gray-800">{t.name}</p>
                <p className="text-sm text-gray-600 mt-2">{t.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-16 container mx-auto px-6 text-center">
        <img
          src="/images/SoccerVerse.jpg"
          alt="SoccerVerse"
          className="mx-auto mb-6 rounded"
        />
        <h2 className="text-2xl font-heading mb-4">About SoccerVerse</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          SoccerVerse is the digital hub for soccer fans. Stay updated with
          schedules, player profiles, top scorers, tournaments, and live match
          updates.
        </p>
        <Link
          to="/about"
          className="mt-6 inline-block bg-earth-500 text-brand px-6 py-3 rounded-full font-semibold shadow hover:bg-earth-600 transition"
        >
          Learn More
        </Link>
      </section>
    </div>
  );
}
