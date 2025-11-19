import 'dotenv/config';
import express from "express";
import multer from "multer";
import axios from "axios";
import cors from "cors";

const app = express();
app.use(cors());

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
  }
});

// Connection test route
app.get("/ping", (req, res) => {
  console.log("Frontend connected!");
  res.send("pong");
});

// Image processing route for LightX API
app.post("/tryon", upload.fields([
  { name: "personImage", maxCount: 1 },
  { name: "clothImage", maxCount: 1 }
]), async (req, res) => {
  try {
    console.log("Received image upload. Processing with LightX API...");

    // Use your direct image URLs
    const personImageUrl = process.env.PERSON_IMAGE_URL
    const clothImageUrl = process.env.CLOTH_IMAGE_URL // Replace with your actual cloth image URL

    const API_KEY = process.env.LIGHTX_API_KEY;

    if (!API_KEY) {
      return res.status(500).json({
        error: "MISSING_API_KEY",
        message: "Please set LIGHTX_API_KEY in your .env file"
      });
    }

    console.log("Step 1: Sending request to LightX Virtual Try-On API...");

    // Step 1: Initiate the virtual try-on
    const lightXResponse = await axios.post(
      'https://api.lightxeditor.com/external/api/v2/aivirtualtryon',
      {
        imageUrl: personImageUrl,
        styleImageUrl: clothImageUrl
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': API_KEY
        },
        timeout: 30000
      }
    );

    console.log("LightX API Initial Response:", lightXResponse.data);

    if (!lightXResponse.data.body || !lightXResponse.data.body.orderId) {
      return res.status(500).json({ 
        error: "NO_ORDER_ID_RECEIVED", 
        details: lightXResponse.data 
      });
    }

    const orderId = lightXResponse.data.body.orderId;
    const maxRetries = lightXResponse.data.body.maxRetriesAllowed || 10;
    const avgResponseTime = lightXResponse.data.body.avgResponseTimeInSec || 25;

    console.log(`Order ID: ${orderId}, Max retries: ${maxRetries}, Avg time: ${avgResponseTime}s`);

    // Step 2: Poll for the result using Order Status API
    let result = null;
    let attempts = 0;

    while (attempts < maxRetries) {
      attempts++;
      console.log(`Polling attempt ${attempts}/${maxRetries}...`);

      // Wait before polling
      await new Promise(resolve => setTimeout(resolve, avgResponseTime * 1000));

      try {
        console.log(`Step 2: Checking order status for: ${orderId}`);
        
        const statusResponse = await axios.post(
          'https://api.lightxeditor.com/external/api/v1/order-status/',
          {
            orderId: orderId
          },
          {
            headers: {
              'Content-Type': 'application/json',
              'x-api-key': API_KEY
            },
            timeout: 10000
          }
        );

        console.log(`Order Status Response:`, statusResponse.data);

        const status = statusResponse.data.body?.status;
        const outputUrl = statusResponse.data.body?.output;
        
        // FIXED: Check for 'active' status AND output URL
        if ((status === 'completed' || status === 'active') && outputUrl) {
          result = statusResponse.data.body;
          console.log("Processing completed with output URL!");
          break;
        } else if (status === 'failed') {
          throw new Error(`Processing failed: ${statusResponse.data.body.message}`);
        } else if (status === 'init' || status === 'processing') {
          console.log(`Status: ${status}, waiting...`);
        } else if (status === 'active' && !outputUrl) {
          console.log(`Status: active but no output yet, waiting...`);
        } else {
          console.log(`Status: ${status}, waiting...`);
        }

      } catch (pollError) {
        console.log(`Polling attempt ${attempts} failed:`, pollError.response?.data || pollError.message);
        
        if (pollError.response?.status === 403) {
          throw new Error('Invalid API Key');
        }
      }
    }

    if (!result) {
      throw new Error(`Max polling attempts reached. Order may still be processing.`);
    }

    // Step 3: Get the result image
    if (!result.output) {
      throw new Error('No output URL in result');
    }

    console.log("Step 3: Downloading result image from:", result.output);
    const resultImageResponse = await axios.get(result.output, {
      responseType: 'arraybuffer',
      timeout: 30000
    });

    const base64Image = Buffer.from(resultImageResponse.data).toString('base64');

    res.json({ 
      image: base64Image,
      jobId: orderId,
      message: "Virtual try-on completed successfully"
    });

  } catch (err) {
    console.error("LightX API Error:", err.message);
    
    res.status(500).json({
      error: true,
      message: err.message,
      details: err.response?.data || 'API Error'
    });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));