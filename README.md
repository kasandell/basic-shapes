# Basic Shapes

Design wavetable synthesizers from text using AI.

## About

Basic Shapes is a web application that uses AI to generate wavetable synthesizer presets from natural language descriptions. Describe the sound you want, and the AI will create a synthesizer configuration for you.

## Tech Stack

- [Next.js](https://nextjs.org/) - React framework
- [Supabase](https://supabase.com/) - Database and authentication
- [Stripe](https://stripe.com/) - Payments
- [Anthropic Claude](https://anthropic.com/) - AI model

## Local Development

### Prerequisites

- Node.js 18+
- pnpm
- Docker (for local Supabase)
- Stripe CLI

### Setup

1. Clone the repo
2. Copy environment files:
   ```bash
   cp .env.example .env
   cp .env.local.example .env.local
   ```
3. Fill in your environment variables
4. Install dependencies:
   ```bash
   pnpm install
   ```
5. Start local Supabase:
   ```bash
   pnpm supabase:start
   ```
6. Start the dev server:
   ```bash
   pnpm dev
   ```

## License

AGPL-3.0 - See [LICENSE](LICENSE) for details.
