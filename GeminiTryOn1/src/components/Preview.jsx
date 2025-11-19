import React from 'react'

const Preview = ({ generatedImage, onReset }) => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-200 text-center">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">🎉 Your Virtual Try-On Result</h2>
      
      <div className="mb-6">
        <img
          src={generatedImage}
          alt="Generated virtual try-on"
          className="max-w-full h-auto rounded-lg shadow-md mx-auto max-h-96 object-contain"
        />
      </div>
      
      <div className="space-y-4">
        <button
          onClick={onReset}
          className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition duration-200 mr-4"
        >
          Try Another Combination
        </button>
        
        <a
          href={generatedImage}
          download="virtual-try-on-result.jpg"
          className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition duration-200"
        >
          Download Result
        </a>
      </div>
    </div>
  )
}

export default Preview