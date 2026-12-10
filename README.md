# Sway Farm Indexer

Created following the tutorial https://docs.envio.dev/docs/tutorial-indexing-fuel. The code matches the tutorial and uses envio 3.20.0.

_Please refer to the [documentation website](https://docs.envio.dev) for a thorough guide on all Envio indexer features_

## Local usage

Requires Node.js 22.15 or newer, [pnpm](https://pnpm.io/) and Docker.

1. Clone the repository

   ```sh
   git clone git@github.com:enviodev/sway-farm-indexer.git
   ```

2. Open it locally

   ```sh
   cd sway-farm-indexer
   ```

3. Install dependencies and generate types

   ```sh
   pnpm i
   pnpm codegen
   ```

4. Run the tests, or run the indexer

   ```sh
   pnpm test
   pnpm dev
   ```

5. Open http://localhost:8080 to see the GraphQL Playground. The local password is `testing`.

The ABI lives at `abis/swayfarm-abi.json`. The tutorial downloads it from that path, so don't move it.

For AI coding agents: see https://docs.envio.dev/docs/HyperIndex-LLM/hyperindex-complete for the current HyperIndex API.
