"use client";
import { useState, useMemo } from 'react';
import { create } from 'zustand';
import RevenueChart from '@/components/RevenueChart';
import MetricCard from '@/components/MetricCard';
import AIChatWidget from '@/components/AIChatWidget';
import { DollarSign, Users, CreditCard, Activity } from 'lucide-react';

// Mock Data Generator
const generateData = () => {
    let base = 50000;
    const data = [];
    const now = new Date();
    for (let i = 365; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(d.getDate() - i);
        base = base + (Math.random() * 2000 - 900); // random walk
        data.push({
            date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            revenue: Math.round(base)
        });
    }
    return data;
};

const mockData = generateData();

// Zustand Store
interface DashboardState {
    range: string;
    setRange: (range: string) => void;
}

const useDashboardStore = create<DashboardState>((set) => ({
    range: '1M',
    setRange: (range) => set({ range }),
}));

export default function Home() {
    const { range, setRange } = useDashboardStore();

    return (
        <main className="min-h-screen bg-[#0f1015] p-6 md:p-12 font-sans selection:bg-indigo-500/30">
            <div className="max-w-7xl mx-auto space-y-8">
                
                <header className="flex justify-between items-end mb-8 border-b border-gray-800 pb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-white tracking-tight">Financial Overview</h1>
                        <p className="text-gray-400 mt-1">Real-time metrics and AI insights.</p>
                    </div>
                    
                    {/* Range Selector */}
                    <div className="flex bg-gray-900 rounded-lg p-1 border border-gray-800">
                        {['1M', '3M', '6M', '1Y', 'ALL'].map(r => (
                            <button 
                                key={r}
                                onClick={() => setRange(r)}
                                className={\`px-4 py-1.5 text-sm font-medium rounded-md transition-colors \${
                                    range === r ? 'bg-gray-700 text-white shadow-sm' : 'text-gray-400 hover:text-gray-200'
                                }\`}
                            >
                                {r}
                            </button>
                        ))}
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <MetricCard title="Total Revenue" value="$124,500" trend={12.5} icon={DollarSign} />
                    <MetricCard title="Active Subscribers" value="2,845" trend={5.2} icon={Users} />
                    <MetricCard title="MRR" value="$42,000" trend={8.4} icon={CreditCard} />
                    <MetricCard title="Churn Rate" value="1.2%" trend={-0.4} icon={Activity} />
                </div>

                <div className="mt-8">
                    <RevenueChart data={mockData} range={range} />
                </div>

                <AIChatWidget onUpdateRange={setRange} />
            </div>
        </main>
    );
}
