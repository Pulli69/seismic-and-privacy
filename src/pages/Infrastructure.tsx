import { Server, Lock, FileCode, Layers } from 'lucide-react';

function Infrastructure() {
  return (
    <div className="min-h-screen pt-24">
      <div className="max-w-7xl mx-auto px-8 py-32">
        <h1 className="text-5xl font-light text-white mb-24 text-center tracking-tight fade-in">
          How It Could Work
        </h1>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="space-y-12 fade-in-delay-1">
            <div>
              <h3 className="text-2xl text-white mb-4 font-light flex items-center gap-3">
                <Server className="w-6 h-6 text-gray-400" />
                Confidential Validator Nodes
              </h3>
              <p className="text-gray-400 leading-relaxed">
                A permissionless network of validators run trusted execution environments (TEEs) that
                isolate computation from the host system. Each validator node operates within a secure
                enclave, processing encrypted transactions without ever exposing plaintext data. Attestation
                mechanisms ensure that only verified code runs within these enclaves, maintaining the
                integrity of the confidential compute layer.
              </p>
            </div>

            <div>
              <h3 className="text-2xl text-white mb-4 font-light flex items-center gap-3">
                <Lock className="w-6 h-6 text-gray-400" />
                Secure Enclave Execution
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Leveraging hardware-based security features like Intel SGX or AMD SEV, the protocol executes
                smart contracts in isolated memory regions. External observers, including node operators,
                cannot inspect runtime state. Cryptographic proofs attest to correct execution, enabling
                verification without revelation. This architecture bridges the gap between public verifiability
                and private computation.
              </p>
            </div>

            <div>
              <h3 className="text-2xl text-white mb-4 font-light flex items-center gap-3">
                <FileCode className="w-6 h-6 text-gray-400" />
                Encrypted Smart Contracts
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Developers write contracts in familiar languages, but deployment encrypts bytecode and state.
                Function calls carry encrypted parameters, and return values remain sealed until decrypted by
                authorized parties. The protocol supports fine-grained access control, allowing selective
                disclosure of specific data fields to auditors or regulators while keeping the rest private.
              </p>
            </div>

            <div>
              <h3 className="text-2xl text-white mb-4 font-light flex items-center gap-3">
                <Layers className="w-6 h-6 text-gray-400" />
                Block Production Coordination
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Consensus operates on encrypted state transitions. Validators agree on the order and validity
                of transactions without learning their contents. Block proposers aggregate encrypted operations,
                and the network reaches finality through Byzantine fault-tolerant consensus. This design ensures
                liveness and safety properties match public chains while adding confidentiality guarantees.
              </p>
            </div>
          </div>

          <div className="border border-white/10 bg-white/5 p-12 fade-in-delay-2 sticky top-32">
            <div className="space-y-8">
              <div className="flex items-center gap-4 pb-6 border-b border-white/10">
                <div className="w-4 h-4 rounded-full bg-green-500/50 animate-pulse"></div>
                <span className="text-sm uppercase tracking-widest text-gray-400">Architecture Overview</span>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-white/30 mt-2"></div>
                  <div>
                    <div className="text-white font-light mb-1">User Layer</div>
                    <div className="text-sm text-gray-500">Encrypted transaction submission</div>
                  </div>
                </div>

                <div className="ml-6 border-l border-white/10 h-8"></div>

                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-white/30 mt-2"></div>
                  <div>
                    <div className="text-white font-light mb-1">Network Layer</div>
                    <div className="text-sm text-gray-500">P2P encrypted data propagation</div>
                  </div>
                </div>

                <div className="ml-6 border-l border-white/10 h-8"></div>

                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-white/30 mt-2"></div>
                  <div>
                    <div className="text-white font-light mb-1">Consensus Layer</div>
                    <div className="text-sm text-gray-500">BFT agreement on encrypted state</div>
                  </div>
                </div>

                <div className="ml-6 border-l border-white/10 h-8"></div>

                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-white/30 mt-2"></div>
                  <div>
                    <div className="text-white font-light mb-1">Execution Layer</div>
                    <div className="text-sm text-gray-500">TEE-isolated smart contract runtime</div>
                  </div>
                </div>

                <div className="ml-6 border-l border-white/10 h-8"></div>

                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-white/30 mt-2"></div>
                  <div>
                    <div className="text-white font-light mb-1">Data Layer</div>
                    <div className="text-sm text-gray-500">Encrypted state storage & retrieval</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Infrastructure;
