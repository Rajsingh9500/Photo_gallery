import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white">
      
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 md:px-10 py-6">
        <h1 className="text-2xl md:text-3xl font-bold tracking-wide">
          Memory<span className="text-gray-400">Thinker</span>
        </h1>

        
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 h-[calc(100vh-96px)]">
        <h2 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
          Memories That <br />
          <span className="text-gray-400">Live Forever</span>
        </h2>

        <p className="max-w-2xl text-base md:text-lg text-gray-300 mb-10">
          Memory Thinker is a beautifully crafted image gallery experience.
          Discover stunning visuals, smooth navigation, and a modern design
          built for simplicity and inspiration.
        </p>

        <button
          onClick={() => navigate('/images')}
          className="px-10 py-3 bg-white text-black rounded-full font-semibold hover:scale-105 transition duration-300"
        >
          View Gallery
        </button>
      </section>

    </div>
  )
}

export default Home