# VSMC — "Vercel for Smart Contracts" on Celo

Deploy smart contracts from any standard Hardhat GitHub repo to Celo in one click. Users connect Valora/MetaMask to sign and pay gas. The backend sandboxes compilation and returns artifacts for user-signed deploys.

## Features

- Celo-first UX (Alfajores/Mainnet), mobile-friendly
- GitHub OAuth: pick repo → validate Hardhat structure
- Sandboxed compile (Docker), build logs, artifact return
- One-contract deploy with simple constructors (string, uint256, address)
- shadcn UI + magic MCP-driven components; Composer Kit wallet-ready

## Quick start

```bash
npm install
cp .env.example .env.local # fill values
npm run dev
```

Open `http://localhost:3000`.

## Environment

See `SETUP.md` for full instructions.

## Roadmap

- Repo eligibility improvements (plugins, monorepos)
- Deploy history with Supabase
- Contract verification links
- Templates and CREATE2 factory (future)

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Code of Conduct

See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Security

See [SECURITY.md](SECURITY.md).

## License

This repository is made available under the Business Source License 1.1 (BUSL-1.1). Non‑production evaluation and internal testing are permitted. Production or commercial use requires a separate commercial license from the project owner. See [LICENSE](LICENSE). After the Change Date, the code transitions to Apache 2.0.
