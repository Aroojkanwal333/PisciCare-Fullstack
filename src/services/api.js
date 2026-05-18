// src/services/api.js
// API Service - Connect frontend to backend

const API_BASE_URL = 'http://localhost:5000/api';

export const api = {
  // Get current sensor data
  getSensors: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/sensors/current`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching sensors:', error);
      return {
        ph: 7.2,
        temperature: 28.0,
        turbidity: 15.0,
        message: 'Using fallback data'
      };
    }
  },
  
  // Predict water quality
  predictWater: async (ph, temperature, turbidity) => {
    try {
      const response = await fetch(`${API_BASE_URL}/predict/water`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ph, temperature, turbidity })
      });
      return await response.json();
    } catch (error) {
      console.error('Error predicting:', error);
      return {
        suitable_fish: 'silverCup',
        confidence: 85,
        probabilities: { mahseer: 25, rui: 25, silverCup: 25, sole: 25 }
      };
    }
  },
  
  // Chatbot
  chat: async (message) => {
    try {
      const response = await fetch(`${API_BASE_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      });
      return await response.json();
    } catch (error) {
      console.error('Chat error:', error);
      return {
        response: "I'm having trouble connecting. Please check if backend is running.",
        confidence: 50
      };
    }
  }
};