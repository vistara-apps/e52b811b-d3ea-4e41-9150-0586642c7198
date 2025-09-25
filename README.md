# Culinary Clicks

**Clip, Cook, Connect: Your Live Culinary Studio**

A live streaming platform for culinary enthusiasts to easily clip recipes, join virtual cooking rooms, and engage with hosts, with integrated crypto payments and NFT ownership.

## 🚀 Features

### Core Features
- **Live Stream Clipping Tool**: Capture and segment specific recipe portions from live cooking sessions
- **Ticketed Virtual Cooking Rooms**: Exclusive live cooking sessions with crypto payments via Coinbase Pay on Base
- **Crypto Tipping**: Send crypto tips directly to favorite hosts during live sessions
- **NFT Recipe Ownership**: Mint unique recipes as NFTs with verifiable ownership and potential royalties
- **Discoverability & Host Profiles**: Browse and search for live cooking sessions and hosts
- **Downloadable Recipe Cards**: Receive shareable recipe cards after attending sessions

### Technical Features
- **Base Network Integration**: Built on Base for fast, low-cost transactions
- **Wallet Integration**: Coinbase Wallet and MetaMask support
- **Farcaster Frames**: In-frame actions for clipping and tipping
- **Responsive Design**: Mobile-first design with culinary-themed UI
- **Real-time Chat**: Live chat functionality during streams

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with custom culinary theme
- **Wallet Integration**: Wagmi, Coinbase Wallet SDK
- **Payments**: Coinbase Commerce API
- **Streaming**: Mux (planned integration)
- **NFTs**: ERC-721 on Base network
- **UI Components**: Radix UI primitives
- **State Management**: React Query for server state

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/vistara-apps/e52b811b-d3ea-4e41-9150-0586642c7198.git
   cd culinary-clicks
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```

   Fill in the required environment variables:
   ```env
   # Coinbase Commerce API
   COINBASE_COMMERCE_API_KEY=your_coinbase_commerce_api_key_here
   COINBASE_COMMERCE_WEBHOOK_SECRET=your_webhook_secret_here

   # WalletConnect
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id_here

   # Base Network
   NEXT_PUBLIC_BASE_RPC_URL=https://mainnet.base.org
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### Coinbase Commerce Setup
1. Create a Coinbase Commerce account
2. Generate API keys and webhook secret
3. Configure webhook URL: `https://yourdomain.com/api/webhooks/coinbase`

### WalletConnect Setup
1. Create a project at [WalletConnect Cloud](https://cloud.walletconnect.com/)
2. Get your Project ID
3. Add it to your environment variables

## 📁 Project Structure

```
culinary-clicks/
├── app/                          # Next.js app directory
│   ├── api/                      # API routes
│   │   ├── recipes/             # Recipe endpoints
│   │   ├── streams/             # Stream endpoints
│   │   └── webhooks/            # Webhook handlers
│   ├── components/              # React components
│   │   ├── ui/                  # Reusable UI components
│   │   └── wallet/              # Wallet-related components
│   ├── lib/                     # Utility libraries
│   │   ├── types/               # TypeScript type definitions
│   │   └── wallet/              # Wallet integration
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Home page
├── components/                  # Shared components
│   ├── providers.tsx            # App providers (Wagmi, Query)
│   └── ThemeProvider.tsx        # Theme provider
├── lib/                         # Shared utilities
│   └── utils.ts                 # Utility functions
├── public/                      # Static assets
└── package.json                 # Dependencies
```

## 🎨 Design System

### Colors
- **Primary**: Warm red (`hsl(350, 70%, 50%)`) for culinary theme
- **Secondary**: Teal accent (`hsl(180, 70%, 50%)`)
- **Background**: Light cream (`hsl(0, 0%, 98%)`)
- **Text**: Dark (`hsl(0, 0%, 10%)`)

### Typography
- **Font Family**: Inter, sans-serif
- **Display**: 2.5rem, 600 weight
- **Heading**: 1.75rem, 600 weight
- **Body**: 1rem, 400 weight

### Components
- **AppShell**: Main layout wrapper
- **VideoStreamPlayer**: Live stream display with controls
- **ClipButton**: Stream clipping interface
- **ChatWindow**: Live chat functionality
- **RecipeCard**: Recipe display with NFT integration
- **HostProfileCard**: Creator profile display
- **ConnectWalletButton**: Wallet connection interface
- **TipButton**: Crypto tipping interface
- **TicketBuyButton**: Stream ticket purchase

## 🔐 API Documentation

### Streams API
- `GET /api/streams` - Get all streams
- `POST /api/streams` - Create new stream

### Recipes API
- `GET /api/recipes` - Get all recipes
- `POST /api/recipes` - Create new recipe

### Webhooks
- `POST /api/webhooks/coinbase` - Coinbase Commerce webhook handler

## 🚀 Deployment

### Environment Variables for Production
```env
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://yourdomain.com
COINBASE_COMMERCE_API_KEY=your_production_api_key
COINBASE_COMMERCE_WEBHOOK_SECRET=your_production_webhook_secret
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_production_project_id
NEXT_PUBLIC_BASE_RPC_URL=https://mainnet.base.org
```

### Build and Deploy
```bash
npm run build
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built on the Base network
- Powered by Coinbase Commerce
- UI components from Radix UI
- Icons from Lucide React

## 📞 Support

For support, email support@culinary-clicks.com or join our Discord community.

---

**Made with ❤️ for culinary creators and food enthusiasts**

