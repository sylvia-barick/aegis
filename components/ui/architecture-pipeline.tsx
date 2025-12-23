"use client";

import { motion } from "framer-motion";

interface PipelineBlock {
  id: string;
  label: string;
  title: string;
  zone: "input" | "consensus" | "execution";
}

const pipelineData: PipelineBlock[] = [
  // LEFT - REAL-WORLD SIGNALS
  { id: "disaster-feeds", label: "REAL-TIME", title: "Disaster Feeds", zone: "input" },
  { id: "satellite-data", label: "SENSOR", title: "Satellite / Sensor Data", zone: "input" },
  { id: "news-signals", label: "EXTERNAL", title: "News & NGO Signals", zone: "input" },
  
  // CENTER - AUTONOMOUS CONSENSUS LAYER
  { id: "ai-detection", label: "DETECTION", title: "AI Detection Engine", zone: "consensus" },
  { id: "fraud-ml", label: "VERIFICATION", title: "Fraud Detection ML", zone: "consensus" },
  { id: "identity-nft", label: "IDENTITY", title: "Identity NFT (Soulbound)", zone: "consensus" },
  
  // RIGHT - ON-CHAIN EXECUTION
  { id: "smart-contract", label: "ESCROW", title: "Smart Contract Escrow", zone: "execution" },
  { id: "victim-wallet", label: "DISBURSEMENT", title: "Victim Wallet (USDC)", zone: "execution" },
];

export function ArchitecturePipeline() {
  const inputBlocks = pipelineData.filter(block => block.zone === "input");
  const consensusBlocks = pipelineData.filter(block => block.zone === "consensus");
  const executionBlocks = pipelineData.filter(block => block.zone === "execution");

  return (
    <section className="px-4 py-32 bg-[#f3f1ea] relative overflow-hidden">
      {/* Professional grid background */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }} />
      </div>
      
      <div className="mx-auto max-w-7xl relative z-10">
        {/* Header Section */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block bg-black text-white px-6 py-3 mb-6 font-bold uppercase tracking-wider text-sm"
          >
            System Architecture
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black text-black mb-6 leading-tight"
          >
            End-to-End Autonomous
            <br />
            <span className="text-gray-600">Disaster Response</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto font-medium"
          >
            From disaster detection to fund disbursement in minutes, not weeks.
            <br />
            Zero human intervention. Maximum transparency.
          </motion.p>
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 min-h-[600px]">
          {/* LEFT ZONE - DATA INPUTS */}
          <div className="lg:col-span-3 space-y-8">
            <div className="text-center lg:text-left mb-12">
              <div className="inline-block bg-blue-600 text-white px-4 py-2 font-bold uppercase tracking-wider text-xs mb-4">
                01. Data Inputs
              </div>
              <h3 className="text-2xl font-black text-black mb-3">Real-World Signals</h3>
              <p className="text-gray-600 font-medium">
                Multiple data sources continuously monitored for disaster events
              </p>
            </div>
            
            {inputBlocks.map((block, index) => (
              <motion.div
                key={block.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-white border-2 border-gray-200 p-6 hover:border-blue-600 hover:shadow-lg transition-all duration-300 relative">
                  <div className="absolute top-0 left-0 w-1 h-full bg-blue-600 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />
                  
                  <div className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">
                    {block.label}
                  </div>
                  <div className="text-lg font-bold text-black mb-2">
                    {block.title}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">
                    {getInputDescription(block.id)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CENTER ZONE - AI PROCESSING */}
          <div className="lg:col-span-6 space-y-8">
            <div className="text-center mb-12">
              <div className="inline-block bg-purple-600 text-white px-4 py-2 font-bold uppercase tracking-wider text-xs mb-4">
                02. AI Processing
              </div>
              <h3 className="text-2xl font-black text-black mb-3">Autonomous Consensus Layer</h3>
              <p className="text-gray-600 font-medium">
                Advanced AI systems verify disasters and prevent fraud automatically
              </p>
            </div>
            
            {consensusBlocks.map((block, index) => (
              <motion.div
                key={block.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="group"
              >
                <div className="bg-gradient-to-r from-gray-50 to-white border-2 border-gray-200 p-8 hover:border-purple-600 hover:shadow-xl transition-all duration-300 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  
                  <div className="relative">
                    <div className="text-xs font-bold text-purple-600 uppercase tracking-wider mb-3">
                      {block.label}
                    </div>
                    <div className="text-xl font-black text-black mb-3">
                      {block.title}
                    </div>
                    <div className="text-sm text-gray-600 font-medium leading-relaxed">
                      {getConsensusDescription(block.id)}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* RIGHT ZONE - BLOCKCHAIN EXECUTION */}
          <div className="lg:col-span-3 space-y-8">
            <div className="text-center lg:text-right mb-12">
              <div className="inline-block bg-green-600 text-white px-4 py-2 font-bold uppercase tracking-wider text-xs mb-4">
                03. Execution
              </div>
              <h3 className="text-2xl font-black text-black mb-3">Blockchain Execution</h3>
              <p className="text-gray-600 font-medium">
                Immutable smart contracts execute verified aid distribution
              </p>
            </div>
            
            {executionBlocks.map((block, index) => (
              <motion.div
                key={block.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="group"
              >
                <div className="bg-white border-2 border-gray-200 p-6 hover:border-green-600 hover:shadow-lg transition-all duration-300 relative">
                  <div className="absolute top-0 right-0 w-1 h-full bg-green-600 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />
                  
                  <div className="text-xs font-bold text-green-600 uppercase tracking-wider mb-2">
                    {block.label}
                  </div>
                  <div className="text-lg font-bold text-black mb-2">
                    {block.title}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">
                    {getExecutionDescription(block.id)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Stats & Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1.5 }}
          className="mt-20"
        >
          <div className="bg-black text-white p-8 md:p-12">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-black mb-2">3.2 MIN</div>
                <div className="text-sm font-bold uppercase tracking-wider text-gray-300">Average Response Time</div>
              </div>
              <div>
                <div className="text-4xl font-black mb-2">99.7%</div>
                <div className="text-sm font-bold uppercase tracking-wider text-gray-300">Fraud Detection Accuracy</div>
              </div>
              <div>
                <div className="text-4xl font-black mb-2">100%</div>
                <div className="text-sm font-bold uppercase tracking-wider text-gray-300">Transaction Transparency</div>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-gray-700 text-center">
              <p className="text-lg font-medium text-gray-300 max-w-4xl mx-auto">
                The Aegis Protocol eliminates human bottlenecks and corruption through autonomous decision-making, 
                delivering verified aid to disaster victims in minutes while maintaining complete transparency 
                and accountability through immutable blockchain records.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Helper functions for detailed descriptions
function getInputDescription(id: string): string {
  const descriptions = {
    "disaster-feeds": "Live feeds from emergency services, weather stations, and disaster monitoring systems",
    "satellite-data": "Real-time satellite imagery and IoT sensor data from affected regions",
    "news-signals": "Verified reports from news agencies, NGOs, and social media monitoring"
  };
  return descriptions[id as keyof typeof descriptions] || "";
}

function getConsensusDescription(id: string): string {
  const descriptions = {
    "ai-detection": "Machine learning models analyze multiple data sources to confirm disaster events and assess severity levels",
    "fraud-ml": "Advanced algorithms detect duplicate claims, fake identities, and fraudulent aid requests in real-time",
    "identity-nft": "Soulbound NFTs create unique, non-transferable digital identities preventing duplicate aid claims"
  };
  return descriptions[id as keyof typeof descriptions] || "";
}

function getExecutionDescription(id: string): string {
  const descriptions = {
    "smart-contract": "Automated escrow system holds and releases funds based on verified disaster and victim data",
    "victim-wallet": "Direct USDC transfers to verified victim wallets, bypassing traditional banking delays"
  };
  return descriptions[id as keyof typeof descriptions] || "";
}