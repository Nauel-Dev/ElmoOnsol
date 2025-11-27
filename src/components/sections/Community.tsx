"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Twitter, Send } from "lucide-react";

export function Community() {
    return (
        <footer className="py-20 bg-black/40 relative overflow-hidden">
            <div className="container mx-auto px-4 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto mb-16"
                >
                    <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
                        Join the <span className="text-elmo-red">Family</span>
                    </h2>
                    <p className="text-xl text-white/60 mb-8">
                        We are building the coziest community on Solana. Come say hi!
                    </p>

                    <div className="flex flex-wrap justify-center gap-4">
                        <Button
                            size="lg"
                            className="bg-[#1DA1F2] hover:bg-[#1DA1F2]/90 text-white"
                            onClick={() => window.open("https://x.com/i/communities/1991813052925112819", "_blank")}
                        >
                            <Twitter className="mr-2 w-5 h-5" />
                            X Community
                        </Button>
                        <Button
                            size="lg"
                            className="bg-[#229ED9] hover:bg-[#229ED9]/90 text-white"
                            onClick={() => window.open("https://t.me/Elmo_OnSol", "_blank")}
                        >
                            <Send className="mr-2 w-5 h-5" />
                            Telegram
                        </Button>
                    </div>
                </motion.div>

                <div className="border-t border-white/10 pt-8 text-center text-sm text-white/40">
                    <p>© 2025 Elmo. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
