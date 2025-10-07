const { GoogleGenerativeAI } = require("@google/generative-ai");
// // Access your Google API key as an environment variable

const gemini_api_key = "AIzaSyBetXs8uAtM3HhPmAKIow9qEKuvzYa17nE";
console.log("Gemini API Key:", gemini_api_key);

const googleAI = new GoogleGenerativeAI(gemini_api_key);

const geminiConfig = {
  temperature: 0.7, // Adjust temperature for factual prompts
  topP: 1,
  topK: 32,
  maxOutputTokens: 4096,
};

const geminiModel = googleAI.getGenerativeModel({
  model: "models/gemini-2.0-flash-lite", // ← use a valid model ID
  geminiConfig,
});

async function predictDisease(symptoms) {
  console.log("Received symptoms:", symptoms);
  // const models = await googleAI.lis;
  // console.log("Available models:", models);

  const promptConfig = [
    {
      text: `Analyze the following symptoms and suggest a possible disease(s) in English language: ${symptoms} and give suggested disease on the basis of symptoms in this manner {symptoms:"Pain chest",PossibleDisease:"Angina " , doctorToConsult:"Cardiologist", desription:"Small discription about disease"} dont use asterisk or special characters  in response text`,
    },
  ];

  const result = await geminiModel.generateContent({
    contents: [{ role: "user", parts: promptConfig }],
  });

  const response = await result.response;
  console.log("Response from Gemini:", response.text());
  return response.text();
}

const predictDiseaseHandler = async (req, res) => {
  try {
    const { symptoms } = req.body;

    if (!symptoms) {
      return res.status(400).send({
        status: false,
        message: "Please provide symptoms in the request body.",
      });
    }

    const predictedDisease = await predictDisease(symptoms);
    // const diseaseData = JSON.parse(predictedDisease); // Assuming response is JSON

    res.status(200).send({
      status: true,
      message: "Disease prediction successful",
      data: predictedDisease,
    });
  } catch (error) {
    console.error("Error processing request:", error);
    res.status(500).send({
      status: false,
      message: "Error predicting disease",
      error: error.message,
    });
  }
};

module.exports = { predictDiseaseHandler };
// require("dotenv").config(); // To load GEMINI_API_KEY from .env
// const express = require("express");
// const bodyParser = require("body-parser");
// const { GoogleGenAI } = require("@google/genai");

// const app = express();
// app.use(bodyParser.json());

// // Initialize the Google Gen AI client
// const ai = new GoogleGenAI({
//   apiKey: gemini_api_key, // Your API key from Google AI Studio
//   httpOptions: { apiVersion: "v1beta" }, // Use the v1beta API for the Gemini models
// });

// app.post("/predict-disease", async (req, res) => {
//   try {
//     const { symptoms } = req.body;
//     if (!symptoms) {
//       return res.status(400).json({
//         status: false,
//         message: "Please provide symptoms in the request body.",
//       });
//     }

//     // Construct the prompt
//     const prompt = `
// Analyze the following symptoms and suggest a possible disease(s) in English.
// Return results as JSON without special characters:
// [symptoms:"${symptoms}",PossibleDisease:"...",doctorToConsult:"...",description:"..."]
//     `.trim();

//     // Call the Gemini model
//     const response = await ai.models.generateContent({
//       model: "gemini-2.0-flash", // Or 'gemini-2.5-pro-preview'
//       contents: [{ text: prompt }],
//       config: {
//         temperature: 0.7,
//         topP: 1.0,
//         topK: 32,
//         maxOutputTokens: 512,
//       },
//     });

//     // Send back the model’s text response
//     res.status(200).json({
//       status: true,
//       message: "Disease prediction successful",
//       data: response.text,
//     });
//   } catch (error) {
//     console.error("Error processing request:", error);
//     res.status(500).json({
//       status: false,
//       message: "Error predicting disease",
//       error: error.message,
//     });
//   }
// });

// // Start the server
