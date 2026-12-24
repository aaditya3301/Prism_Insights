# Prism Insights

An experimental MSP business intelligence dashboard that visualizes client profitability, licensing, sales, resource allocation, spending and vendor data. It includes a FastAPI data simulator and Next.js interfaces for analytics, reports and optional AWS Bedrock integrations.

## Stack

Next.js, React, TypeScript, Tailwind CSS, Python, FastAPI, AWS SDK and Bedrock.

## Local development

Use synthetic data in an isolated environment.

```bash
cd data-simulator
python -m venv .venv
# Activate the virtual environment for your OS.
pip install -r requirements.txt
python main.py
```

The simulator listens on port 8000. See [its README](data-simulator/README.md) for details. From the repository root:

```bash
npm ci
npm run dev -- --hostname 127.0.0.1
```

Visit [http://localhost:3000](http://localhost:3000). Set `SIMULATOR_URL` in the server environment if running a different simulator address. `PRISM_LOCAL_DEMO=true` explicitly permits local-only simulator/report access during development. Paid Bedrock calls always require a server-side `PRISM_API_TOKEN` bearer credential. Non-development simulator/report routes also require that token; integrate authenticated server-side access before deploying the dashboard. Never expose the token to browser JavaScript or commit AWS credentials. Do not point experiments at live customer data.

## Structure

- `src/app/`: dashboard views and API routes
- `src/lib/`: dashboard and simulator integration
- `data-simulator/`: FastAPI demonstration data source

The AI features and metrics are demonstrations, not verified accuracy or ROI guarantees. Review the authorization boundaries before using the dashboard with real business data. AWS calls can incur charges.

## License

Private and proprietary, as stated by the original repository documentation. Historical presentation material is preserved in the [previous README](https://github.com/aaditya3301/Prism_Insights/blob/51be2e6f8ae03033f3d3a29bda08d5ef075799d5/README.md).
