"use client";

import { motion } from "framer-motion";

export function ChartSection() {
    return (
        <section id="chart" className="py-20 bg-black/40 relative overflow-hidden">
            {/* Parallax Background */}
            <motion.div className="absolute inset-0 z-0">
                <motion.div
                    animate={{ y: [0, 30, 0], rotate: [0, 90, 180] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute top-20 right-1/4 w-64 h-64 bg-elmo-coral/10 rounded-full blur-3xl"
                />
            </motion.div>

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 text-stroke">
                        Chart <span className="text-elmo-coral text-stroke">& Analytics</span>
                    </h2>
                    <p className="text-white font-bold text-lg text-stroke-sm">Track ELMO's journey to the moon 🚀</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-6xl mx-auto"
                >
                    {/* DexScreener Embed */}
                    <div className="relative bg-elmo-dark border-4 border-black rounded-3xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                        <style dangerouslySetInnerHTML={{
                            __html: `
                                #dexscreener-embed {
                                    position: relative;
                                    width: 100%;
                                    padding-bottom: 125%;
                                }
                                @media(min-width:1400px) {
                                    #dexscreener-embed {
                                        padding-bottom: 65%;
                                    }
                                }
                                #dexscreener-embed iframe {
                                    position: absolute;
                                    width: 100%;
                                    height: 100%;
                                    top: 0;
                                    left: 0;
                                    border: 0;
                                }
                            `
                        }} />
                        <div id="dexscreener-embed">
                            <iframe
                                src="https://dexscreener.com/solana/9Dzk4bF4qj7rdJ527LueJCBaGnC1dADXHXfNTziga7oT?embed=1&loadChartSettings=0&trades=0&tabs=0&info=0&chartLeftToolbar=0&chartDefaultOnMobile=1&chartTheme=dark&theme=dark&chartStyle=0&chartType=usd&interval=15"
                                title="DexScreener Chart"
                            />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
