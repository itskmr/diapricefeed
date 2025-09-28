# 🌟 Aurora DIA Price Feed dApp

A full-stack decentralized application that displays real-time cryptocurrency prices using DIA's price oracle on Aurora Testnet.

## 🚀 Features

- **Real-time Price Feeds**: Get live ETH/USD and BTC/USD prices from DIA oracle
- **Aurora Testnet Integration**: Built specifically for Aurora's EVM-compatible blockchain
- **MetaMask Integration**: Connect your wallet and interact with the dApp
- **Automatic Network Detection**: Automatically prompts to switch to Aurora Testnet
- **Refresh Functionality**: Manual refresh button to get the latest prices
- **Responsive Design**: Beautiful UI that works on desktop and mobile

## 🏗️ Architecture

### Smart Contract (Solidity)
- **PriceFeedReader.sol**: Interfaces with DIA oracle contract on Aurora Testnet
- Reads price data for ETH/USD and BTC/USD pairs
- Includes owner functionality for oracle address updates

### Frontend (React + Ethers.js)
- **MetaMask Integration**: Connect wallet and switch networks automatically
- **Real-time Updates**: Fetch and display latest prices from the oracle
- **Error Handling**: Comprehensive error handling for network and contract issues
- **Modern UI**: Clean, responsive design with loading states

## 📋 Prerequisites

- **Node.js** (v16 or higher)
- **MetaMask** browser extension
- **Aurora Testnet ETH** for gas fees (get from faucet)

## 🛠️ Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Clone the repository
git clone <your-repo-url>
cd aurora-dia-pricefeed-dapp

# Install root dependencies (Hardhat, etc.)
npm install

# Install frontend dependencies
npm run frontend:install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```env
# Your wallet private key (must have Aurora Testnet ETH)
PRIVATE_KEY=your_private_key_here

# Optional: Custom RPC URL
AURORA_TESTNET_RPC_URL=https://testnet.aurora.dev
```

### 3. Find DIA Oracle Address

**Important**: You need to find the correct DIA oracle contract address for Aurora Testnet.

1. Check [Aurora Documentation](https://docs.aurora.dev/dev-tools/oracles)
2. Check [DIA Documentation](https://docs.diadata.org/)
3. Look for testnet-specific oracle addresses

For Aurora mainnet, the address is: `0xf4e9C0697c6B35fbDe5a17DB93196Afd7aDFe84f`

### 4. Update Oracle Address

In `scripts/deploy.js`, replace the placeholder oracle address:

```javascript
const DIA_ORACLE_ADDRESS = "0xYOUR_ACTUAL_ORACLE_ADDRESS_HERE";
```

### 5. Deploy Smart Contract

```bash
# Compile the contract
npm run compile

# Deploy to Aurora Testnet
npm run deploy
```

**Note**: Make sure your wallet has Aurora Testnet ETH for gas fees. You can get testnet ETH from the [Aurora Testnet Faucet](https://faucet.aurora.dev/).

### 6. Update Frontend Contract Address

After deployment, copy the deployed contract address from the terminal output and update it in:

- `frontend/src/App.js` (line 15): Replace `CONTRACT_ADDRESS` with your deployed address

### 7. Deploy Frontend

```bash
# Build the React app
npm run frontend:build

# Deploy to Vercel (or your preferred hosting)
npm run frontend:deploy
```

## 🚀 Usage

### For Users

1. **Visit the deployed frontend URL**
2. **Connect MetaMask**: Click "Connect MetaMask" button
3. **Switch to Aurora Testnet**: The app will automatically prompt you to switch networks
4. **View Prices**: See real-time ETH/USD and BTC/USD prices
5. **Refresh**: Click "Refresh Prices" to get the latest data

### For Developers

```bash
# Start local development server
npm run frontend:start

# Test contract functions
npx hardhat test

# Deploy to different networks
npx hardhat run scripts/deploy.js --network aurora_testnet
```

## 📁 Project Structure

```
/
├── contracts/
│   └── PriceFeedReader.sol          # Smart contract
├── scripts/
│   └── deploy.js                    # Deployment script
├── frontend/
│   ├── public/
│   │   └── index.html              # React app entry
│   ├── src/
│   │   ├── App.js                  # Main React component
│   │   ├── App.css                 # Styling
│   │   └── index.js                # React entry point
│   └── package.json                # Frontend dependencies
├── hardhat.config.js               # Hardhat configuration
├── package.json                    # Root dependencies
└── README.md                       # This file
```

## 🔧 Configuration

### Hardhat Networks

The project is configured for Aurora Testnet with:
- **Chain ID**: 1313161555
- **RPC URL**: https://testnet.aurora.dev
- **Currency**: ETH

### Contract Functions

- `getEthUsdPrice()`: Returns (price, timestamp) for ETH/USD
- `getBtcUsdPrice()`: Returns (price, timestamp) for BTC/USD
- `setOracleAddress()`: Update oracle contract address (owner only)

### Price Format

DIA oracle returns prices in 5 decimal fixed-point format. The frontend automatically converts:
- Raw value: `1845230000` (represents 18452.30000)
- Display value: `$18,452.30` (divided by 100,000)

## 🌐 Supported Networks

- **Aurora Testnet**: Primary development network
- **Aurora Mainnet**: Production network (update oracle address accordingly)

## 🔒 Security Considerations

- Contract is **read-only** for price fetching (no state modifications)
- Oracle address can only be updated by contract owner
- All price data comes directly from DIA's decentralized oracle network
- No user funds are handled by the contract

## 📊 API Reference

### Contract ABI

```javascript
const contractABI = [
  "function getEthUsdPrice() view returns (uint128, uint128)",
  "function getBtcUsdPrice() view returns (uint128, uint128)",
  "function setOracleAddress(address newOracle) external"
];
```

### MetaMask Integration

- Automatic network detection and switching
- Wallet connection handling
- Error handling for unsupported networks

## 🚨 Troubleshooting

### Common Issues

1. **"Contract address not configured"**
   - Update `CONTRACT_ADDRESS` in `frontend/src/App.js`

2. **"Error fetching prices"**
   - Check if the DIA oracle address is correct
   - Verify you're connected to Aurora Testnet
   - Ensure the contract is deployed and accessible

3. **MetaMask connection issues**
   - Make sure MetaMask is installed and unlocked
   - Check if you're on the correct network
   - Try refreshing the page

4. **Deployment fails**
   - Ensure you have Aurora Testnet ETH in your wallet
   - Check your RPC URL and network configuration
   - Verify your private key is correct

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- **DIA**: For providing decentralized price oracle data
- **Aurora**: For the EVM-compatible blockchain infrastructure
- **Hardhat**: For smart contract development tools
- **Ethers.js**: For blockchain interaction library

## 📞 Support

For issues and questions:
1. Check the troubleshooting section above
2. Review the Aurora and DIA documentation
3. Create an issue in the GitHub repository

---

**Built with ❤️ for the Aurora ecosystem**
