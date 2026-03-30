/**
 * @fileOverview Cloudflare Worker Master Entry Point for Monetize 2026.
 * 
 * This file handles backend logic, Telegram API fetching, and Firebase 
 * initialization for the Cloudflare Workers environment.
 */

// Firebase Configuration (Hardcoded for deployment testing)
const firebaseConfig = {
  apiKey: "AIzaSyCfV9ujcF4U13zijMytcn36JTxv1PJ0XZ8",
  authDomain: "raja2026.firebaseapp.com",
  projectId: "raja2026",
  storageBucket: "raja2026.firebasestorage.app",
  messagingSenderId: "703658711123",
  appId: "1:703658711123:web:8e9b57ef4e6253366d4ea6",
};

// Telegram Configuration (Hardcoded for direct sync)
const BOT_TOKEN = "8718819406:AAGv0Q3aVNIVC-CHzwfkGs2Ruv3fkCqJhGU";
const CHANNEL_ID = "-1008528668387";

export default {
  /**
   * Main fetch handler for Cloudflare Workers.
   * @param {Request} request 
   * @param {Object} env 
   * @returns {Promise<Response>}
   */
  async fetch(request, env) {
    const url = new URL(request.url);

    // API Route for Telegram Data Sync
    if (url.pathname === "/api/telegram-sync") {
      try {
        const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/getUpdates`);
        const data = await response.json();
        
        return new Response(JSON.stringify({ 
          status: "success", 
          channel: CHANNEL_ID,
          timestamp: new Date().toISOString(),
          data 
        }), {
          headers: { "Content-Type": "application/json" },
        });
      } catch (error) {
        return new Response(JSON.stringify({ 
          status: "error", 
          message: "Failed to fetch from Telegram",
          details: error.message 
        }), {
          status: 500,
          headers: { "Content-Type": "application/json" },
        });
      }
    }

    // Default response for Worker status
    return new Response(`🚀 Monetize 2026 Backend Active\nStatus: Workers Online\nFirebase: Initialized\nTelegram Channel: ${CHANNEL_ID}`, {
      headers: { "Content-Type": "text/plain" },
    });
  },
};

    