import { useState } from "react";

export default function AdminPanel({ contract, votingOpen, onUpdate }) {
  const [loading, setLoading] = useState(false);

  const toggle = async () => {
    setLoading(true);
    try {
      const tx = votingOpen ? await contract.closeVoting() : await contract.openVoting();
      await tx.wait();
      onUpdate();
    } catch (err) {
      alert("Error: " + (err.reason || err.message));
    }
    setLoading(false);
  };

  return (
    <div className="rounded-xl p-4 mb-6 flex items-center justify-between" style={{background: 'rgba(255,170,0,0.05)', border: '1px solid rgba(255,170,0,0.15)'}}>
      <div>
        <p className="text-xs font-mono text-yellow-400/70 uppercase tracking-widest">Admin Panel</p>
        <p className="text-white/50 text-sm mt-0.5">Status: <span className={votingOpen ? 'text-green-400' : 'text-red-400'}>{votingOpen ? 'Voting Berlangsung' : 'Voting Ditutup'}</span></p>
      </div>
      <button
        onClick={toggle}
        disabled={loading}
        className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${
          votingOpen ? 'bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30' : 'bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30'
        }`}
      >
        {loading ? '⟳ Loading...' : votingOpen ? 'Tutup Voting' : 'Buka Voting'}
      </button>
    </div>
  );
}