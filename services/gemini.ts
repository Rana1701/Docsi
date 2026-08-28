import { Chat, GoogleGenAI } from '@google/genai';

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;

const MODEL = 'gemini-3.6-flash';

let chat: Chat | null = null;

function getChat(): Chat {
  if (!API_KEY) {
    throw new Error(
      'EXPO_PUBLIC_GEMINI_API_KEY est manquante. Ajoute-la dans un fichier .env a la racine du projet.'
    );
  }
  if (!chat) {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    chat = ai.chats.create({
      model: MODEL,
      config: {
        systemInstruction:
          "Tu es l'assistant de Docsi, une application qui aide les utilisateurs a gerer leurs documents personnels (dates d'expiration, informations liees entre documents). Reponds de maniere concise et utile.",
      },
    });
  }
  return chat;
}

export async function sendMessage(message: string): Promise<string> {
  const session = getChat();
  const response = await session.sendMessage({ message });
  return response.text ?? '';
}

export function resetChat(): void {
  chat = null;
}
