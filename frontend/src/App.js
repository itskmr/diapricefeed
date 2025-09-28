import React, { useState, useEffect } from 'react';
import { ethers, BrowserProvider } from 'ethers';
import './App.css';

// ABI of the PriceFeedReader contract (only the functions we need)
const contractABI = [
  "function getEthUsdPrice() view returns (uint128, uint128)",
  "function getBtcUsdPrice() view returns (uint128, uint128)"
];

// Contract address will be updated after deployment
const CONTRACT_ADDRESS = "0x0000000000000000000000000000000000000000"; // Replace with deployed contract address

function App() {
  const [ethPrice, setEthPrice] = useState(null);
  const [btcPrice, setBtcPrice] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Request account connection to MetaMask
  async function connectWallet() {
    if (window.ethereum) {
      try {
        setLoading(true);
        setError(null);
        const [selectedAccount] = await window.ethereum.request({ method: 'eth_requestAccounts' });
        setAccount(selectedAccount);

        // Check and switch to Aurora Testnet if needed
        const auroraTestnetChainId = '0x4e454153'; // Hex for 1313161555
        if (window.ethereum.networkVersion !== "1313161555") {
          try {
            await window.ethereum.request({
              method: 'wallet_switchEthereumChain',
              params: [{ chainId: auroraTestnetChainId }]
            });
          } catch (switchError) {
            // This error code indicates that the chain has not been added to MetaMask
            if (switchError.code === 4902) {
              try {
                await window.ethereum.request({
                  method: 'wallet_addEthereumChain',
                  params: [{
                    chainId: auroraTestnetChainId,
                    chainName: 'Aurora Testnet',
                    nativeCurrency: {
                      name: 'ETH',
                      symbol: 'ETH',
                      decimals: 18
                    },
                    rpcUrls: ['https://testnet.aurora.dev'],
                    blockExplorerUrls: ['https://testnet.aurorascan.dev']
                  }]
                });
              } catch (addError) {
                setError("Please add Aurora Testnet to your MetaMask manually.");
                return;
              }
            } else {
              setError("Please switch to Aurora Testnet in MetaMask.");
              return;
            }
          }
        }

        // Fetch prices after successful connection
        await fetchPrices();
      } catch (error) {
        setError("Connection to MetaMask failed: " + error.message);
      } finally {
        setLoading(false);
      }
    } else {
      setError("MetaMask not found. Please install MetaMask extension.");
    }
  }

  // Function to fetch prices from the smart contract
  async function fetchPrices() {
    if (!window.ethereum || !CONTRACT_ADDRESS || CONTRACT_ADDRESS === "0x0000000000000000000000000000000000000000") {
      setError("Contract address not configured. Please deploy the contract first.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const provider = new BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(CONTRACT_ADDRESS, contractABI, provider);

      // Call contract view functions to get prices (value and timestamp)
      const [ethData, btcData] = await Promise.all([
        contract.getEthUsdPrice(),
        contract.getBtcUsdPrice()
      ]);

      const [ethValue, ethTimestamp] = ethData;
      const [btcValue] = btcData;

      // DIA oracle values are 5 decimal fixed-point, divide by 1e5 to get actual price
      const ethPriceUsd = Number(ethValue) / 100000;
      const btcPriceUsd = Number(btcValue) / 100000;

      setEthPrice(ethPriceUsd.toFixed(2));
      setBtcPrice(btcPriceUsd.toFixed(2));

      // Timestamps are Unix epoch seconds; convert to human-readable time
      const lastUpdateTime = new Date(Number(ethTimestamp) * 1000).toLocaleString();
      setLastUpdated(lastUpdateTime);
    } catch (err) {
      setError("Error fetching prices from contract: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  // Connect wallet on initial load (optional auto-connect)
  useEffect(() => {
    if (window.ethereum) {
      // Check if already connected
      window.ethereum.request({ method: 'eth_accounts' }).then(accounts => {
        if (accounts.length > 0) {
          setAccount(accounts[0]);
          fetchPrices();
        }
      });
    }
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>🌟 Aurora DIA Price Feed dApp</h1>
        <p>Real-time cryptocurrency prices from DIA oracle on Aurora Testnet</p>
      </header>

      <main className="App-main">
        {!account ? (
          <div className="connect-section">
            <button
              className="connect-button"
              onClick={connectWallet}
              disabled={loading}
            >
              {loading ? 'Connecting...' : '🔗 Connect MetaMask'}
            </button>
          </div>
        ) : (
          <div className="dashboard">
            <div className="account-info">
              <p><strong>Connected Wallet:</strong> {account.slice(0, 6)}...{account.slice(-4)}</p>
            </div>

            <div className="price-section">
              <div className="price-card">
                <h2>ETH/USD</h2>
                <div className="price-value">
                  {ethPrice ? `$${ethPrice}` : 'Loading...'}
                </div>
              </div>

              <div className="price-card">
                <h2>BTC/USD</h2>
                <div className="price-value">
                  {btcPrice ? `$${btcPrice}` : 'Loading...'}
                </div>
              </div>
            </div>

            {lastUpdated && (
              <div className="last-updated">
                <em>Last updated:</em> {lastUpdated}
              </div>
            )}

            <button
              className="refresh-button"
              onClick={fetchPrices}
              disabled={loading}
            >
              {loading ? '🔄 Refreshing...' : '🔄 Refresh Prices'}
            </button>
          </div>
        )}

        {error && (
          <div className="error-message">
            <p>⚠️ {error}</p>
          </div>
        )}
      </main>

      <footer className="App-footer">
        <p>Built with ❤️ on Aurora Testnet</p>
      </footer>
    </div>
  );
}

export default App;
