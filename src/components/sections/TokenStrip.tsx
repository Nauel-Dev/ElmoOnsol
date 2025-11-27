"use client";

import { useState, useEffect } from "react";
import { Copy } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getTokenData, type TokenData } from "@/lib/api";

// Contract addresses
const MINT_ADDRESS = "9Dzk4bF4qj7rdJ527LueJCBaGnC1dADXHXfNTziga7oT";

export function TokenStrip() {
    const [data, setData] = useState<TokenData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const tokenData = await getTokenData();
            if (tokenData) {
                setData(tokenData);
            }
            setLoading(false);
        };

        fetchData();
        const interval = setInterval(fetchData, 30000); // Update every 30 seconds for fresh data
        return () => clearInterval(interval);
    }, []);

    const copyAddress = () => {
        navigator.clipboard.writeText(MINT_ADDRESS);
        // In a real app, show a toast here
    };

    const price = data?.priceUsd ? `$${parseFloat(data.priceUsd).toFixed(6)}` : "$0.000420";
    const change = data?.priceChange?.h24 ?? 0;
    const mcap = data?.marketCap
        ? data.marketCap >= 1000000
            ? `$${(data.marketCap / 1000000).toFixed(2)}M`
            : `$${(data.marketCap / 1000).toFixed(0)}K`
        : "$420K";
    const liq = data?.liquidity?.usd
        ? data.liquidity.usd >= 1000000
            ? `$${(data.liquidity.usd / 1000000).toFixed(2)}M`
            : `$${(data.liquidity.usd / 1000).toFixed(0)}K`
        : "$69K";

    return (
        <div className="sticky top-0 z-50 w-full bg-elmo-dark/80 backdrop-blur-md border-b border-white/10">
            <div className="container mx-auto px-4 h-14 flex items-center justify-between text-sm">
                <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
                    <div className="flex items-center gap-2 text-white/80 whitespace-nowrap">
                        <span className="text-elmo-red font-bold">PRICE:</span>
                        <span className="font-mono">{price}</span>
                        <span className={`text-xs ${change >= 0 ? "text-green-500" : "text-red-500"}`}>
                            ({change >= 0 ? "+" : ""}{change}%)
                        </span>
                    </div>
                    <div className="flex items-center gap-2 text-white/80 whitespace-nowrap">
                        <span className="text-elmo-coral font-bold">MCAP:</span>
                        <span className="font-mono">{mcap}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/80 whitespace-nowrap">
                        <span className="text-elmo-yellow font-bold">LIQ:</span>
                        <span className="font-mono">{liq}</span>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                        <span className="text-xs text-white/50">CA:</span>
                        <span className="text-xs font-mono text-white/80 truncate max-w-[100px]">{MINT_ADDRESS.slice(0, 4)}...{MINT_ADDRESS.slice(-4)}</span>
                        <button onClick={copyAddress} className="hover:text-white transition-colors">
                            <Copy className="w-3 h-3" />
                        </button>
                    </div>

                    <div className="flex items-center gap-1">
                        <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => window.open("https://twitter.com", "_blank")}>
                            <span className="sr-only">Twitter</span>
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                        </Button>
                        <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => window.open("https://telegram.org", "_blank")}>
                            <span className="sr-only">Telegram</span>
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.743.051c-4.491.27-9.47 2.026-14.94 5.26a1.054 1.054 0 0 0-.088 1.885c7.424 3.18 11.577 5.922 12.454 8.229a1.05 1.05 0 0 0 1.088.624c.061-.003.12-.014.177-.033.76-.252 1.57-.618 2.43-1.098a1.05 1.05 0 0 0 .466-1.174c-.48-2.163-1.57-4.122-3.27-5.877a1.05 1.05 0 0 0-1.79.623c-.137 1.782.188 3.589.974 5.419a1.05 1.05 0 0 0 1.906-.38c-.066-.55-.103-1.106-.11-1.662a9.9 9.9 0 0 1 1.458 3.008zM9.33 11.072c.34-1.131.76-2.262 1.26-3.394a10.8 10.8 0 0 1 5.16-5.175c-2.385-1.06-5.07-1.404-7.796-1.004a11.9 11.9 0 0 1 1.376 9.573zm3.25 8.804c-1.53.54-3.13.81-4.73.81a11.9 11.9 0 0 1-11.24-7.98c2.26 1.11 4.71 1.92 7.25 2.4.52.1 1.05.18 1.58.24a10.8 10.8 0 0 1 7.14 4.53z" /></svg>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
