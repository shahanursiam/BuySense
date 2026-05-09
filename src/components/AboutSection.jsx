import React from 'react';
import { Database, Zap, LineChart, BrainCircuit } from 'lucide-react';

const AboutSection = () => {
  const features = [
    {
      icon: <Database className="w-8 h-8 text-blue-400" />,
      title: "Dataset Based Prediction",
      description: "Trained on extensive ecommerce session data to recognize complex browsing patterns and behaviors."
    },
    {
      icon: <Zap className="w-8 h-8 text-purple-400" />,
      title: "Real-time API Integration",
      description: "Lightning-fast inference via REST API, allowing seamless integration with existing storefronts."
    },
    {
      icon: <LineChart className="w-8 h-8 text-emerald-400" />,
      title: "Smart Analytics",
      description: "Gain deep insights into which pages and session durations correlate highest with conversion."
    },
    {
      icon: <BrainCircuit className="w-8 h-8 text-indigo-400" />,
      title: "Decision Support System",
      description: "Empowers business owners to offer targeted discounts to users with high bounce probability."
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              About This <span className="gradient-text">Thesis Project</span>
            </h2>
            <div className="prose prose-lg text-slate-600">
              <p className="mb-6 leading-relaxed">
                This project utilizes advanced machine learning techniques to predict customer purchase intention in ecommerce websites based on real-time visitor session data.
              </p>
              <p className="leading-relaxed">
                By analyzing metrics such as administrative page visits, product-related duration, bounce rates, and exit rates, the model helps businesses understand user behavior, optimize UI/UX, and ultimately improve overall conversion rates.
              </p>
            </div>
            
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, idx) => (
              <div key={idx} className="glass-panel p-6 rounded-2xl hover:-translate-y-2 transition-transform duration-300">
                <div className="bg-slate-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
