"use client";

import { motion } from "framer-motion";
import { Wallet, ArrowRightLeft, Settings, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

const steps = [
    {
        icon: Wallet,
        title: "Create Wallet",
        description: "Download Phantom or Solflare wallet from the app store or chrome web store."
    },
    {
        icon: ArrowRightLeft,
        title: "Get SOL",
        description: "Buy SOL from an exchange (Coinbase, Binance) and send it to your wallet."
    },
    {
        icon: Settings,
        title: "Go to Jupiter",
        description: "Connect your wallet to Jupiter Swap and paste the ELMO contract address."
    },
    {
        icon: CheckCircle,
        title: "Swap for ELMO",
        description: "Select ELMO, confirm the transaction and welcome to the family!"
    }
];

export function HowToBuy() {
    return (
        <section className="py-20 bg-black/20 relative overflow-hidden">
            {/* Parallax Background */}
            <motion.div className="absolute inset-0 z-0">
                <motion.div
                    animate={{ y: [0, 40, 0], rotate: [0, 180, 360] }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute top-20 left-1/4 w-32 h-32 bg-elmo-coral/20 rounded-full blur-2xl"
                />
                <motion.div
                    animate={{ y: [0, -40, 0], rotate: [360, 180, 0] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-20 right-1/4 w-40 h-40 bg-elmo-yellow/20 rounded-full blur-2xl"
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
                        How to <span className="text-elmo-coral">Buy</span>
                    </h2>
                    <p className="text-white/60 text-lg">Join the fuzzy revolution in 4 simple steps</p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card p-8 rounded-3xl relative group hover:bg-white/15 transition-colors"
                        >
                            <div className="absolute -top-6 left-8 w-12 h-12 bg-elmo-red rounded-full flex items-center justify-center text-2xl font-display font-bold text-white shadow-lg group-hover:scale-110 transition-transform">
                                {index + 1}
                            </div>

                            <div className="mt-6 mb-4 text-elmo-yellow">
                                <step.icon className="w-10 h-10" />
                            </div>

                            <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                            <p className="text-white/60 text-sm leading-relaxed">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <Button size="lg" variant="shiny" onClick={() => window.open("https://jup.ag/swap/SOL-ELMO_MINT_ADDRESS", "_blank")}>
                        Buy Now on Jupiter
                    </Button>
                </div>
            </div>
        </section>
    );
}
