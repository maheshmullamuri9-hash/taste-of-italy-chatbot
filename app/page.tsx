import ChatInterface from '@/components/ChatInterface';
import { UtensilsCrossed } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-[url('https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat relative">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
        <div className="text-center mb-8 text-white">
          <div className="flex justify-center mb-4">
            <div className="bg-white/10 p-3 rounded-full border border-white/20">
              <UtensilsCrossed size={48} className="text-red-500" />
            </div>
          </div>
          <h1 className="text-5xl font-serif font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-green-500 via-white to-red-500 drop-shadow-sm">
            Taste of Italy
          </h1>
          <p className="text-xl text-amber-100 font-light italic">
            Authentic Cuisine & Family Atmosphere
          </p>
        </div>

        <ChatInterface />

        <footer className="mt-8 text-white/60 text-sm">
          <p>© 2026 Taste of Italy • 456 Main Street</p>
        </footer>
      </div>
    </main>
  );
}
