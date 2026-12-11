# Arquitetura, Pipeline, Framework e Organograma — Lexora-Style Solana Due Diligence Agent

## Pipeline de Dados
`Input Token Address -> Coleta CoinGecko On-Chain -> Verificador Deterministico (V1-V5) -> Memo Ancorado com Fontes`

## Framework / Stack
- Next.js 16 + TypeScript + Zod + Route Handler (/api/audit) + CoinGecko Pro API
- Seguranca: `ENV_ONLY` (chave nunca versionada no repositorio)

## Organograma do Sistema
```mermaid
flowchart TD
  U["Usuario / Juiz"] --> UI["Interface / App (solana-dd-agent)"]
  UI --> API["Backend / Route Handler"]
  API --> CG["CoinGecko Pro API (Solana On-Chain)"]
  API --> SOL["Rede Solana (SPL / Pools / MWA)"]
  CG --> UI
```
