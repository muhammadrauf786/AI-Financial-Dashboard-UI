"use client";
import React, { useEffect, useRef, useState } from 'react';
import { useChat } from 'ai/react';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';
import { z } from 'zod';

interface AIChatWidgetProps {
    onUpdateRange: (range: string) => void;
}

export default function AIChatWidget({ onUpdateRange }: AIChatWidgetProps) {
    const [isOpen, setIsOpen] = useState(false);
    const { messages, input, handleInputChange, handleSubmit } = useChat({
        onResponse: (response) => {
            // Very rudimentary intercept to catch function calls in the stream
            // In a production app with experimental_useChat, this is handled natively via tool invocations.
        },
        onFinish: (message) => {
            // Fallback for mocked or stringified function calls in content
            if (message.content.includes('"function_call"') || message.content.includes('updateDateRange')) {
                try {
                    const match = message.content.match(/"range":"(1M|3M|6M|1Y|YTD|ALL)"/);
                    if (match && match[1]) {
                        // Zod validation to ensure safety
                        const rangeSchema = z.enum(['1M', '3M', '6M', '1Y', 'YTD', 'ALL']);
                        const validRange = rangeSchema.parse(match[1]);
                        onUpdateRange(validRange);
                    }
                } catch (e) {
                    console.error("Function call validation failed", e);
                }
            }
        }
    });

    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {isOpen ? (
                <div className="w-80 h-96 bg-[#1a1b23] border border-gray-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5">
                    <div className="px-4 py-3 bg-gray-800 border-b border-gray-700 flex justify-between items-center">
                        <div className="flex items-center gap-2 text-gray-200">
                            <Bot className="w-5 h-5 text-indigo-400" />
                            <span className="font-semibold text-sm">FinDash AI Assistant</span>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth" ref={scrollRef}>
                        {messages.length === 0 && (
                            <div className="text-center text-gray-500 text-sm mt-10">
                                Try saying:<br/> "Show me data for the last 6 months"
                            </div>
                        )}
                        {messages.map(m => (
                            <div key={m.id} className={\`flex gap-2 \${m.role === 'user' ? 'justify-end' : 'justify-start'}\`}>
                                {m.role !== 'user' && <Bot className="w-6 h-6 text-indigo-400 shrink-0" />}
                                <div className={\`p-3 rounded-xl text-sm max-w-[80%] \${
                                    m.role === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-gray-800 text-gray-200 rounded-bl-none'
                                }\`}>
                                    {m.content.includes('"function_call"') ? (
                                        <span className="text-indigo-300 italic">Updating dashboard view...</span>
                                    ) : (
                                        m.content
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <form onSubmit={handleSubmit} className="p-3 border-t border-gray-700 bg-gray-800/50 flex gap-2">
                        <input
                            value={input}
                            onChange={handleInputChange}
                            placeholder="Ask AI..."
                            className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-indigo-500"
                        />
                        <button type="submit" className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                            <Send className="w-4 h-4" />
                        </button>
                    </form>
                </div>
            ) : (
                <button 
                    onClick={() => setIsOpen(true)}
                    className="w-14 h-14 bg-indigo-600 rounded-full shadow-2xl flex items-center justify-center text-white hover:bg-indigo-700 hover:scale-105 transition-all"
                >
                    <MessageSquare className="w-6 h-6" />
                </button>
            )}
        </div>
    );
}
