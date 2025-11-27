"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const data = [
    { name: "Liquidity Pool", value: 80, color: "#E3312E" }, // Elmo Red
    { name: "Community Rewards", value: 10, color: "#FF7A5A" }, // Coral
    { name: "Marketing", value: 5, color: "#FFD36B" }, // Yellow
    { name: "Team (Vested)", value: 5, color: "#0F172A" }, // Dark
];

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }: any) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
        <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" className="font-bold text-xs md:text-sm">
            {`${(percent * 100).toFixed(0)}%`}
        </text>
    );
};

export function Tokenomics() {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return (
            <section className="py-20 relative overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                            Token<span className="text-elmo-red">omics</span>
                        </h2>
                        <p className="text-white/60 text-lg">Fair launch, no funny business (except the memes)</p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-20 relative overflow-hidden">
            {/* Parallax Background */}
            <motion.div className="absolute inset-0 z-0">
                <motion.div
                    animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-10 right-10 w-64 h-64 bg-elmo-yellow/10 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{ y: [0, -30, 0], x: [0, -20, 0] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-10 left-10 w-80 h-80 bg-elmo-red/10 rounded-full blur-3xl"
                />
            </motion.div>

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 text-stroke">
                        Token<span className="text-elmo-yellow text-stroke">omics</span>
                    </h2>
                    <p className="text-white font-bold text-lg text-stroke-sm">Fair launch, no funny business (except the memes)</p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Chart */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="h-[400px] w-full relative comic-card p-4 bg-white"
                    >
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={data}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={renderCustomizedLabel}
                                    outerRadius={150}
                                    fill="#8884d8"
                                    dataKey="value"
                                    stroke="black"
                                    strokeWidth={2}
                                >
                                    {data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#fff', border: '3px solid black', borderRadius: '12px', boxShadow: '4px 4px 0px 0px #000', color: '#000', fontWeight: 'bold' }}
                                    itemStyle={{ color: '#000' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>

                        {/* Center Mascot */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="w-24 h-24 rounded-full bg-white border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                                <span className="text-3xl">🔥</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <div className="comic-card p-6">
                            <h3 className="text-xl font-bold text-black mb-4">Supply Breakdown</h3>
                            <div className="space-y-4">
                                {data.map((item, index) => (
                                    <div key={index} className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-6 h-6 rounded-full border-2 border-black" style={{ backgroundColor: item.color }} />
                                            <span className="text-black font-bold">{item.name}</span>
                                        </div>
                                        <span className="font-mono font-bold text-black">{item.value}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="comic-card p-6 text-center">
                                <span className="block text-black/60 text-sm mb-1 font-bold">Total Supply</span>
                                <span className="block text-2xl font-bold text-black font-display">420M</span>
                            </div>
                            <div className="comic-card p-6 text-center">
                                <span className="block text-black/60 text-sm mb-1 font-bold">Tax</span>
                                <span className="block text-2xl font-bold text-black font-display">0/0</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
