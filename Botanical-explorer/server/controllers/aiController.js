const { AIRequest } = require('../models');
const axios = require('axios');
const { Op } = require('sequelize');

class AIController {
  // Cek request hari ini
  static async checkTodayRequest(req, res, next) {
    try {
      const UserId = req.user.id;
      const today = new Date().toISOString().split('T')[0];
      const existingRequest = await AIRequest.findOne({
        where: { UserId, requestDate: today },
        order: [['createdAt', 'DESC']]
      });

      res.status(200).json({
        canRequest: !existingRequest,
        lastRequest: existingRequest || null
      });
    } catch (error) {
      next(error);
    }
  }

  // Dapetin rekomendasi bunga dari AI
  static async getFlowerRecommendation(req, res, next) {
    try {
      const UserId = req.user.id;
      const { mood } = req.body;
      if (!mood) throw { name: 'BadRequest', message: 'Mood is required' };

      const today = new Date().toISOString().split('T')[0];
      const existingRequest = await AIRequest.findOne({
        where: { UserId, requestDate: today }
      });
      if (existingRequest)
        throw { name: 'BadRequest', message: 'You have already requested today' };

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey)
        throw { name: 'BadRequest', message: 'Gemini API key not configured' };

      const modelName = 'gemini-2.0-flash'; // versi terbaru, stable
      const day = new Date().toLocaleDateString('en-US', { weekday: 'long' });

      // Fungsi bantu buat generate bunga dari AI
      async function generateFlowerPrompt() {
        const prompt = `You are a poetic botanist. Based on the mood "${mood}", recommend ONE real flower species (that exists in GBIF). 
          Today is ${day}. Make the description reflect the feeling of this day too.
          Respond ONLY with JSON in this format:

          {
            "flowerName": "Rose",
            "meaning": "Love and passion",
            "description": "A poetic and beautiful description connecting the flower to the mood (3-4 sentences). Make it poetic, beautiful, and deeply connected to the emotional state. Use elegant language."
          }`;

        const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;
        const response = await axios.post(url, {
          contents: [{ role: 'user', parts: [{ text: prompt }] }]
        });

        const text = response.data.candidates?.[0]?.content?.parts?.[0]?.text;
        const match = text?.match(/\{[\s\S]*\}/);
        if (!match) throw new Error('Invalid AI response format');
        return JSON.parse(match[0]);
      }

      // Fungsi bantu buat cari bunga di GBIF
      async function searchFlowerInGbif(flowerName) {
        const gbifRes = await axios.get(
          `https://api.gbif.org/v1/species/search?q=${encodeURIComponent(flowerName)}&rank=species`
        );
        const match = gbifRes.data.results?.[0];
        if (!match) return null;

        return {
          scientificName: match.scientificName,
          kingdom: match.kingdom,
          family: match.family,
          gbifId: match.key
        };
      }

      // Loop sampe nemu bunga valid (max 3x)
      let flowerData = null;
      let gbifData = null;
      let tries = 0;

      while (!gbifData && tries < 3) {
        flowerData = await generateFlowerPrompt();
        gbifData = await searchFlowerInGbif(flowerData.flowerName);
        tries++;
      }

      if (!gbifData)
        throw { name: 'NotFound', message: 'Could not find the flower in GBIF after 3 attempts' };

      // Simpan ke database
      const aiRequest = await AIRequest.create({
        UserId,
        mood,
        flowerName: flowerData.flowerName,
        flowerMeaning: flowerData.meaning,
        description: flowerData.description,
        imageUrl: null,
        requestDate: today
      });

      res.status(200).json({
        message: 'Flower recommendation generated successfully',
        data: {
          flowerName: flowerData.flowerName,
          scientificName: gbifData.scientificName,
          meaning: flowerData.meaning,
          description: flowerData.description,
          mood,
          family: gbifData.family,
          kingdom: gbifData.kingdom,
          gbifId: gbifData.gbifId
        }
      });

    } catch (error) {
      console.error('Gemini Error:', error.response?.data || error.message);
      next(error);
    }
  }

  // History
  static async getRequestHistory(req, res, next) {
    try {
      const UserId = req.user.id;
      const history = await AIRequest.findAll({
        where: { UserId },
        order: [['requestDate', 'DESC']],
        limit: 10
      });

      res.status(200).json({ history });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AIController;
