# VeriGecko — Verifiable Solana Due Diligence Agent

> **Data by CoinGecko API** | Hackathon Long Tail (CoinGecko API x Superteam Solana)

## Descricao
Agente de Due Diligence verificavel para tokens Solana: gera memorando tecnico onde cada numero e ancorado e rastreavel diretamente a resposta da CoinGecko API (zero alucinacao).

## O que e novo desde 01/12/2026
- Projeto criado integralmente para o Hackathon Long Tail (janela 01/12/2026 a 15/12/2026).

## How CoinGecko API is used
Consome /onchain/networks/solana/tokens/{addr}, /info e /top_holders (ate 40 holders na Solana) + CoinGecko MCP.

## How Solana is used
Audita enderecos de tokens SPL e pools Solana (Raydium, Orca, Meteora), verificando liquidez, idade do pool e concentracao.

## Setup local
1. Copie `.env.example` para `.env.local` e preencha `COINGECKO_API_KEY`.
2. Instale dependencias: `npm install`
3. Rode localmente: `npm run dev`
