"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function Hero() {
    const sectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end start"]
    });

    const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const yContent = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
    const yElmo = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    const handleBuyClick = () => {
        window.open("https://jup.ag/swap/SOL-ELMO_MINT_ADDRESS", "_blank");
    };

    return (
        <section ref={sectionRef} className="min-h-screen pt-24 pb-12 flex items-center relative overflow-hidden">
            {/* Clouds background */}
            <motion.div
                style={{ y: yBg }}
                className="absolute inset-0 z-0"
            >
                {/* Floating clouds */}
                <div className="absolute top-10 left-10 text-6xl opacity-80">☁️</div>
                <div className="absolute top-20 right-20 text-5xl opacity-70">☁️</div>
                <div className="absolute top-32 left-1/4 text-7xl opacity-60">☁️</div>
                <div className="absolute top-16 right-1/3 text-6xl opacity-75">☁️</div>

                {/* Sun */}
                <div className="absolute top-4 right-4 text-8xl animate-wiggle">☀️</div>

                {/* Rainbow decorative elements */}
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-r from-elmo-red via-elmo-yellow to-elmo-green rounded-full blur-3xl opacity-30" />
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-r from-elmo-blue via-elmo-purple to-elmo-pink rounded-full blur-3xl opacity-30" />
            </motion.div>

            <motion.div
                style={{ opacity }}
                className="container mx-auto px-4 z-10"
            >
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    {/* Text Content */}
                    <motion.div
                        style={{ y: yContent }}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="flex-1 text-center lg:text-left space-y-6"
                    >
                        {/* Bouncy badge */}
                        <motion.div
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-elmo-yellow border-4 border-crayon-black rounded-full shadow-lg transform -rotate-2"
                        >
                            <span className="w-4 h-4 bg-elmo-green rounded-full animate-pulse" />
                            <span className="text-crayon-black font-bold text-lg">ELMO IS HERE!</span>
                            <span className="text-2xl animate-bounce-fun">🎉</span>
                        </motion.div>

                        {/* Main heading */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-7xl lg:text-9xl font-display font-bold leading-tight"
                            style={{
                                color: '#FF0000',
                                textShadow: '6px 6px 0px rgba(255, 215, 0, 0.8), -2px -2px 0px white, 2px -2px 0px white, -2px 2px 0px white'
                            }}
                        >
                            Welcome to <br />
                            <span style={{
                                background: 'linear-gradient(45deg, #FF0000, #FF8C00, #FFD700)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                textShadow: 'none'
                            }}>
                                ELMO&apos;s WORLD
                            </span>
                        </motion.h1>

                        {/* Tagline */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-4xl lg:text-5xl font-bold"
                            style={{
                                color: '#1a1a1a',
                                textShadow: '3px 3px 0px rgba(255,0,0,0.3)'
                            }}
                        >
                            hi i&apos;m Elmo! 🔴
                        </motion.p>

                        {/* Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4"
                        >
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    size="lg"
                                    onClick={handleBuyClick}
                                    className="text-2xl px-8 py-6 bg-elmo-bright-red hover:bg-elmo-red text-white border-4 border-crayon-black rounded-2xl shadow-[6px_6px_0px_0px_#1a1a1a] font-display animate-bounce-gentle"
                                >
                                    Buy Elmo Coins! 🚀
                                </Button>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    size="lg"
                                    variant="outline"
                                    onClick={() => document.getElementById('chart')?.scrollIntoView({ behavior: 'smooth' })}
                                    className="text-2xl px-8 py-6 bg-white text-crayon-black border-4 border-elmo-blue rounded-2xl shadow-[6px_6px_0px_0px_#1E90FF] font-display"
                                >
                                    See the Chart! 📊
                                </Button>
                            </motion.div>
                        </motion.div>

                        {/* Fun stats with rainbow colors */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="grid grid-cols-3 gap-4 pt-8 mt-8"
                        >
                            <div className="sticker-card p-4" style={{ borderColor: '#FF0000' }}>
                                <p className="text-crayon-black/70 font-bold text-sm mb-1">Supply</p>
                                <p className="text-3xl font-display font-bold text-elmo-red">1B</p>
                            </div>
                            <div className="sticker-card p-4" style={{ borderColor: '#32CD32' }}>
                                <p className="text-crayon-black/70 font-bold text-sm mb-1">Tax</p>
                                <p className="text-3xl font-display font-bold text-elmo-green">0/0</p>
                            </div>
                            <div className="sticker-card p-4" style={{ borderColor: '#FF8C00' }}>
                                <p className="text-crayon-black/70 font-bold text-sm mb-1">Liquidity</p>
                                <p className="text-3xl font-display font-bold text-elmo-orange">Burnt</p>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Elmo Image */}
                    <motion.div
                        style={{ y: yElmo }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex-1 relative"
                    >
                        <motion.div
                            animate={{
                                y: [0, -30, 0],
                                rotate: [0, 5, -5, 0]
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="relative z-10"
                        >
                            <div className="relative">
                                <img
                                    src="/elmo_official.png"
                                    alt="Elmo"
                                    className="w-full max-w-lg mx-auto rounded-full border-8 border-white shadow-[12px_12px_0px_0px_rgba(255,0,0,0.5)]"
                                />
                                {/* Sparkles around Elmo */}
                                <div className="absolute -top-4 -right-4 text-5xl animate-bounce-fun">⭐</div>
                                <div className="absolute top-1/4 -left-4 text-4xl animate-wiggle">✨</div>
                                <div className="absolute bottom-1/4 -right-2 text-4xl animate-bounce-gentle">💫</div>
                            </div>
                        </motion.div>

                        {/* Glow effect */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-r from-elmo-red via-elmo-yellow to-elmo-red rounded-full blur-3xl opacity-20 -z-10 animate-pulse" />
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}
