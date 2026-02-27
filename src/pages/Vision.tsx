import { Lock, Shield, Network } from 'lucide-react';

interface VisionProps {
  onNavigate: (page: string) => void;
}

function Vision({ onNavigate }: VisionProps) {
  return (
    <div className="min-h-screen pt-24">
      <div className="relative overflow-hidden">
        <div className="encrypted-sphere"></div>

        <div className="relative z-10 max-w-5xl mx-auto px-8 py-32 text-center">
          <h1 className="text-7xl font-light tracking-tight text-white mb-8 fade-in">
            The Next Layer of<br />Confidential Compute.
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed fade-in-delay-1">
            Modern decentralized infrastructure demands more than transparency. It requires confidentiality.
            Seismic reimagines private execution at the protocol level, enabling a new class of applications
            that preserve data sovereignty without sacrificing verifiability.
          </p>

          <button
            onClick={() => onNavigate('infrastructure')}
            className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white
                     uppercase tracking-widest text-sm transition-all fade-in-delay-2"
          >
            Explore the Architecture
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-32">
        <h2 className="text-4xl font-light text-white mb-16 text-center tracking-tight">
          Why Confidential Infrastructure Matters
        </h2>

        <div className="grid md:grid-cols-3 gap-12">
          <div className="border border-white/10 p-8 bg-white/5 fade-in-scroll">
            <Lock className="w-10 h-10 text-gray-400 mb-6" />
            <h3 className="text-xl text-white mb-4 font-light">Data Privacy</h3>
            <p className="text-gray-400 leading-relaxed">
              Not all computation belongs on a public ledger. Healthcare records, financial models,
              and identity verification require execution environments that protect sensitive data
              while maintaining cryptographic integrity. Confidential infrastructure ensures that
              privacy is not an afterthought but a foundational primitive.
            </p>
          </div>

          <div className="border border-white/10 p-8 bg-white/5 fade-in-scroll">
            <Shield className="w-10 h-10 text-gray-400 mb-6" />
            <h3 className="text-xl text-white mb-4 font-light">Secure Execution</h3>
            <p className="text-gray-400 leading-relaxed">
              Traditional smart contracts expose all state and logic to observers. Confidential compute
              layers enable encrypted execution within secure enclaves, where code runs correctly without
              revealing inputs, outputs, or intermediate states. This unlocks use cases previously
              incompatible with public blockchains.
            </p>
          </div>

          <div className="border border-white/10 p-8 bg-white/5 fade-in-scroll">
            <Network className="w-10 h-10 text-gray-400 mb-6" />
            <h3 className="text-xl text-white mb-4 font-light">Trustless Coordination</h3>
            <p className="text-gray-400 leading-relaxed">
              Confidential infrastructure maintains the core promise of decentralization: no single party
              controls the system. By distributing encrypted computation across a permissionless network
              of validators, Seismic preserves trustlessness while adding a critical layer of privacy
              that institutions and individuals require.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Vision;
