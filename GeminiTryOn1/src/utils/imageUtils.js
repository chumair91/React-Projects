import Resizer from 'react-image-file-resizer'

export const compressAndEncodeImage = (file) => {
  return new Promise((resolve) => {
    Resizer.imageFileResizer(
      file,
      800, // maxWidth
      800, // maxHeight
      'JPEG', // compressFormat
      70, // quality
      0, // rotation
      (uri) => {
        resolve(uri)
      },
      'base64' // outputType
    )
  })
}

export const validateImage = (file) => {
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
  const maxSize = 5 * 1024 * 1024 // 5MB

  if (!validTypes.includes(file.type)) {
    return 'Please upload a valid image (JPEG, PNG, or WebP)'
  }

  if (file.size > maxSize) {
    return 'Image size should be less than 5MB'
  }

  return null
}