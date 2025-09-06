import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Navbar from "./components/Navbar";
import Home from './pages/Home'
import Matches from './pages/Matches'
import Players from './pages/Players'
import TopTen from './pages/TopTen'
import Feedback from './pages/Feedback'
import Contact from './pages/Contact'
import Sitemap from './pages/Sitemap'
import Footer from "./components/Footer";

export default function App(){
  return (
    <div className="min-h-screen">
      <div>
      <Navbar />
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/matches" element={<Matches/>} />
          <Route path="/players" element={<Players/>} />
          <Route path="/top" element={<TopTen/>} />
          <Route path="/feedback" element={<Feedback/>} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="/sitemap" element={<Sitemap/>} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}
