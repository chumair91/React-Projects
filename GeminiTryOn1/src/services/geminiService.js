const GEMINI_API_KEY = 'AIzaSyAGNehbcfLp8QizO69RXARTCuSKYMUu3WQ'

// Try multiple Gemini models
const MODEL_ENDPOINTS = [
  'gemini-1.5-flash',      // Most reliable for multimodal
  'gemini-1.5-pro',        // Fallback to pro
  'gemini-2.0-flash-exp'   // Experimental
]

export const sendToGemini = async (userImage, clothImage) => {
  const prompt = `Generate an image of the person in the uploaded photo wearing the uploaded denim jacket. Keep the person's original face and hairstyle, and realistically fit the jacket on them. Maintain natural proportions, realistic lighting. Background can remain simple or neutral to highlight the outfit.

IMPORTANT: Return ONLY the generated image as base64-encoded data starting with "iVBORw0KGgo". Do not include any text, explanations, or markdown formatting.`

  let lastError = null

  for (const model of MODEL_ENDPOINTS) {
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`
    
    console.log(`Trying model: ${model}`)
    
    const requestBody = {
      contents: [
        {
          parts: [
            {
              text: prompt
            },
            {
              inline_data: {
                mime_type: "image/jpeg",
                data: userImage.split(',')[1]
              }
            },
            {
              inline_data: {
                mime_type: "image/jpeg", 
                data: clothImage.split(',')[1]
              }
            }
          ]
        }
      ],
      generationConfig: {
        temperature: 0.1, // Lower temperature for more consistent output
        topK: 32,
        topP: 1,
        maxOutputTokens: 1024,
      }
    }

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      })

      console.log(`Response status for ${model}:`, response.status)

      if (!response.ok) {
        const errorText = await response.text()
        lastError = new Error(`Model ${model} failed: ${response.status} - ${errorText}`)
        console.log(`Model ${model} failed, trying next...`)
        continue
      }

      const data = await response.json()
      console.log(`API response from ${model}:`, data)
      
      const candidate = data.candidates?.[0]
      const parts = candidate?.content?.parts

      if (!parts || parts.length === 0) {
        lastError = new Error(`Model ${model} returned empty response`)
        continue
      }

      // --- HANDLE THE BASE64 IMAGE RESPONSE ---
      let base64ImageData = null

      for (const part of parts) {
        // Case 1: Check if part contains inline_data with image
        if (part.inline_data && part.inline_data.data) {
          base64ImageData = part.inline_data.data
          console.log('Found image in inline_data format')
          break
        }

        // Case 2: Check if part contains text with base64 image (your case)
        if (part.text) {
          const text = part.text.trim()
          console.log('Text response from Gemini:', text.substring(0, 200))
          
          // Direct base64 PNG data (starts with iVBORw0KGgo)
          if (text.startsWith('iVBORw0KGgo')) {
            base64ImageData = text
            console.log('Found direct base64 PNG data in text')
            break
          }
          
          // Direct base64 JPEG data (starts with /9j/)
          if (text.startsWith('/9j/')) {
            base64ImageData = text
            console.log('Found direct base64 JPEG data in text')
            break
          }
          
          // Full data URI
          if (text.startsWith('data:image/')) {
            console.log('Found full data URI in text')
            return text // Return directly as it's ready to use
          }

          // Extract base64 from any text response (robust parsing)
          // This handles cases where base64 might be wrapped in other text
          const base64Regex = /(iVBORw0KGgo[A-Za-z0-9+/=]*|\/9j\/[A-Za-z0-9+/=]*)/
          const match = text.match(base64Regex)
          if (match && match[1]) {
            base64ImageData = match[1].replace(/\\/g, '') // Remove any escape characters
            console.log('Extracted base64 data from text response')
            break
          }

          // If text contains markdown code blocks with base64
          if (text.includes('iVBORw0KGgo')) {
            const startIndex = text.indexOf('iVBORw0KGgo')
            const base64Substring = text.substring(startIndex)
            // Take everything until we hit a non-base64 character or end of string
            const base64End = base64Substring.match(/[A-Za-z0-9+/=]*/)[0]
            base64ImageData = 'iVBORw0KGgo' + base64End
            console.log('Extracted base64 from markdown/text wrapper')
            break
          }
        }
      }

      if (base64ImageData) {
        // Clean the base64 data - remove any remaining non-base64 characters
        const cleanBase64 = base64ImageData.replace(/[^A-Za-z0-9+/=]/g, '')
        
        // Determine MIME type based on the base64 signature
        const mimeType = cleanBase64.startsWith('iVBOR') ? 'image/png' : 'image/jpeg'
        
        console.log(`Successfully extracted ${mimeType} image data from ${model}`)
        const dataUri = `data:${mimeType};base64,${cleanBase64}`
        
        // Test if the image data is valid by creating an Image object
        return new Promise((resolve, reject) => {
          const img = new Image()
          img.onload = () => {
            console.log('Generated image is valid, dimensions:', img.width, 'x', img.height)
            resolve(dataUri)
          }
          img.onerror = () => {
            console.error('Generated image data is invalid')
            reject(new Error('Generated image data is corrupted or invalid'))
          }
          img.src = dataUri
        })
      } else {
        // If we got text but couldn't extract image data
        const responseText = parts.find(p => p.text)?.text || 'No text content'
        console.log('Could not extract image data. Full response:', responseText)
        
        // Check for common error messages in the response
        if (responseText.includes('cannot generate images') || 
            responseText.includes('not supported') ||
            responseText.includes('text only')) {
          lastError = new Error('This model does not support image generation')
        } else if (responseText.includes('safety') || responseText.includes('blocked')) {
          lastError = new Error('Content was blocked by safety filters')
        } else {
          lastError = new Error(`Model returned text instead of image: ${responseText.substring(0, 150)}...`)
        }
        continue
      }

    } catch (error) {
      lastError = error
      console.log(`Model ${model} error:`, error.message)
      continue
    }
  }

  // If all models failed
  throw new Error(`Virtual try-on failed. ${lastError?.message}`)
}