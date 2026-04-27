import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Web3Context } from '../context/Web3Context';
import { ShieldCheck, Tractor, Globe, ArrowRight, Wallet, Package, ArrowDownToLine, Leaf } from 'lucide-react';

export default function Landing() {
  const { connectWallet } = useContext(Web3Context);
  const navigate = useNavigate();

  const handleEntry = async (role) => {
    await connectWallet(role);
    navigate('/app');
  };

  return (
    <div className="bg-zinc-50 text-zinc-900 font-sans selection:bg-green-600 selection:text-white">
      
      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-zinc-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Leaf className="text-green-600" size={28} />
            <div className="text-2xl font-black tracking-tighter text-green-900">AGRI-CHAIN.</div>
          </div>
          <div className="flex gap-4">
            <button onClick={() => handleEntry('farmer')} className="px-5 py-2 rounded-full border-2 border-zinc-900 font-bold hover:bg-zinc-100 transition hidden md:block">Farmer Login</button>
            <button onClick={() => handleEntry('customer')} className="px-5 py-2 rounded-full bg-green-600 text-white font-bold hover:bg-green-700 transition shadow-lg shadow-green-600/20">Buyer Login</button>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 min-h-[90vh]">
        <div className="lg:w-1/2 relative z-10">
          {/* <div className="inline-block bg-green-100 text-green-800 font-bold px-4 py-1.5 rounded-full text-sm mb-6 border border-green-200">
            🌾 Live on Local Testnet
          </div> */}
          <h1 className="text-6xl md:text-[5.5rem] font-black leading-[0.9] tracking-tighter mb-6">
            OWN <br/><span className="text-green-600">THE YIELD.</span>
          </h1>
          <p className="text-xl text-zinc-500 mb-8 max-w-lg font-medium leading-relaxed">
            From the fertile fields of Bihar to global markets. We eliminate the middlemen using immutable Ethereum smart contracts.
          </p>
          <div className="flex gap-4">
            <button onClick={() => handleEntry('farmer')} className="flex items-center gap-2 bg-zinc-900 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-zinc-800 transition shadow-xl">
              Start Selling <ArrowRight size={20} />
            </button>
          </div>
        </div>
        <div className="lg:w-1/2 w-full h-[600px] rounded-3xl overflow-hidden shadow-2xl relative">
          <img src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80" alt="Agriculture Drone" className="object-cover w-full h-full hover:scale-105 transition duration-700" />
          <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur p-4 rounded-2xl shadow-lg border border-white/50">
            <p className="font-black text-green-900 text-xl">100%</p>
            <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Direct to Consumer</p>
          </div>
        </div>
      </section>

      {/* --- THE PROBLEM VS SOLUTION SECTION --- */}
      <section className="py-24 bg-zinc-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-600/20 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">
          <div>
            <h2 className="text-4xl font-black mb-6 text-red-400">The Old Way</h2>
            <p className="text-zinc-400 text-lg mb-6 leading-relaxed">
              Traditional agriculture supply chains are broken. Farmers do the hardest work but lose up to 60% of their profits to distributors, wholesalers, and retail middlemen. Data is easily manipulated, and payments are delayed by months.
            </p>
          </div>
          <div>
            <h2 className="text-4xl font-black mb-6 text-green-400">The Agri-Chain Way</h2>
            <p className="text-zinc-400 text-lg mb-6 leading-relaxed">
              We replace the middleman with code. By utilizing Ethereum-based smart contracts, buyers purchase directly from the farm. Funds are held in a cryptographically secure escrow until the physical delivery is verified.
            </p>
          </div>
        </div>
      </section>

      {/* --- HOW IT WORKS (STEP BY STEP GUIDE) --- */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black tracking-tighter mb-4">How The Contract Works</h2>
            <p className="text-xl text-zinc-500 max-w-2xl mx-auto">A transparent, step-by-step breakdown of our decentralized supply chain flow.</p>
          </div>

          <div className="space-y-24">
            {/* Step 1 */}
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-1/2">
                <img src="https://cdn.pixabay.com/photo/2020/12/15/13/44/portrait-5833683_1280.jpg" alt="Farmer" className="rounded-3xl shadow-lg border border-zinc-100" />
              </div>
              <div className="md:w-1/2 space-y-6">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-4">
                  <Tractor size={32} />
                </div>
                <h3 className="text-4xl font-black">1. Farm Origin & Listing</h3>
                <p className="text-lg text-zinc-500 leading-relaxed">
                  The farmer connects their MetaMask wallet and lists the harvest. The crop's name, origin, quantity, and price in Ethereum (ETH) are permanently written to the blockchain, creating an immutable ID for tracking.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-12">
              <div className="md:w-1/2">
                <img src="https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=800&q=80" alt="Smart Contract Escrow" className="rounded-3xl shadow-lg border border-zinc-100" />
              </div>
              <div className="md:w-1/2 space-y-6">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-4">
                  <Wallet size={32} />
                </div>
                <h3 className="text-4xl font-black">2. Purchase & Escrow</h3>
                <p className="text-lg text-zinc-500 leading-relaxed">
                  A retail buyer browses the global marketplace and purchases the crop. The ETH is deducted from their wallet, but <strong>not sent to the farmer yet</strong>. The smart contract locks the funds in a secure, trustless escrow.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-1/2">
                <img src="https://cdn.pixabay.com/photo/2018/05/02/21/36/transport-3369756_1280.jpg" alt="Logistics Shipping" className="rounded-3xl shadow-lg border border-zinc-100" />
              </div>
              <div className="md:w-1/2 space-y-6">
                <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-4">
                  <Package size={32} />
                </div>
                <h3 className="text-4xl font-black">3. Logistics & Shipping</h3>
                <p className="text-lg text-zinc-500 leading-relaxed">
                  Seeing that the funds are secured in escrow, the farmer safely packages and ships the physical goods. They click "Ship Order" on their dashboard, updating the blockchain state so the buyer knows it is in transit.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-12">
              <div className="md:w-1/2">
                <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80" alt="Market Delivery" className="rounded-3xl shadow-lg border border-zinc-100" />
              </div>
              <div className="md:w-1/2 space-y-6">
                <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-4">
                  <ArrowDownToLine size={32} />
                </div>
                <h3 className="text-4xl font-black">4. Delivery & Payout</h3>
                <p className="text-lg text-zinc-500 leading-relaxed">
                  The buyer receives the fresh produce. Upon inspecting the quality, they click "Confirm Delivery". This final action triggers the smart contract to release the locked ETH directly into the farmer's wallet. Total transparency.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- IMAGE MARQUEE / QUALITY ASSURANCE --- */}
      <section className="py-20 bg-zinc-100 border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black">Supported Commodities</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="rounded-2xl overflow-hidden h-48 relative group">
              <img src="https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80" alt="Tomatoes" className="object-cover w-full h-full group-hover:scale-110 transition duration-500" />
              <div className="absolute inset-0 bg-black/40 flex items-end p-4"><span className="text-white font-bold">Organic Tomatoes</span></div>
            </div>
            <div className="rounded-2xl overflow-hidden h-48 relative group">
              <img src="https://images.unsplash.com/photo-1556801712-76c8eb07bbc9?auto=format&fit=crop&w=600&q=80" alt="Cabbage" className="object-cover w-full h-full group-hover:scale-110 transition duration-500" />
              <div className="absolute inset-0 bg-black/40 flex items-end p-4"><span className="text-white font-bold">Green Cabbage</span></div>
            </div>
            <div className="rounded-2xl overflow-hidden h-48 relative group">
              <img src="https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=600&q=80" alt="Peppers" className="object-cover w-full h-full group-hover:scale-110 transition duration-500" />
              <div className="absolute inset-0 bg-black/40 flex items-end p-4"><span className="text-white font-bold">Red Peppers</span></div>
            </div>
            <div className="rounded-2xl overflow-hidden h-48 relative group">
              <img src="https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=600&q=80" alt="Carrots" className="object-cover w-full h-full group-hover:scale-110 transition duration-500" />
              <div className="absolute inset-0 bg-black/40 flex items-end p-4"><span className="text-white font-bold">Fresh Carrots</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER CTA --- */}
      <footer className="bg-green-900 text-white py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <ShieldCheck size={64} className="mx-auto mb-8 text-green-400" />
          <h2 className="text-5xl font-black text-white mb-6 tracking-tighter">Ready to interact with the blockchain?</h2>
          <p className="text-green-200 text-xl mb-10">
            Ensure your MetaMask is configured to the Ganache Local Network and dive in.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button onClick={() => handleEntry('farmer')} className="px-8 py-4 rounded-full bg-white text-green-900 font-black hover:bg-green-50 transition shadow-xl">Connect as Farmer</button>
            <button onClick={() => handleEntry('customer')} className="px-8 py-4 rounded-full border border-green-400 font-black hover:bg-green-800 transition">Connect as Buyer</button>
          </div>
        </div>
      </footer>
    </div>
  );
}