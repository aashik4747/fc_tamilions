import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import MissionVision from '../components/MissionVision'
import Founder from '../components/Founder'
import CoachingTeam from '../components/CoachingTeam'
import Academy from '../components/Academy'
import Achievements from '../components/Achievements'
import Offerings from '../components/Offerings'
import Partners from '../components/Partners'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

const Home = () => {
    return (
        <main className="w-full overflow-x-hidden">
            <Navbar />
            <Hero />
            <About />
            <MissionVision />
            <Founder />
            <CoachingTeam />
            <Academy />
            <Achievements />
            <Offerings />
            <Partners />
            <Contact />
            <Footer />
        </main>
    )
}

export default Home
