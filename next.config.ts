import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Saída standalone apenas fora da Vercel (a Vercel cuida do empacotamento)
  ...(process.env.VERCEL ? {} : { output: "standalone" as const }),
  // As imagens oficiais (bandeira e brasão) são SVGs autocontidos —
  // servidos diretamente, sem passar pelo otimizador.
  images: {
    unoptimized: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
