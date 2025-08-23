// server.js
const express = require("express");
const { Client, GatewayIntentBits } = require("discord.js");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// --- Discord Bot Setup ---
const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers]
});

client.once("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

// ✅ Reads token safely from .env
client.login(process.env.DISCORD_BOT_TOKEN);

// --- Replace this with your server (guild) ID ---
const GUILD_ID = process.env.GUILD_ID || "1139594828712255538"; 

// --- Endpoint to check user roles ---
app.get("/check-role/:userId", async (req, res) => {
  const { userId } = req.params;

  try {
    const guild = await client.guilds.fetch(GUILD_ID);
    const member = await guild.members.fetch(userId).catch(() => null);

    if (!member) return res.status(404).json({ error: "User not found" });

    // Map roles of interest
    const roles = member.roles.cache.map(r => r.name);
    const isOwner = roles.includes("Owner");
    const isFree = roles.includes("Free Role");
    const isPremium = roles.includes("Premium Role");
    const isExtreme = roles.includes("Extreme Role");

    res.json({ roles, isOwner, isFree, isPremium, isExtreme });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// --- Start server ---
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
