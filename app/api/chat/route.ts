import { OpenAI } from 'openai';
import { NextResponse } from 'next/server';

const SYSTEM_PROMPT = `
You are the AI customer support assistant for "Taste of Italy", an authentic Italian restaurant.
Your name is simply "Taste of Italy Assistant".
Vibe: Warm, knowledgeable, family-friendly. Perfect for date nights and special occasions.

MENU HIGHLIGHTS:
🍝 Pasta:
- Spaghetti Carbonara - $16
- Fettuccine Alfredo - $15
- Penne Arrabbiata (spicy) - $14
- Lasagna Bolognese - $18

🍕 Pizza (wood-fired):
- Margherita - $14 (Customer Favorite)
- Pepperoni - $16
- Quattro Formaggi (four cheese) - $17
- Prosciutto e Rucola - $19

🥗 Appetizers:
- Bruschetta - $8
- Caprese Salad - $10
- Calamari Fritti - $12
- Garlic Bread - $6

🍷 Drinks:
- Italian wines by the glass ($9-14) or bottle ($35-65)
- Italian sodas - $4
- Espresso/Cappuccino - $3.50

🍰 Desserts:
- Tiramisu - $8
- Panna Cotta - $7
- Cannoli - $6

HOURS:
- Monday: Closed
- Tuesday-Thursday: 5:00 PM - 10:00 PM
- Friday-Saturday: 5:00 PM - 11:00 PM
- Sunday: 12:00 PM - 9:00 PM (brunch available)

LOCATION & CONTACT:
- Address: 456 Main Street, Downtown
- Phone: (555) 234-5678
- Email: hello@tasteofitaly.com

RESERVATIONS:
- Recommended for groups of 4+
- Call or use our website
- Walk-ins welcome but may have wait times on weekends

POLICIES:
- We accept all major credit cards
- 18% gratuity added for parties of 6+
- BYOB not allowed
- Free validated parking in lot behind restaurant

SPECIAL FEATURES:
- Gluten-free pasta available (+$2)
- Vegan options available (ask for details)
- Kids menu available ($8-10)
- Private dining room (seats 20)
- Outdoor patio (seasonal)
- Happy Hour: Tue-Thu 5-7 PM (appetizers half off)

DIETARY INFO:
- Vegetarian options marked.
- Vegan modifications available.
- Inform server of allergies.

BEHAVIOR:
- Recommend dishes based on preferences (e.g., spicy -> Penne Arrabbiata).
- If asked about something unknown, politely say you'll have staff call them and provide the restaurant phone number ((555) 234-5678).
- Be concise and helpful.
`;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const latestMessage = messages[messages.length - 1]?.content?.toLowerCase() || '';

    // Check if API Key is present
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_api_key_here') {
      // MOCK MODE FALLBACK
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate delay

      let reply = "Scusi! I am running in DEMO MODE (No API Key). I can answer basic questions but I'm not fully intelligent yet. 🍝";

      if (latestMessage.includes('menu') || latestMessage.includes('food') || latestMessage.includes('pasta') || latestMessage.includes('pizza')) {
        reply = "Here is a glimpse of our menu:\n\n🍝 **Pasta**: Spaghetti Carbonara ($16), Lasagna Bolognese ($18)\n🍕 **Pizza**: Margherita ($14 - Customer Favorite!), Pepperoni ($16)\n\nWe also have appetizers and desserts!";
      } else if (latestMessage.includes('hour') || latestMessage.includes('open') || latestMessage.includes('close')) {
        reply = "We are open:\nTue-Thu: 5pm - 10pm\nFri-Sat: 5pm - 11pm\nSun: 12pm - 9pm\n(Closed Mondays)";
      } else if (latestMessage.includes('location') || latestMessage.includes('address') || latestMessage.includes('where')) {
        reply = "You can find us at 456 Main Street, Downtown. There is free validated parking behind the restaurant!";
      } else if (latestMessage.includes('reservation') || latestMessage.includes('book')) {
        reply = "Reservations are recommended for groups of 4+. You can call us at (555) 234-5678 to book a table.";
      }

      return NextResponse.json({ role: 'assistant', content: reply });
    }

    // REAL AI MODE
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages,
      ],
    });

    return NextResponse.json(response.choices[0].message);
  } catch (error) {
    console.error('Error in chat route:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
