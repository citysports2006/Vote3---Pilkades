export default function ConnectWallet({ onConnect }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center" style={{background: 'radial-gradient(ellipse at center, #0a1a0f 0%, #080c10 70%)'}}>
      <div className="mb-8">
        <div className="w-20 h-20 rounded-2xl mx-auto mb-6 flex items-center justify-center" style={{background: 'rgba(0,255,136,0.08)', border: '1px solid rgba(0,255,136,0.2)'}}>
          <span className="text-4xl">🦊</span>
        </div>
        <h1 className="text-6xl font-black text-white mb-2 tracking-tighter">VOTE3</h1>
        <p className="neon-text font-mono text-sm mb-2">// Desa Sukamaju</p>
        <p className="text-white/30 text-sm max-w-sm mx-auto mt-4">
          Platform e-voting transparan berbasis blockchain untuk pemilihan Kepala Desa
        </p>
      </div>

      <button
        onClick={onConnect}
        className="btn-neon px-10 py-4 rounded-2xl text-base font-bold tracking-wide"
      >
        Hubungkan MetaMask →
      </button>

      <p className="text-white/20 text-xs mt-6 font-mono">Powered by Ethereum · Sepolia Testnet</p>
    </div>
  );
}