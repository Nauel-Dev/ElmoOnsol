export interface TokenData {
    priceUsd: string;
    priceChange: {
        h1: number;
        h24: number;
        h6: number;
        m5: number;
    };
    liquidity: {
        usd: number;
        base: number;
        quote: number;
    };
    fdv: number;
    marketCap: number;
    pairAddress: string;
    volume24h: number;
}

// Correct pair address from DexScreener embed
const PAIR_ADDRESS = "9Dzk4bF4qj7rdJ527LueJCBaGnC1dADXHXfNTziga7oT";

export async function getTokenData(): Promise<TokenData | null> {
    try {
        // Using Nanobana API for Solana token data
        const res = await fetch(`https://api.nanobana.com/pair-data/${PAIR_ADDRESS}`, {
            next: { revalidate: 30 }, // Cache for 30 seconds for real-time data
        });

        if (!res.ok) {
            // Fallback to DexScreener if Nanobana fails
            return getDexScreenerData();
        }

        const data = await res.json();

        return {
            priceUsd: data.price_usd || "0",
            priceChange: {
                h1: data.price_change_1h || 0,
                h24: data.price_change_24h || 0,
                h6: data.price_change_6h || 0,
                m5: data.price_change_5m || 0,
            },
            liquidity: {
                usd: data.liquidity_usd || 0,
                base: data.liquidity_base || 0,
                quote: data.liquidity_quote || 0,
            },
            fdv: data.fdv || 0,
            marketCap: data.market_cap || 0,
            pairAddress: PAIR_ADDRESS,
            volume24h: data.volume_24h || 0,
        };
    } catch (error) {
        console.error("Failed to fetch token data from Nanobana:", error);
        return getDexScreenerData();
    }
}

async function getDexScreenerData(): Promise<TokenData | null> {
    try {
        const res = await fetch(`https://api.dexscreener.com/latest/dex/pairs/solana/${PAIR_ADDRESS}`, {
            next: { revalidate: 30 },
        });

        if (!res.ok) return null;

        const data = await res.json();
        const pair = data.pairs?.[0];

        if (!pair) return null;

        return {
            priceUsd: pair.priceUsd,
            priceChange: pair.priceChange,
            liquidity: pair.liquidity,
            fdv: pair.fdv,
            marketCap: pair.marketCap || pair.fdv,
            pairAddress: pair.pairAddress,
            volume24h: pair.volume?.h24 || 0,
        };
    } catch (error) {
        console.error("Failed to fetch token data from DexScreener:", error);
        return null;
    }
}
