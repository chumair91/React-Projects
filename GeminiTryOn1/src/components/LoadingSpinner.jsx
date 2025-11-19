import React from 'react'

const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mb-4"></div>
      <p className="text-gray-600">Generating your virtual try-on...</p>
      <p className="text-sm text-gray-500 mt-2">This may take a few moments</p>
    </div>
  )
}

export default LoadingSpinner