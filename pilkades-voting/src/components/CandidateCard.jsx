const AVATARS = [
  "https://api.dicebear.com/7.x/avataaars/svg?seed=ahmad&backgroundColor=0a1a0f",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=siti&backgroundColor=0a0a1a",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=budi&backgroundColor=0a1515",
];

export default function CandidateCard({ candidate, index, onVote, hasVoted, votingOpen, loading }) {
  const canVote = votingOpen && !hasVoted;

  return (
    <div className="card-bg rounded-2xl overflow-hidden flex flex-col hover:border-green-500/20 transition-all duration-300">
      <div className="relative">
        <img src={AVATARS[index]} alt={candidate.name} className="w-full h-48 object-cover" style={{background: '#0a1a0f'}} />
        <span className="absolute top-3 left-3 text-xs font-black px-2 py-1 rounded-lg font-mono" style={{background: 'rgba(0,255,136,0.15)', color: '#00ff88', border: '1px solid rgba(0,255,136,0.3)'}}>
          0{index + 1}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-white text-lg leading-tight">{candidate.name}</h3>
        <p className="text-xs font-mono mt-1 mb-3" style={{color: '#00ff88'}}>KANDIDAT #{String(index + 1).padStart(2, '0')}</p>

        <p className="text-white/30 text-xs uppercase font-semibold tracking-widest mb-1">Visi</p>
        <p className="text-white/50 text-sm italic mb-5 leading-relaxed">"{candidate.visi}"</p>

        <div className="mt-auto">
          <p className="text-white/30 text-xs uppercase font-semibold tracking-widest mb-1">Suara Masuk</p>
          <p className="text-4xl font-black text-white mb-4">
            {Number(candidate.voteCount).toLocaleString('id-ID')}
          </p>

          <button
            onClick={() => onVote(index)}
            disabled={!canVote || loading}
            className={`w-full py-3 rounded-xl font-bold text-sm transition-all duration-300 ${
              canVote && !loading
                ? 'btn-neon'
                : 'cursor-not-allowed text-white/20 border border-white/5'
            }`}
            style={!canVote || loading ? {background: 'rgba(255,255,255,0.03)'} : {}}
          >
            {loading ? '⟳ Memproses...' : hasVoted ? '✓ Suara Tercatat' : !votingOpen ? 'Voting Belum Dibuka' : 'Pilih Kandidat Ini →'}
          </button>
        </div>
      </div>
    </div>
  );
}