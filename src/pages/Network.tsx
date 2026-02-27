import { Globe, AppWindow, FileKey, Cpu } from 'lucide-react';

function Network() {
  return (
    <div className="min-h-screen pt-24">
      <div className="max-w-7xl mx-auto px-8 py-32">
        <h1 className="text-5xl font-light text-white mb-24 text-center tracking-tight fade-in">
          Imagining the Network at Scale
        </h1>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="border border-white/10 bg-white/5 p-12 fade-in-scroll">
            <Globe className="w-12 h-12 text-gray-400 mb-6" />
            <h3 className="text-3xl text-white mb-4 font-light">Global Validator Mesh</h3>
            <p className="text-gray-400 leading-relaxed mb-4">
              A geographically distributed network of thousands of independent validators, each running
              confidential compute infrastructure within secure enclaves.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Validators coordinate through Byzantine fault-tolerant consensus, ensuring that no single
              entity or region controls the network. This architecture provides resilience against
              censorship, regional outages, and coordinated attacks while maintaining privacy guarantees.
            </p>
          </div>

          <div className="border border-white/10 bg-white/5 p-12 fade-in-scroll">
            <AppWindow className="w-12 h-12 text-gray-400 mb-6" />
            <h3 className="text-3xl text-white mb-4 font-light">Encrypted dApps</h3>
            <p className="text-gray-400 leading-relaxed mb-4">
              A growing ecosystem of applications that operate on encrypted data: private DeFi protocols,
              confidential voting systems, sealed-bid auctions, and healthcare platforms.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Developers build user experiences that feel familiar while leveraging confidential compute
              underneath. Users interact with applications knowing their data remains private, yet the
              system maintains the auditability and verifiability expected from decentralized infrastructure.
            </p>
          </div>

          <div className="border border-white/10 bg-white/5 p-12 fade-in-scroll">
            <FileKey className="w-12 h-12 text-gray-400 mb-6" />
            <h3 className="text-3xl text-white mb-4 font-light">Private Smart Contracts</h3>
            <p className="text-gray-400 leading-relaxed mb-4">
              Contract logic and state that remain encrypted throughout their entire lifecycle, from
              deployment through execution to eventual retirement.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Only authorized parties can decrypt specific data fields. Auditors verify correct execution
              through cryptographic proofs without accessing raw data. This enables compliance and
              transparency where required while preserving privacy by default everywhere else.
            </p>
          </div>

          <div className="border border-white/10 bg-white/5 p-12 fade-in-scroll">
            <Cpu className="w-12 h-12 text-gray-400 mb-6" />
            <h3 className="text-3xl text-white mb-4 font-light">Scalable Confidential Compute</h3>
            <p className="text-gray-400 leading-relaxed mb-4">
              Horizontal scaling through sharding and layer-2 architectures, enabling the network to
              process millions of encrypted transactions while maintaining security guarantees.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Parallel execution within isolated shards, each maintaining its own confidential state.
              Cross-shard communication happens through encrypted message passing, preserving privacy
              boundaries while enabling composability across the entire network.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Network;
