import React, { useState } from 'react'
import { compressAndEncodeImage, validateImage } from '../utils/imageUtils'

const ImageUpload = ({ onImagesUpload, isLoading }) => {
  const [userImage, setUserImage] = useState(null)
  const [clothImage, setClothImage] = useState(null)
  const [errors, setErrors] = useState({ user: '', cloth: '' })

  const handleImageUpload = async (event, type) => {
    const file = event.target.files[0]
    if (!file) return

    const validationError = validateImage(file)
    if (validationError) {
      setErrors(prev => ({ ...prev, [type]: validationError }))
      return
    }

    setErrors(prev => ({ ...prev, [type]: '' }))

    try {
      const compressedImage = await compressAndEncodeImage(file)
      
      if (type === 'user') {
        setUserImage(compressedImage)
      } else {
        setClothImage(compressedImage)
      }
    } catch {
      setErrors(prev => ({ ...prev, [type]: 'Failed to process image' }))
    }
  }

  const handleSubmit = () => {
    if (!userImage || !clothImage) {
      alert('Please upload both images before generating')
      return
    }
    onImagesUpload(userImage, clothImage)
  }

  const clearImage = (type) => {
    if (type === 'user') {
      setUserImage(null)
    } else {
      setClothImage(null)
    }
  }

  return (
    <div className="space-y-6">
      {/* User Image Upload */}
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">👤 Upload Your Photo</h3>
        
        {!userImage ? (
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, 'user')}
              className="hidden"
              id="user-upload"
              disabled={isLoading}
            />
            <label
              htmlFor="user-upload"
              className="cursor-pointer bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition duration-200 inline-block"
            >
              Choose Your Photo
            </label>
            {errors.user && (
              <p className="text-red-500 text-sm mt-2">{errors.user}</p>
            )}
          </div>
        ) : (
          <div className="text-center">
            <div className="relative inline-block">
              <img
                src={userImage}
                alt="Your preview"
                className="max-w-full h-64 object-cover rounded-lg shadow-md"
              />
              <button
                onClick={() => clearImage('user')}
                className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600"
              >
                ×
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Cloth Image Upload */}
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">🧥 Upload Denim Jacket</h3>
        
        {!clothImage ? (
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, 'cloth')}
              className="hidden"
              id="cloth-upload"
              disabled={isLoading}
            />
            <label
              htmlFor="cloth-upload"
              className="cursor-pointer bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition duration-200 inline-block"
            >
              Choose Jacket Photo
            </label>
            {errors.cloth && (
              <p className="text-red-500 text-sm mt-2">{errors.cloth}</p>
            )}
          </div>
        ) : (
          <div className="text-center">
            <div className="relative inline-block">
              <img
                src={clothImage}
                alt="Cloth preview"
                className="max-w-full h-64 object-cover rounded-lg shadow-md"
              />
              <button
                onClick={() => clearImage('cloth')}
                className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600"
              >
                ×
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Generate Button */}
      <div className="text-center">
        <button
          onClick={handleSubmit}
          disabled={!userImage || !clothImage || isLoading}
          className="bg-purple-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition duration-200"
        >
          {isLoading ? 'Generating...' : '✨ Generate Your Look'}
        </button>
      </div>
    </div>
  )
}

export default ImageUpload