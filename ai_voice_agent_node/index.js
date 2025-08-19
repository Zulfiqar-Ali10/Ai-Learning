const axios = require("axios");
const fs = require("fs");
const player = require("play-sound")();
const prompt = require("prompt-sync")();

const API_KEY = "sk_affb2dae225a6e19caa67641017f530bd9524503cadca37e"; // Replace this
const VOICE_ID = "21m00Tcm4TlvDq8ikWAM"; // Rachel – Free voice

async function textToSpeech(text) {
  const url = `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`;

  const headers = {
    "xi-api-key": API_KEY,
    "Content-Type": "application/json",
    "Accept": "audio/mpeg",
  };

  const data = {
    text: text,
    voice_settings: {
      stability: 0.5,
      similarity_boost: 0.5,
    },
  };

  try {
    const response = await axios.post(url, data, {
      headers,
      responseType: "arraybuffer",
    });
    fs.writeFileSync("output.mp3", response.data);
    player.play("output.mp3", (err) => {
      if (err) console.error("Audio playback error:", err);
    });
  } catch (error) {
    if (error.response?.data) {
      const errorText = Buffer.from(error.response.data).toString("utf8");
      console.error("🔴 API Error:", errorText);
    } else {
      console.error("Error:", error.message);
    }
  }
}

async function main() {
  console.log("🤖 AI Voice Agent (Type 'exit' to quit)\n");

  while (true) {
    const input = prompt("You: ");
    if (input?.toLowerCase() === "exit") break;
    if (!input) continue;
    await textToSpeech(input);
  }
}

main();
