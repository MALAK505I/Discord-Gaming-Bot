import 'dotenv/config';
import { Client, GatewayIntentBits, Collection } from 'discord.js';
import { PrismaClient } from '@prisma/client';

// Import events
import readyEvent from './events/ready.js';
import interactionCreateEvent from './events/interactionCreate.js';

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.MessageContent,
  ],
});

export const prisma = new PrismaClient();
client.commands = new Collection();

// Load events
readyEvent(client);
interactionCreateEvent(client);

client.login(process.env.DISCORD_TOKEN);
