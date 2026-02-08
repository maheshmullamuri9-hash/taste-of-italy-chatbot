'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, ChefHat, Sparkles } from 'lucide-react';

type Message = {
    role: 'user' | 'assistant' | 'system';
    content: string;
};

export default function ChatInterface() {
    const [messages, setMessages] = useState<Message[]>([
        { role: 'assistant', content: "🍝 Buongiorno! Welcome to Taste of Italy. I'm Sofia, your virtual assistant. I can help with our menu, reservations, hours, or any questions you have. What would you like to know?" }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: [...messages, userMessage] }),
            });

            if (!response.ok) throw new Error('Failed to fetch');

            const data = await response.json();
            setMessages(prev => [...prev, data]);
        } catch (error) {
            console.error(error);
            setMessages(prev => [...prev, { role: 'assistant', content: 'Scusi! Something went wrong. Please try again or call us at (555) 234-5678.' }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-[600px] w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden border border-amber-200">
            {/* Header */}
            <div className="bg-red-800 p-4 text-white flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-full">
                    <ChefHat size={24} />
                </div>
                <div>
                    <h2 className="font-serif text-xl font-bold">Taste of Italy Assistant</h2>
                    <p className="text-red-100 text-xs flex items-center gap-1">
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                        Online & Ready to Serve
                    </p>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-amber-50">
                {messages.map((m, index) => (
                    <div
                        key={index}
                        className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-[80%] rounded-2xl p-4 shadow-sm ${m.role === 'user'
                                ? 'bg-red-700 text-white rounded-tr-none'
                                : 'bg-white text-gray-800 border border-amber-100 rounded-tl-none'
                                }`}
                        >
                            <div className="flex items-start gap-2">
                                {m.role === 'assistant' && (
                                    <Sparkles className="w-4 h-4 text-yellow-500 mt-1 flex-shrink-0" />
                                )}
                                <p className="whitespace-pre-wrap">{m.content}</p>
                            </div>
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex justify-start">
                        <div className="bg-white text-gray-500 border border-amber-100 rounded-2xl rounded-tl-none p-4 shadow-sm">
                            <div className="flex space-x-2">
                                <div className="w-2 h-2 bg-red-400 rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:0.2s]"></div>
                                <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-amber-100">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask about our menu, hours, or reservations..."
                        className="flex-1 p-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent bg-gray-50 text-gray-800 placeholder-gray-400"
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !input.trim()}
                        className="bg-green-700 hover:bg-green-800 text-white p-3 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                    >
                        <Send size={20} />
                    </button>
                </div>
            </form>
        </div>
    );
}
