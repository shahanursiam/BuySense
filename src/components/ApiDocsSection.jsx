import React, { useState } from 'react';
import { Copy, Check, Terminal } from 'lucide-react';

const ApiDocsSection = () => {
  const [copiedJs, setCopiedJs] = useState(false);
  const jsExample = `import { Client } from "@gradio/client";

const data = {
  Administrative: 4,
  Administrative_Duration: 61,
  Informational: 0,
  Informational_Duration: 0,
  ProductRelated: 19,
  ProductRelated_Duration: 607,
  BounceRates: 0,
  ExitRates: 0.026984127,
  PageValues: 17.53595893,
  SpecialDay: 1,
  Month: "Feb",
  OperatingSystems: 1,
  Browser: 1,
  Region: 7,
  TrafficType: 4,
  VisitorType: "Returning_Visitor",
  Weekend: "Yes"
};

const client = await Client.connect("Siam54/ecommerce-buy-predictor");
const result = await client.predict("/predict", data);

console.log("Prediction Output:");
console.log(result.data);`;

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedJs(true);
    setTimeout(() => setCopiedJs(false), 2000);
  };

  return (
    <section id="api" className="py-24 relative bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Prediction <span className="gradient-text">API Access</span>
          </h2>
          <p className="text-slate-600">Integrate our machine learning model directly into your applications.</p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8 flex flex-col">
          {/* JS Integration */}
          <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl flex-1 flex flex-col">
            <div className="bg-white border-b border-slate-200 px-4 py-3 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-slate-500" />
                <span className="text-sm font-medium text-slate-600">JavaScript Integration Example</span>
              </div>
              <button 
                onClick={() => copyToClipboard(jsExample)}
                className="text-slate-400 hover:text-slate-900 transition-colors"
              >
                  {copiedJs ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div className="p-4 overflow-x-auto flex-1">
                <pre className="text-sm text-black font-mono">
                  <code>{jsExample}</code>
                </pre>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6 border-l-4 border-l-blue-500">
              <h4 className="text-lg font-semibold text-slate-900 mb-2">Sample Response</h4>
              <pre className="text-sm text-green-600 font-mono bg-slate-100 p-4 rounded-lg">
                <code>{`[
  "Prediction Result: 1",
  "Buy Accuracy Chance: 95.26%"
]`}</code>
              </pre>
            </div>
        </div>
      </div>
    </section>
  );
};

export default ApiDocsSection;
