import React from 'react'

const Instructions = () => {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
      <h3 className="text-lg font-semibold text-blue-800 mb-4">📸 Photo Guidelines</h3>
      
      <div className="space-y-3">
        <div className="flex items-start">
          <span className="text-blue-500 mr-2">•</span>
          <span className="text-gray-700">Take a <strong>straight-on photo</strong> facing the camera directly</span>
        </div>
        
        <div className="flex items-start">
          <span className="text-blue-500 mr-2">•</span>
          <span className="text-gray-700">Ensure <strong>good lighting</strong> - natural light is best</span>
        </div>
        
        <div className="flex items-start">
          <span className="text-blue-500 mr-2">•</span>
          <span className="text-gray-700">Keep a <strong>neutral background</strong> for best results</span>
        </div>
        
        <div className="flex items-start">
          <span className="text-blue-500 mr-2">•</span>
          <span className="text-gray-700">Make sure your <strong>face is clearly visible</strong> and not covered</span>
        </div>
        
        <div className="flex items-start">
          <span className="text-blue-500 mr-2">•</span>
          <span className="text-gray-700">Avoid filters or heavy editing on your photo</span>
        </div>
      </div>
      
      <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded">
        <p className="text-sm text-yellow-800">
          <strong>Note:</strong> For the clothing image, use a clear product photo on a plain background if possible.
        </p>
      </div>
    </div>
  )
}

export default Instructions