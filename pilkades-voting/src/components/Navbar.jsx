export default function Navbar({ account, votingOpen }) {
  return (
    <nav className="border-b border-white/5 px-6 py-4 sticky top-0 z-50" style={{background: 'rgba(8,12,16,0.9)', backdropFilter: 'blur(20px)'}}>
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black neon-text tracking-tighter">VOTE3</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm">
          <a href="#" className="text-white/40 hover:text-white transition font-medium">Beranda</a>
          <a href="#hasil" className="text-white/40 hover:text-white transition font-medium">Hasil</a>
          <a href="#" className="text-white/40 hover:text-white transition font-medium">Panduan</a>
        </div>

        {account && (
          <div className="flex items-center gap-3">
            <span className={`text-xs px-3 py-1 rounded-full font-medium ${votingOpen ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
              {votingOpen ? '● LIVE' : '● CLOSED'}
            </span>
            <span className="text-white/40 text-xs font-mono px-3 py-2 rounded-lg border border-white/5">
              {account.slice(0, 6)}...{account.slice(-4)}
            </span>
          </div>
        )}
      </div>
    </nav>
  );
}