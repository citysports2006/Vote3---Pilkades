import { useState } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "./contract/config";
import Navbar from "./components/Navbar";
import ConnectWallet from "./components/ConnectWallet";
import CandidateCard from "./components/CandidateCard";
import VoteResults from "./components/VoteResults";
import AdminPanel from "./components/AdminPanel";
import Footer from "./components/Footer";

export default function App() {
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [hasVoted, setHasVoted] = useState(false);
  const [votingOpen, setVotingOpen] = useState(false);
  const [isOwner, setIsOwner] = useState(false);
  const [loading, setLoading] = useState(false);

  const connectWallet = async () => {
    if (!window.ethereum) return alert("Install MetaMask dulu!");
    try {
      const _provider = new ethers.BrowserProvider(window.ethereum);
      const _signer = await _provider.getSigner();
      const _account = await _signer.getAddress();
      const _contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, _signer);
      setContract(_contract);
      setAccount(_account);
      await loadData(_contract, _account);
    } catch (err) {
      alert("Gagal connect: " + err.message);
    }
  };

  const loadData = async (_contract, _account) => {
    try {
      const _candidates = await _contract.getCandidates();
      const _hasVoted = await _contract.hasVoted(_account);
      const _votingOpen = await _contract.votingOpen();
      const _owner = await _contract.owner();
      setCandidates(_candidates);
      setHasVoted(_hasVoted);
      setVotingOpen(_votingOpen);
      setIsOwner(_owner.toLowerCase() === _account.toLowerCase());
    } catch (err) {
      alert("Gagal load data: " + err.message);
    }
  };

  const handleVote = async (candidateId) => {
    if (!contract) return;
    setLoading(true);
    try {
      const tx = await contract.vote(candidateId);
      await tx.wait();
      alert("✅ Suara berhasil dicatat di blockchain!");
      await loadData(contract, account);
    } catch (err) {
      alert("❌ Gagal vote: " + (err.reason || err.message));
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{background: '#080c10'}}>
      <Navbar account={account} votingOpen={votingOpen} />

      <main className="flex-1">
        {!account ? (
          <ConnectWallet onConnect={connectWallet} />
        ) : (
          <>
            {isOwner && (
              <div className="max-w-6xl mx-auto px-6 pt-6">
                <AdminPanel
                  contract={contract}
                  votingOpen={votingOpen}
                  onUpdate={() => loadData(contract, account)}
                />
              </div>
            )}

            <section className="max-w-6xl mx-auto px-6 py-10">
              <h1 className="text-5xl font-black text-white mb-2 tracking-tighter">Bilik Suara <span className="neon-text">Digital</span></h1>
<p className="text-white/40 mb-8 max-w-xl">
                Silakan pelajari visi dan misi setiap kandidat dengan seksama sebelum
                memberikan suara Anda. Partisipasi Anda adalah masa depan desa kita.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {candidates.map((c, i) => (
                  <CandidateCard
                    key={i}
                    candidate={c}
                    index={i}
                    onVote={handleVote}
                    hasVoted={hasVoted}
                    votingOpen={votingOpen}
                    loading={loading}
                  />
                ))}
              </div>

              <VoteResults candidates={candidates} />
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}