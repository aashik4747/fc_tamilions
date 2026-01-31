import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'

// Simplified Layout components if needed, or included in pages
const Footer = () => <footer className="bg-black text-gold border-t border-gray-800 p-6 text-center text-sm uppercase tracking-widest">© 2024 FC TamiLionS</footer>

function App() {
    return (
        <Router>
            <div className="bg-black min-h-screen text-white font-sans selection:bg-gold selection:text-black theme-wrapper">
                <Routes>
                    <Route path="/" element={<Home />} />
                </Routes>
                <Footer />
            </div>
        </Router>
    )
}

export default App
