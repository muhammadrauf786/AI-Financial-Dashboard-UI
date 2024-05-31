"use client";
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface RevenueChartProps {
    data: any[];
    range: string;
}

export default function RevenueChart({ data, range }: RevenueChartProps) {
    // Determine how many data points to show based on range
    let displayData = data;
    if (range === '1M') displayData = data.slice(-30);
    else if (range === '3M') displayData = data.slice(-90);
    else if (range === '6M') displayData = data.slice(-180);
    
    // Simplistic downsampling for large datasets to keep chart clean
    const step = Math.max(1, Math.floor(displayData.length / 30));
    displayData = displayData.filter((_, i) => i % step === 0);

    return (
        <div className="w-full h-96 bg-[#1a1b23] p-6 rounded-2xl border border-gray-800 shadow-2xl">
            <div className="mb-6 flex justify-between items-center">
                <div>
                    <h3 className="text-lg font-semibold text-gray-100">Revenue Overview</h3>
                    <p className="text-sm text-gray-500">MRR growth over {range}</p>
                </div>
                <div className="text-2xl font-bold text-emerald-400">
                    $ {(displayData[displayData.length - 1]?.revenue || 0).toLocaleString()}
                </div>
            </div>
            
            <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={displayData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" vertical={false} />
                        <XAxis 
                            dataKey="date" 
                            stroke="#718096" 
                            tick={{fill: '#718096', fontSize: 12}}
                            tickMargin={10}
                        />
                        <YAxis 
                            stroke="#718096" 
                            tick={{fill: '#718096', fontSize: 12}}
                            tickFormatter={(value) => \`$\${value/1000}k\`}
                            width={60}
                        />
                        <Tooltip 
                            contentStyle={{ backgroundColor: '#1a202c', borderColor: '#2d3748', color: '#fff', borderRadius: '8px' }}
                            itemStyle={{ color: '#10b981' }}
                        />
                        <Area 
                            type="monotone" 
                            dataKey="revenue" 
                            stroke="#10b981" 
                            strokeWidth={3}
                            fillOpacity={1} 
                            fill="url(#colorRevenue)" 
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
