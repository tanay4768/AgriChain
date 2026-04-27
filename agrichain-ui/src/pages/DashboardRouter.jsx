import { useContext, useEffect, useState } from 'react';
import { Web3Context } from '../context/Web3Context';
import { ethers } from 'ethers';
import { useNavigate } from 'react-router-dom';
// FIX 1: Swapped 'Weight' for 'Box' to ensure 100% compatibility with all Lucide versions
import { MapPin, Package, CheckCircle, Truck, Clock, ShieldCheck, Tag, Box, Leaf, Archive, Globe } from 'lucide-react';

const PREDEFINED_CROPS = {
  "Rice": "https://cdn.pixabay.com/photo/2017/08/09/11/30/rice-2614274_1280.jpg",
  "Makhana": "https://cdn.pixabay.com/photo/2022/08/23/08/39/fox-nuts-7405344_1280.jpg",
  "Mango": "https://cdn.pixabay.com/photo/2016/03/05/22/41/mango-1239347_1280.jpg",
  "Tomato": "https://cdn.pixabay.com/photo/2019/07/11/10/14/cherry-tomato-4330441_1280.jpg",
  "Wheat": "https://cdn.pixabay.com/photo/2016/07/10/22/16/wheat-1508654_1280.jpg",

};

const BIHAR_REGIONS = [
  "Patna, Bihar",
  "Muzaffarpur, Bihar",
  "Darbhanga, Bihar",
  "Bhagalpur, Bihar",
  "Samastipur, Bihar",
  "Nalanda, Bihar"
];

export default function DashboardRouter() {
  const { account, contract, role, disconnect } = useContext(Web3Context);
  const [crops, setCrops] = useState([]);
  const navigate = useNavigate();

  const loadCrops = async () => {
    if (!contract) return;
    try {
      const count = await contract.cropCount();
      const loadedCrops = [];
      for (let i = 1; i <= Number(count); i++) {
        const crop = await contract.crops(i);
        loadedCrops.push({
          id: Number(crop.id),
          name: crop.name,
          origin: crop.originLocation,
          price: ethers.formatEther(crop.price),
          quantity: Number(crop.quantityKG),
          farmer: crop.farmer,
          customer: crop.customer,
          state: Number(crop.state),
          image: PREDEFINED_CROPS[crop.name] || PREDEFINED_CROPS["Organic Red Peppers"] 
        });
      }
      setCrops(loadedCrops.reverse()); 
    } catch (error) {
      console.error("Blockchain load error:", error);
    }
  };

  useEffect(() => {
    loadCrops();
  }, [contract, account]);

  const handleLogout = () => {
    disconnect();
    navigate('/');
  };

  if (!account) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-50">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mb-4"></div>
      <p className="text-xl font-bold text-zinc-600">Connecting to Blockchain...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F5F3] font-sans selection:bg-green-600 selection:text-white pb-20">
      <nav className="bg-white border-b border-zinc-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img 
                src={role === 'farmer' ? "https://ui-avatars.com/api/?name=Farmer&background=166534&color=fff&size=150" : "https://ui-avatars.com/api/?name=Buyer&background=1e3a8a&color=fff&size=150"} 
                alt="Profile" 
                className="w-12 h-12 rounded-full object-cover border-2 border-green-100 shadow-sm" 
              />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div>
              <h2 className="text-xl font-black text-zinc-900">{role === 'farmer' ? 'Farm Operations Center' : 'Buyer Procurement Portal'}</h2>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-zinc-500 text-xs font-mono bg-zinc-100 px-2 py-0.5 rounded border border-zinc-200">{account.slice(0,6)}...{account.slice(-4)}</span>
                <span className="text-xs font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded flex items-center gap-1"><MapPin size={10}/> Patna, BR (IST)</span>
              </div>
            </div>
          </div>
          <button onClick={handleLogout} className="font-bold text-zinc-500 hover:text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg transition text-sm border border-transparent hover:border-red-200">Disconnect Wallet</button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 pt-8">
        {role === 'farmer' ? <FarmerView crops={crops} contract={contract} reload={loadCrops} account={account} /> : <CustomerView crops={crops} contract={contract} reload={loadCrops} account={account} />}
      </div>
    </div>
  );
}

// ==========================================
// FARMER DASHBOARD UI
// ==========================================
function FarmerView({ crops, contract, reload, account }) {
  const [form, setForm] = useState({ name: Object.keys(PREDEFINED_CROPS)[0], origin: BIHAR_REGIONS[0], price: '', qty: '' });

  const listCrop = async () => {
    if(!form.price || !form.qty) return alert("Please fill all fields");
    try {
      const tx = await contract.listCrop(form.name, form.origin, ethers.parseEther(form.price), form.qty);
      await tx.wait();
      setForm({...form, price: '', qty: ''}); 
      reload();
    } catch (e) {
      alert("Transaction failed or rejected.");
    }
  };

  const shipCrop = async (id) => {
    try {
      const tx = await contract.shipCrop(id);
      await tx.wait();
      reload();
    } catch (e) {
      alert("Error shipping crop.");
    }
  };

  // FIX 2: Added optional chaining (?.) to prevent crashes if Ganache ghosts the data
  const myCrops = crops.filter(c => c.farmer?.toLowerCase() === account?.toLowerCase());
  const activeCrops = myCrops.filter(c => c.state < 3);
  const deliveredCrops = myCrops.filter(c => c.state === 3);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
      <div className="xl:col-span-1">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-zinc-200 sticky top-24">
          <div className="flex items-center gap-2 mb-6">
            <Leaf className="text-green-600" size={24} />
            <h3 className="text-xl font-black text-zinc-900">List New Harvest</h3>
          </div>
          
          <div className="space-y-5">
            <div>
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1 block">Crop Category</label>
              <select className="w-full bg-zinc-50 border border-zinc-200 p-3 rounded-xl outline-none font-bold text-zinc-800 focus:ring-2 focus:ring-green-500 transition" value={form.name} onChange={e => setForm({...form, name: e.target.value})}>
                {Object.keys(PREDEFINED_CROPS).map(crop => (<option key={crop} value={crop}>{crop}</option>))}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1 block">Harvest Location (Origin)</label>
              <div className="relative">
                <MapPin size={18} className="absolute left-3 top-3.5 text-zinc-400" />
                <select className="w-full bg-zinc-50 border border-zinc-200 p-3 pl-10 rounded-xl outline-none font-bold text-zinc-800 focus:ring-2 focus:ring-green-500 transition" value={form.origin} onChange={e => setForm({...form, origin: e.target.value})}>
                  {BIHAR_REGIONS.map(region => (<option key={region} value={region}>{region}</option>))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1 block">Price (ETH)</label>
                <div className="relative">
                  <Tag size={16} className="absolute left-3 top-3.5 text-zinc-400" />
                  <input className="w-full bg-zinc-50 border border-zinc-200 p-3 pl-9 rounded-xl outline-none font-bold focus:ring-2 focus:ring-green-500 transition" placeholder="0.5" type="number" step="0.01" value={form.price} onChange={e => setForm({...form, price: e.target.value})} />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1 block">Volume (KG)</label>
                <div className="relative">
                  <Box size={16} className="absolute left-3 top-3.5 text-zinc-400" />
                  <input className="w-full bg-zinc-50 border border-zinc-200 p-3 pl-9 rounded-xl outline-none font-bold focus:ring-2 focus:ring-green-500 transition" placeholder="100" type="number" value={form.qty} onChange={e => setForm({...form, qty: e.target.value})} />
                </div>
              </div>
            </div>
            <button onClick={listCrop} className="w-full bg-zinc-900 text-white font-black py-4 rounded-xl hover:bg-green-600 transition duration-300 shadow-lg flex items-center justify-center gap-2">
              <CheckCircle size={20} /> Deploy Contract
            </button>
          </div>
        </div>
      </div>

      <div className="xl:col-span-2 space-y-10">
        <div>
          <h3 className="text-2xl font-black text-zinc-900 mb-6 flex items-center gap-2">
            <Clock className="text-orange-500" size={24}/> Active Supply Chain
          </h3>
          {activeCrops.length === 0 && (
            <div className="bg-white border border-dashed border-zinc-300 rounded-3xl p-12 text-center">
              <Package size={48} className="mx-auto text-zinc-300 mb-4" />
              <p className="text-zinc-500 font-bold text-lg">No active shipments.</p>
            </div>
          )}
          
          <div className="grid grid-cols-1 gap-4">
            {activeCrops.map(crop => (
              <div key={crop.id} className="bg-white p-5 rounded-2xl shadow-sm border border-zinc-200 flex flex-col sm:flex-row gap-6 items-center hover:shadow-md transition">
                <img src={crop.image} alt={crop.name} className="w-full sm:w-28 h-28 rounded-xl object-cover border border-zinc-100" />
                
                <div className="flex-grow w-full text-center sm:text-left">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-black text-xl text-zinc-900">{crop.name}</h4>
                    <span className="text-xs font-mono bg-zinc-100 px-2 py-1 rounded text-zinc-500 border border-zinc-200">ID: #{crop.id}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 justify-center sm:justify-start mb-2">
                    <span className="text-xs font-bold text-zinc-600 bg-zinc-100 px-2 py-1 rounded-md flex items-center gap-1"><MapPin size={12}/> {crop.origin}</span>
                    <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-1 rounded-md flex items-center gap-1"><Box size={12}/> {crop.quantity} KG</span>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md flex items-center gap-1"><Tag size={12}/> {crop.price} ETH</span>
                  </div>
                </div>

                <div className="w-full sm:w-auto flex flex-col items-center sm:items-end border-t sm:border-t-0 sm:border-l border-zinc-100 pt-4 sm:pt-0 sm:pl-6 min-w-[150px]">
                  {crop.state === 0 && (
                    <div className="flex flex-col items-center text-orange-500 text-center">
                      <Clock size={24} className="mb-1" />
                      <span className="text-xs font-bold uppercase tracking-wider">Awaiting Buyer</span>
                    </div>
                  )}
                  {crop.state === 1 && (
                    <button onClick={() => shipCrop(crop.id)} className="w-full bg-blue-600 text-white px-6 py-3 rounded-xl text-sm font-black hover:bg-blue-700 shadow-lg flex items-center justify-center gap-2 transition transform hover:-translate-y-0.5">
                      <Truck size={18} /> Ship Order
                    </button>
                  )}
                  {crop.state === 2 && (
                    <div className="flex flex-col items-center text-blue-600 text-center">
                      <Truck size={24} className="mb-1 animate-pulse" />
                      <span className="text-xs font-bold uppercase tracking-wider">In Transit</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {deliveredCrops.length > 0 && (
          <div>
            <h3 className="text-2xl font-black text-zinc-900 mb-6 flex items-center gap-2">
              <Archive className="text-green-600" size={24}/> Completed Deliveries
            </h3>
            <div className="grid grid-cols-1 gap-4 opacity-80">
              {deliveredCrops.map(crop => (
                <div key={crop.id} className="bg-zinc-100/50 p-4 rounded-2xl border border-zinc-200 flex items-center gap-4">
                  <img src={crop.image} alt={crop.name} className="w-16 h-16 rounded-xl object-cover grayscale" />
                  <div className="flex-grow">
                    <h4 className="font-bold text-lg text-zinc-800 line-through decoration-zinc-300">{crop.name}</h4>
                    <p className="text-xs text-zinc-500">{crop.price} ETH paid successfully</p>
                  </div>
                  <div className="flex flex-col items-center text-green-600 pr-4">
                    <ShieldCheck size={20} />
                    <span className="text-xs font-bold mt-1">Paid</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// CUSTOMER DASHBOARD UI
// ==========================================
function CustomerView({ crops, contract, reload, account }) {
  const buyCrop = async (id, price) => {
    try {
      const tx = await contract.buyCrop(id, { value: ethers.parseEther(price) });
      await tx.wait();
      reload();
    } catch (e) {
      alert("Purchase failed. Check MetaMask balance.");
    }
  };

  const receiveCrop = async (id) => {
    try {
      const tx = await contract.receiveCrop(id);
      await tx.wait();
      reload();
    } catch (e) {
      alert("Confirmation failed.");
    }
  };

  const availableCrops = crops.filter(c => c.state === 0);
  
  // FIX 2: Safely check for undefined customer address to prevent crashing
  const myPurchases = crops.filter(c => c.state > 0 && c.customer?.toLowerCase() === account?.toLowerCase());
  const activeDeliveries = myPurchases.filter(c => c.state === 1 || c.state === 2);
  const pastOrders = myPurchases.filter(c => c.state === 3);

  return (
    <div className="space-y-16">
      <div>
        <div className="flex items-center gap-3 mb-8">
          <Globe className="text-green-600" size={32} />
          <h3 className="text-3xl font-black text-zinc-900">Live Trade Market</h3>
        </div>
        
        {availableCrops.length === 0 && (
          <div className="bg-white border border-dashed border-zinc-300 rounded-3xl p-16 text-center">
            <Package size={48} className="mx-auto text-zinc-300 mb-4" />
            <p className="text-zinc-500 font-bold text-xl">The market is currently empty.</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {availableCrops.map(crop => (
            <div key={crop.id} className="bg-white rounded-3xl shadow-sm border border-zinc-200 overflow-hidden flex flex-col group hover:shadow-xl transition duration-500">
              <div className="h-56 overflow-hidden relative">
                <img src={crop.image} alt={crop.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-black text-zinc-800 shadow flex items-center gap-1">
                  <ShieldCheck size={14} className="text-green-600" /> Verified
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-black text-2xl text-zinc-900 leading-tight">{crop.name}</h4>
                    <p className="text-sm text-zinc-500 font-bold mt-1 flex items-center gap-1"><MapPin size={14}/> {crop.origin}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3 mb-8">
                  <div className="bg-zinc-50 border border-zinc-100 p-3 rounded-2xl">
                    <p className="text-xs font-bold text-zinc-400 uppercase mb-1 flex items-center gap-1"><Box size={12}/> Volume</p>
                    <p className="font-black text-zinc-900">{crop.quantity} KG</p>
                  </div>
                  <div className="bg-green-50 border border-green-100 p-3 rounded-2xl">
                    <p className="text-xs font-bold text-green-600 uppercase mb-1 flex items-center gap-1"><Tag size={12}/> Escrow</p>
                    <p className="font-black text-green-800">{crop.price} ETH</p>
                  </div>
                </div>
                
                <button onClick={() => buyCrop(crop.id, crop.price)} className="mt-auto w-full bg-zinc-900 text-white font-black py-4 rounded-xl hover:bg-green-600 transition flex justify-center items-center gap-2 shadow-lg">
                   Lock Funds & Buy
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeDeliveries.length > 0 && (
        <div className="pt-8 border-t border-zinc-200">
          <h3 className="text-2xl font-black text-zinc-900 mb-6 flex items-center gap-2">
            <Truck className="text-blue-600" size={24}/> Active Deliveries
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeDeliveries.map(crop => (
              <div key={crop.id} className="bg-white p-5 rounded-2xl shadow-sm border border-zinc-200 flex gap-5 items-center">
                <img src={crop.image} alt={crop.name} className="w-20 h-20 rounded-xl object-cover border border-zinc-100" />
                <div className="flex-grow">
                  <h4 className="font-bold text-lg text-zinc-900 leading-tight mb-1">{crop.name}</h4>
                  <p className="text-sm text-green-600 font-bold font-mono">{crop.price} ETH Escrowed</p>
                </div>
                <div className="pl-4 border-l border-zinc-100 min-w-[140px] flex flex-col justify-center items-center">
                  {crop.state === 1 && (
                    <div className="text-center">
                      <Clock size={20} className="mx-auto text-zinc-400 mb-1" />
                      <span className="text-xs font-bold text-zinc-500 uppercase">Farm Prepping</span>
                    </div>
                  )}
                  {crop.state === 2 && (
                    <button onClick={() => receiveCrop(crop.id)} className="w-full bg-green-600 text-white px-4 py-2.5 rounded-xl text-xs font-black hover:bg-green-700 shadow-md flex items-center justify-center gap-2 transition">
                      <CheckCircle size={16} /> Confirm Receipt
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {pastOrders.length > 0 && (
        <div className="pt-8 border-t border-zinc-200">
          <h3 className="text-2xl font-black text-zinc-900 mb-6 flex items-center gap-2">
            <Archive className="text-zinc-500" size={24}/> Past Orders
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 opacity-80">
            {pastOrders.map(crop => (
              <div key={crop.id} className="bg-zinc-100 p-4 rounded-2xl border border-zinc-200 flex gap-4 items-center">
                <img src={crop.image} alt={crop.name} className="w-12 h-12 rounded-lg object-cover grayscale" />
                <div>
                  <h4 className="font-bold text-zinc-800 line-through decoration-zinc-300">{crop.name}</h4>
                  <p className="text-xs text-zinc-500 mt-1 flex items-center gap-1">
                    <ShieldCheck size={12} className="text-green-600"/> Received & Paid
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}