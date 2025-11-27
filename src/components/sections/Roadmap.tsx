"use client";

import { motion } from "framer-motion";

const milestones = [
    {
        phase: "Phase 1",
        title: "The Awakening",
        items: ["Mascot Design", "Website Launch", "Socials Setup", "Fair Launch on Pump.fun"],
        status: "completed"
    },
    {
        phase: "Phase 2",
        title: "Vibe & HODL",
        items: ["DexScreener Update", "Community Contests", "1,000 Holders", "Coingecko Listing"],
        status: "active"
    },
    {
        phase: "Phase 3",
        title: "World Domination",
        items: ["CEX Listings", "Merch Store", "Elmo NFT Collection", "10,000 Holders"],
        status: "upcoming"
    }
];

export function Roadmap() {
    return (
        <section className="py-20 bg-black/20 relative overflow-hidden">
            {/* Parallax Background */}
            <motion.div className="absolute inset-0 z-0">
                <motion.div
                    animate={{ y: [0, -50, 0], scale: [1, 1.2, 1] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-0 left-1/3 w-96 h-96 bg-elmo-yellow/5 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{ y: [0, 50, 0], scale: [1, 1.1, 1] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-0 right-1/3 w-80 h-80 bg-elmo-red/5 rounded-full blur-3xl"
                />
            </motion.div>

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                        Road<span className="text-elmo-yellow">map</span>
                    </h2>
                    <p className="text-white/60 text-lg">Follow the red brick road</p>
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    <div className="relative">
                        {/* Vertical Line */}
                        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-white/10 -translate-x-1/2" />

                        {milestones.map((milestone, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className={`relative flex flex-col md:flex-row gap-8 mb-12 ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                    }`}
                            >
                                {/* Timeline Dot */}
                                <div className="absolute left-8 md:left-1/2 w-8 h-8 rounded-full bg-elmo-dark border-4 border-elmo-red z-10 -translate-x-1/2 flex items-center justify-center">
                                    {milestone.status === "completed" && <div className="w-3 h-3 bg-elmo-red rounded-full" />}
                                    {milestone.status === "active" && <div className="w-3 h-3 bg-elmo-yellow rounded-full animate-pulse" />}
                                </div>

                                {/* Content */}
                                <div className="ml-20 md:ml-0 md:w-1/2 p-4">
                                    <div className={`glass-card p-6 rounded-2xl relative ${milestone.status === "active" ? "border-elmo-yellow/50 shadow-[0_0_30px_rgba(255,211,107,0.1)]" : ""
                                        }`}>
                                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-2 ${milestone.status === "completed" ? "bg-green-500/20 text-green-400" :
                                            milestone.status === "active" ? "bg-elmo-yellow/20 text-elmo-yellow" :
                                                "bg-white/10 text-white/40"
                                            }`}>
                                            {milestone.phase}
                                        </span>
                                        <h3 className="text-2xl font-bold text-white mb-4">{milestone.title}</h3>
                                        <ul className="space-y-2">
                                            {milestone.items.map((item, i) => (
                                                <li key={i} className="flex items-center gap-2 text-white/70">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-elmo-red" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
