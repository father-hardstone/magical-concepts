import React from 'react'
import { useNavigate } from 'react-router-dom'

const NotFound: React.FC = () => {
  const navigate = useNavigate()

  return (
    <div className="w-screen min-h-screen bg-[#0e1116] relative overflow-hidden flex items-center justify-center">
      <div className="text-center max-w-4xl mx-auto px-4">
        <h1 className="text-8xl md:text-9xl font-bold text-white mb-6">
          404
        </h1>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Page Not Found
        </h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <button 
          onClick={() => navigate('/')}
          className="bg-[#e3a857] text-[#0e1116] px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#f0bd74] transition-all duration-300 transform hover:scale-105"
        >
          Go Home
        </button>
      </div>
    </div>
  )
}

export default NotFound
