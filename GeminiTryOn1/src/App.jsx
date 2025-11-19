import React, { useState } from 'react'
import ImageUpload from './components/ImageUpload'
import Instructions from './components/Instructions'
import Preview from './components/Preview'
import LoadingSpinner from './components/LoadingSpinner'
import { sendToGemini } from './services/geminiService'

function App() {
  const [generatedImage, setGeneratedImage] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [demoMode, setDemoMode] = useState(false)

  const handleImagesUpload = async (userImage, clothImage) => {
    setIsLoading(true)
    setError(null)
    
    try {
      const result = await sendToGemini(userImage, clothImage)
      setGeneratedImage(result)
    } catch (err) {
      setError('Failed to generate image. Please try again.')
      console.error('Generation error:', err)
    } finally {
      setIsLoading(false)
    }
  }
const handleDemoMode = () => {
  setDemoMode(true)
  setGeneratedImage('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+CiAgPGNpcmNsZSBjeD0iMjAwIiBjeT0iMTUwIiByPSI1MCIgZmlsbD0iIzM3NDE1MSIvPgogIDxyZWN0IHg9IjE1MCIgeT0iMjAwIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjE1MCIgZmlsbD0iIzE4NTBhOCIgcng9IjEwIi8+CiAgPHRleHQgeD0iMjAwIiB5PSIzMDAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzM3NDE1MSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+RGVtbyBWaXJ0dWFsIFRyeS1PbiBSZXN1bHQ8L3RleHQ+Cjwvc3ZnPg==')
  setIsLoading(false)
}
  const handleReset = () => {
    setGeneratedImage(null)
    setError(null)
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-purple-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            👗 Virtual Try-On Studio
          </h1>
          <p className="text-lg text-gray-600">
            Upload your photo and a denim jacket to see how it looks on you!
          </p>
        </header>

        {/* Main Content */}
        <main className="space-y-8">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
              <button
                onClick={handleReset}
                className="ml-4 bg-red-500 text-white px-3 py-1 rounded text-sm"
              >
                Try Again
              </button>
            </div>
          )}

          {!generatedImage && !isLoading && (
            <>
              <Instructions />
              <ImageUpload 
                onImagesUpload={handleImagesUpload} 
                isLoading={isLoading}
              />
            </>
          )}

          {isLoading && <LoadingSpinner />}

          {generatedImage && !isLoading && (
            <Preview 
              generatedImage={generatedImage} 
              onReset={handleReset}
            />
          )}
        </main>

        {/* Footer */}
        <footer className="text-center mt-12 text-gray-500 text-sm">
          <p>Powered by Gemini AI • Virtual Try-On Technology</p>
        </footer>
      </div>
    </div>
  )
}

export default App