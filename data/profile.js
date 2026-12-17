export const SITE = {
  handle: 'Querty',
  domain: 'querty.me',
  url: 'https://querty.me',
  title: 'Querty — Systems & Rust Backend Engineer',
  description:
    'Systems & Rust backend engineer focused on Linux infrastructure, low-latency networking, and security.',
  tagline:
    "I'm a systems and Rust backend engineer focused on Linux infrastructure, low-latency networking, and security.",
  bio: 'Co-founder & CTO at Altitude Labs. Previously an enterprise pentester at Advens.',
  availability:
    'Open to Rust backend, systems, or infrastructure roles — reach out by email or on X.',
  logo: '/carapuce.png',
  links: {
    github: 'https://github.com/Quertyy',
    x: 'https://x.com/quertyeth',
    email: 'mailto:quuertyy@protonmail.com',
    emailDisplay: 'quuertyy@protonmail.com',
  },
};

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'infra', label: 'Linux & Infra' },
  { id: 'rust', label: 'Rust' },
  { id: 'oss', label: 'Open Source' },
];

export const PROJECTS = [
  {
    id: 'caerus',
    name: 'caerus',
    category: 'rust',
    tags: ['Rust', 'Solana', 'Agave', 'TypeScript'],
    stars: null,
    private: true,
    featured: true,
    url: null,
    summary:
      'Personal Solana MEV searcher and solver for atomic arbitrage across 15 DEXs and proprietary AMMs (~2 ms update-to-submission on two-leg USDC/SOL routes, sub-millisecond on smaller graphs).',
    details:
      'Includes an on-chain executor that rejects unprofitable trades, a modified Agave validator for in-node simulation, deterministic replay and backtesting on mainnet data, and a web ops console UI.',
  },
  {
    id: 'agent-devbox',
    name: 'agent-devbox',
    category: 'infra',
    tags: ['Ansible', 'Linux', 'nftables', 'iron-proxy'],
    stars: null,
    featured: true,
    url: 'https://github.com/Quertyy/agent-devbox',
    summary:
      'Ansible playbook built on top of Paradigm’s open-source iron-proxy to isolate AI coding agents on a Linux dev server without exposing credentials or unrestricted network access.',
    details:
      'Splits the host into three privilege zones (admin, agent, proxy). The agent user only sees placeholder tokens; Paradigm’s open-source iron-proxy injects real credentials on allowlisted hosts while nftables blocks and logs all other outbound traffic.',
  },
  {
    id: 'hyperliquid-stream',
    name: 'hyperliquid-stream',
    category: 'rust',
    tags: ['Rust', 'P2P', 'WebSocket'],
    stars: 9,
    featured: true,
    url: 'https://github.com/Quertyy/hyperliquid-stream',
    summary:
      'Rust CLI and async library streaming Hyperliquid P2P mempool and blocks directly from peers without running a full node.',
    details:
      'Outputs JSON lines or exposes a WebSocket API for orders, cancels, transfers, and EVM transactions prior to block inclusion.',
  },
  {
    id: 'reth-private-transaction',
    name: 'reth-private-transaction',
    category: 'rust',
    tags: ['Rust', 'reth', 'JSON-RPC'],
    stars: 40,
    featured: true,
    url: 'https://github.com/Quertyy/reth-private-transaction',
    summary:
      'Custom reth RPC extension routing signed transactions directly to block builders to bypass the public mempool.',
    details:
      'Adds eth_sendPrivateRawTransaction to the standard Ethereum JSON-RPC surface, forwarding directly to Titan, Beaverbuild, and rsync-builder to reduce frontrunning and sandwich exposure.',
  },
  {
    id: 'rpc-peering-infra',
    name: 'multi-region-aws-infra',
    category: 'infra',
    tags: ['AWS', 'VPC', 'OpenVPN', 'Linux', 'Ansible'],
    stars: null,
    private: true,
    featured: true,
    url: null,
    summary:
      'Multi-region AWS infrastructure hosting RPC and archive nodes across isolated VPCs, secured behind an internal OpenVPN access layer with centralized telemetry.',
    details:
      'Operated dedicated monitoring instances ingesting logs, traces, and metrics (Loki, Tempo, Prometheus, Grafana), automated Linux provisioning with Ansible, handled on-call archive-node recovery, and delivered a low-latency Hyperliquid P2P peering service for trading firms cutting network latency by 50–60 ms.',
  },
  {
    id: 'clickhouse-evm-indexer',
    name: 'clickhouse-evm-indexer',
    category: 'rust',
    tags: ['Rust', 'ClickHouse', 'EVM'],
    stars: null,
    private: true,
    featured: false,
    url: null,
    summary:
      'High-throughput Rust EVM indexer backed by ClickHouse for real-time ingestion of swaps, liquidity pools, transfers, and security events.',
    details:
      'Designed for analytical queries over on-chain activity with batched columnar inserts and reorg-safe block ingestion.',
  },
  {
    id: 'solana-swap-router',
    name: 'solana-swap-router',
    category: 'rust',
    tags: ['Rust', 'gRPC', 'Solana'],
    stars: null,
    private: true,
    featured: false,
    url: null,
    summary:
      'Low-latency Solana swap-routing service written in Rust, reaching 15k requests/s in load tests at ~1 ms p99 from gRPC receipt to quote response.',
    details:
      'Maintains in-memory pool state for fast multi-hop quote calculation over gRPC.',
  },
  {
    id: 'reth-monitor',
    name: 'reth-monitor',
    category: 'infra',
    tags: ['Docker', 'Prometheus', 'Grafana', 'Alertmanager'],
    stars: 7,
    featured: false,
    url: 'https://github.com/Quertyy/reth-monitor',
    summary:
      'Docker Compose observability stack for Ethereum reth nodes with dashboards and Alertmanager notifications.',
    details:
      'Pre-wired Prometheus scraping, Grafana node health dashboards, and Discord webhook alerting via Alertmanager for production RPC operations.',
  },
  {
    id: 'reth-tax',
    name: 'reth-tax',
    category: 'rust',
    tags: ['Rust', 'REVM', 'reth'],
    stars: 17,
    featured: false,
    url: 'https://github.com/Quertyy/reth-tax',
    summary:
      'Custom reth RPC method (eth_tokenTax) simulating swaps inside REVM to detect ERC-20 transfer taxes.',
    details:
      'Hooks into reth modularity to inspect token/WETH pair swap behavior locally without sending on-chain transactions.',
  },
  {
    id: 'rinterpreter',
    name: 'rinterpreter',
    category: 'rust',
    tags: ['Rust', 'Compilers'],
    stars: null,
    featured: false,
    url: 'https://github.com/Quertyy/rinterpreter',
    summary:
      'Tree-walking language interpreter implemented from scratch in Rust (lexer, parser, AST, and evaluator).',
    details: null,
  },
  {
    id: 'simple-ftp',
    name: 'simple-ftp',
    category: 'infra',
    tags: ['C', 'Sockets', 'Linux'],
    stars: null,
    featured: false,
    url: 'https://github.com/Quertyy/simple-ftp',
    summary:
      'Minimal FTP server and client written in C using raw POSIX TCP sockets on Linux.',
    details: null,
  },
];

export const OSS_CONTRIBUTIONS = [
  {
    repo: 'Polymarket/rs-clob-client',
    role: 'PR #26',
    url: 'https://github.com/Polymarket/rs-clob-client/pull/26',
    description: 'Implemented the initial WebSocket client for the official Rust CLOB SDK.',
  },
  {
    repo: 'hl-archive-node/nanoreth',
    role: 'PRs',
    url: 'https://github.com/hl-archive-node/nanoreth/pulls?q=author:Quertyy',
    description: 'Chain-recovery hotfixes and custom RPC methods for the community HyperEVM archive node.',
  },
  {
    repo: 'paradigmxyz/reth',
    role: 'Upstream PRs',
    url: 'https://github.com/paradigmxyz/reth/pulls?q=author:Quertyy',
    description: 'Upstream Rust contributions to Paradigm’s Ethereum execution client.',
  },
  {
    repo: 'altitude-labs/altitrace',
    role: 'Hackathon Prize',
    url: 'https://github.com/altitude-labs/altitrace',
    description: 'HyperEVM transaction simulator; won a prize at the Hyperliquid Community Hackathon.',
  },
];

export const EXPERIENCE = [
  {
    role: 'Co-founder & CTO',
    company: 'Altitude Labs',
    companyUrl: 'https://reachaltitude.xyz/',
    period: 'Feb 2024 — Present',
    location: 'Remote',
    highlights: [
      'Own technical direction and cloud/Linux operations as CTO, leading three engineers shipping a trading terminal with 1,000+ users.',
      'Architected the company’s multi-region AWS footprint (isolated VPCs, internal OpenVPN access, centralized Loki/Tempo/Prometheus/Grafana telemetry) and on-call incident recovery.',
      'Launched a commercial Hyperliquid P2P peering service for trading firms, cutting network latency by 50–60 ms.',
      'Designed and shipped core Rust data and execution services (ClickHouse EVM indexer, 15k req/s gRPC swap router at ~1 ms p99).',
    ],
  },
  {
    role: 'Systems & Security Consultant',
    company: 'Freelance',
    companyUrl: null,
    period: 'Jan 2022 — Feb 2025',
    location: 'Remote',
    highlights: [
      'Delivered DeFi smart contracts (Solidity, Foundry), automation backends, and web tooling for clients.',
      'Advised a French crypto-asset service provider on security processes ahead of its AMF (PSAN) registration.',
    ],
  },
  {
    role: 'Security Auditor (Penetration Testing)',
    company: 'Advens',
    companyUrl: 'https://www.advens.com/',
    period: 'Jul 2021 — Dec 2023',
    location: 'Paris',
    highlights: [
      'Conducted web, mobile, and infrastructure penetration tests for enterprise clients; delivered remediation reports.',
    ],
  },
];

export const CORE_STACK = [
  {
    group: 'Systems & Infra',
    items: ['Linux', 'AWS', 'VPC', 'OpenVPN', 'Ansible', 'Docker', 'Prometheus', 'Grafana', 'Loki', 'Tempo', 'ClickHouse'],
  },
  {
    group: 'Backend & Networking',
    items: ['Rust', 'TypeScript', 'Python', 'gRPC', 'WebSockets', 'P2P Networking'],
  },
  {
    group: 'Security & Protocols',
    items: ['Penetration Testing', 'Reverse Engineering', 'EVM / reth', 'Solidity', 'Solana'],
  },
];
