import { Terminal, Code, Book } from 'lucide-react';

function Builders() {
  return (
    <div className="min-h-screen pt-24">
      <div className="max-w-5xl mx-auto px-8 py-32">
        <h1 className="text-5xl font-light text-white mb-16 text-center tracking-tight fade-in">
          For Developers
        </h1>

        <div className="space-y-16">
          <div className="text-center max-w-2xl mx-auto fade-in-delay-1">
            <p className="text-xl text-gray-400 leading-relaxed">
              Build the next generation of privacy-preserving applications. The Seismic SDK provides
              the tools to create confidential smart contracts that protect user data while maintaining
              the security and verifiability expected from decentralized infrastructure.
            </p>
          </div>

          <div className="border border-white/10 bg-black/40 p-1 fade-in-delay-2">
            <div className="bg-[#0B0F14] p-8">
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/10">
                <Terminal className="w-4 h-4 text-green-500" />
                <span className="text-xs uppercase tracking-widest text-gray-500">Terminal</span>
              </div>

              <div className="font-mono space-y-2">
                <div className="flex items-start gap-3">
                  <span className="text-green-500">$</span>
                  <span className="text-gray-300">npm install @seismic/sdk</span>
                </div>
                <div className="flex items-start gap-3 text-gray-500">
                  <span className="opacity-0">$</span>
                  <span>+ @seismic/sdk@1.0.0</span>
                </div>
                <div className="flex items-start gap-3 text-gray-500">
                  <span className="opacity-0">$</span>
                  <span>added 12 packages in 3.2s</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 fade-in-scroll">
            <div className="border border-white/10 bg-white/5 p-8">
              <Code className="w-10 h-10 text-gray-400 mb-6" />
              <h3 className="text-xl text-white mb-3 font-light">Write Confidential Contracts</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                Deploy smart contracts that execute on encrypted data. Use familiar development patterns
                while gaining confidentiality guarantees at the protocol level.
              </p>
            </div>

            <div className="border border-white/10 bg-white/5 p-8">
              <Terminal className="w-10 h-10 text-gray-400 mb-6" />
              <h3 className="text-xl text-white mb-3 font-light">Test in Secure Enclaves</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                Local development environment simulates TEE execution. Verify that your application
                maintains privacy guarantees before deploying to the network.
              </p>
            </div>

            <div className="border border-white/10 bg-white/5 p-8">
              <Book className="w-10 h-10 text-gray-400 mb-6" />
              <h3 className="text-xl text-white mb-3 font-light">Deploy with Confidence</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                Comprehensive documentation, example applications, and tooling to bring confidential
                applications from concept to production on decentralized infrastructure.
              </p>
            </div>
          </div>

          <div className="text-center pt-8 fade-in-scroll">
            <p className="text-gray-500 text-sm uppercase tracking-widest mb-4">
              Coming Soon
            </p>
            <p className="text-gray-400 max-w-xl mx-auto">
              The Seismic network is a conceptual framework exploring the future of confidential
              decentralized infrastructure. Development tooling and testnet access will be announced
              as the protocol matures.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Builders;
