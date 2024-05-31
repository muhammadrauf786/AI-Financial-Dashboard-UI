"use client";
import React from 'react';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
    title: string;
    value: string;
    trend: number;
    icon: LucideIcon;
}

export default function MetricCard({ title, value, trend, icon: Icon }: MetricCardProps) {
    const isPositive = trend >= 0;
    
    return (
        <div className="bg-[#1a1b23] p-6 rounded-2xl border border-gray-800 shadow-lg flex flex-col gap-4 relative overflow-hidden group hover:border-gray-700 transition-colors">
            <div className="absolute top-0 right-0 -mr-4 -mt-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Icon className="w-32 h-32 text-indigo-500" />
            </div>
            
            <div className="flex justify-between items-center z-10">
                <span className="text-gray-400 font-medium text-sm">{title}</span>
                <div className="p-2 bg-gray-800 rounded-lg">
                    <Icon className="w-5 h-5 text-indigo-400" />
                </div>
            </div>
            
            <div className="z-10">
                <h2 className="text-3xl font-bold text-gray-100">{value}</h2>
                <div className="flex items-center gap-2 mt-2">
                    <span className={\`text-sm font-semibold \${isPositive ? 'text-emerald-400' : 'text-rose-400'}\`}>
                        {isPositive ? '+' : ''}{trend}%
                    </span>
                    <span className="text-xs text-gray-500">vs last period</span>
                </div>
            </div>
        </div>
    );
}
