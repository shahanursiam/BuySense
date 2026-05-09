import React, { useState } from 'react';
import { Client } from '@gradio/client';
import { Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';

const initialFormState = {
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
  Month: 'Feb',
  OperatingSystems: 1,
  Browser: 1,
  Region: 7,
  TrafficType: 4,
  VisitorType: 'Returning_Visitor',
  Weekend: 'Yes',
};

const PredictSection = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleInputChange = (e) => {
    const { name, value, type } = e.target;
    let parsedValue = value;
    if (type === 'number') {
      parsedValue = value === '' ? '' : Number(value);
    }
    setFormData((prev) => ({ ...prev, [name]: parsedValue }));
  };

  const handleReset = () => {
    setFormData(initialFormState);
    setResult(null);
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const client = await Client.connect("Siam54/ecommerce-buy-predictor");
      const response = await client.predict("/predict", formData);
      
      // Response structure handling based on typical output
      if (response && response.data) {
        // Find prediction string from array response or parse accordingly
        // Example: ["Prediction Result: 1", "Buy Accuracy Chance: 95.26%"]
        const dataArr = response.data;
        const resObj = {
          prediction: 0,
          accuracy: "0%"
        };
        
        dataArr.forEach(item => {
          if (typeof item === 'string') {
            if (item.includes("Prediction Result: 1")) resObj.prediction = 1;
            if (item.includes("Prediction Result: 0")) resObj.prediction = 0;
            if (item.includes("Buy Accuracy Chance:")) {
               resObj.accuracy = item.split("Chance: ")[1] || "0%";
            }
          }
        });
        
        setResult(resObj);
      } else {
        throw new Error("Invalid response from API");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to connect to prediction API. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="predict" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Predict <span className="gradient-text">Purchase Intent</span>
          </h2>
          <p className="text-slate-600">Enter visitor session data to predict their buying behavior.</p>
        </div>

        <div className="glass-panel rounded-2xl p-6 md:p-10 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Group 1: Page Views */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Administrative</label>
                <input type="number" name="Administrative" value={formData.Administrative} onChange={handleInputChange} className="w-full bg-white/70 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Admin Duration (s)</label>
                <input type="number" step="any" name="Administrative_Duration" value={formData.Administrative_Duration} onChange={handleInputChange} className="w-full bg-white/70 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-blue-500 transition-all" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Informational</label>
                <input type="number" name="Informational" value={formData.Informational} onChange={handleInputChange} className="w-full bg-white/70 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-blue-500 transition-all" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Info Duration (s)</label>
                <input type="number" step="any" name="Informational_Duration" value={formData.Informational_Duration} onChange={handleInputChange} className="w-full bg-white/70 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-blue-500 transition-all" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Product Related</label>
                <input type="number" name="ProductRelated" value={formData.ProductRelated} onChange={handleInputChange} className="w-full bg-white/70 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-blue-500 transition-all" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Product Duration (s)</label>
                <input type="number" step="any" name="ProductRelated_Duration" value={formData.ProductRelated_Duration} onChange={handleInputChange} className="w-full bg-white/70 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-blue-500 transition-all" required />
              </div>

              {/* Group 2: Metrics */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Bounce Rates</label>
                <input type="number" step="any" name="BounceRates" value={formData.BounceRates} onChange={handleInputChange} className="w-full bg-white/70 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-blue-500 transition-all" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Exit Rates</label>
                <input type="number" step="any" name="ExitRates" value={formData.ExitRates} onChange={handleInputChange} className="w-full bg-white/70 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-blue-500 transition-all" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Page Values</label>
                <input type="number" step="any" name="PageValues" value={formData.PageValues} onChange={handleInputChange} className="w-full bg-white/70 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-blue-500 transition-all" required />
              </div>

              {/* Group 3: Categorical */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Special Day</label>
                <input type="number" step="any" name="SpecialDay" value={formData.SpecialDay} onChange={handleInputChange} className="w-full bg-white/70 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-blue-500 transition-all" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Operating Systems</label>
                <input type="number" name="OperatingSystems" value={formData.OperatingSystems} onChange={handleInputChange} className="w-full bg-white/70 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-blue-500 transition-all" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Browser</label>
                <input type="number" name="Browser" value={formData.Browser} onChange={handleInputChange} className="w-full bg-white/70 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-blue-500 transition-all" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Region</label>
                <input type="number" name="Region" value={formData.Region} onChange={handleInputChange} className="w-full bg-white/70 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-blue-500 transition-all" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Traffic Type</label>
                <input type="number" name="TrafficType" value={formData.TrafficType} onChange={handleInputChange} className="w-full bg-white/70 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-blue-500 transition-all" required />
              </div>

              {/* Group 4: Dropdowns */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Month</label>
                <select name="Month" value={formData.Month} onChange={handleInputChange} className="w-full bg-white/70 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-blue-500 transition-all appearance-none">
                  {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Visitor Type</label>
                <select name="VisitorType" value={formData.VisitorType} onChange={handleInputChange} className="w-full bg-white/70 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-blue-500 transition-all appearance-none">
                  <option value="Returning_Visitor">Returning Visitor</option>
                  <option value="New_Visitor">New Visitor</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Weekend</label>
                <select name="Weekend" value={formData.Weekend} onChange={handleInputChange} className="w-full bg-white/70 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-blue-500 transition-all appearance-none">
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-slate-700">
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors disabled:opacity-70 flex justify-center items-center gap-2 shadow-lg shadow-blue-500/20"
              >
                {isLoading ? <Loader2 className="animate-spin w-5 h-5" /> : null}
                {isLoading ? 'Predicting...' : 'Predict Result'}
              </button>
              <button
                type="button"
                onClick={handleReset}
                disabled={isLoading}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-3 px-6 rounded-xl border border-slate-300 transition-colors"
              >
                Reset Form
              </button>
            </div>
          </form>

          {/* Results Output */}
          {error && (
            <div className="mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/50 flex items-center gap-3 text-red-400">
              <AlertCircle className="w-6 h-6 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {result && !error && (
            <div className={`mt-8 p-6 rounded-2xl border flex flex-col md:flex-row items-center gap-6 shadow-xl transition-all duration-500 animate-in fade-in slide-in-from-bottom-4 ${
              result.prediction === 1 
                ? 'bg-emerald-500/10 border-emerald-500/30' 
                : 'bg-rose-500/10 border-rose-500/30'
            }`}>
              <div className={`p-4 rounded-full ${result.prediction === 1 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                {result.prediction === 1 ? <CheckCircle2 className="w-10 h-10" /> : <AlertCircle className="w-10 h-10" />}
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className={`text-2xl font-bold mb-2 ${result.prediction === 1 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {result.prediction === 1 ? 'Likely to Purchase' : 'Not Likely to Purchase'}
                </h3>
                <p className="text-slate-600 text-lg">
                  Model Prediction Confidence: <span className="font-semibold text-slate-900">{result.accuracy}</span>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PredictSection;
