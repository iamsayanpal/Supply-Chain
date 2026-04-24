import React, { useState } from 'react';
import { AlertTriangle, Clock, Activity, Cpu } from 'lucide-react';

export default function AlertsPanel({ shipments, onShipmentClick }) {
  const [analyzing, setAnalyzing] = useState(null);
  const [analyses, setAnalyses] = useState({});

  const alerts = shipments.filter(s => s.status === 'disrupted' || s.status === 'at_risk');

  const handleAnalyze = async (shipment) => {
    setAnalyzing(shipment.id);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ shipmentContext: shipment })
      });
      const data = await response.json();
      setAnalyses(prev => ({ ...prev, [shipment.id]: data }));
    } catch (error) {
      console.error("Failed to fetch analysis", error);
    } finally {
      setAnalyzing(null);
    }
  };

  if (alerts.length === 0) {
    return (
      <div className="flex-1 bg-slate-50 flex flex-col items-center justify-center text-slate-500">
        <Activity className="w-16 h-16 mb-4 text-slate-300" />
        <h2 className="text-xl font-medium">All clear!</h2>
        <p>No active disruptions or risks detected.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-slate-50 p-8 overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <AlertTriangle className="w-8 h-8 text-red-500" />
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Active Alerts</h1>
        </div>

        <div className="space-y-6">
          {alerts.map(alert => {
            const isDisrupted = alert.status === 'disrupted';
            const analysis = analyses[alert.id];

            return (
              <div key={alert.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                {/* Alert Header */}
                <div className={`px-6 py-4 border-b ${isDisrupted ? 'bg-red-50 border-red-100' : 'bg-amber-50 border-amber-100'} flex justify-between items-center`}>
                  <div className="flex items-center gap-3">
                    {isDisrupted ? <AlertTriangle className="w-5 h-5 text-red-600" /> : <Clock className="w-5 h-5 text-amber-600" />}
                    <div>
                      <h3 className="font-bold text-slate-800">{alert.id} - {alert.origin} to {alert.destination}</h3>
                      <p className={`text-sm font-medium ${isDisrupted ? 'text-red-600' : 'text-amber-600'}`}>
                        {isDisrupted ? 'Disrupted' : 'At Risk'} • {alert.delay_hours}h Delay
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={() => onShipmentClick(alert)}
                    className="text-blue-600 font-medium hover:text-blue-700 hover:underline text-sm"
                  >
                    View Details &rarr;
                  </button>
                </div>

                {/* Alert Body */}
                <div className="p-6">
                  <div className="mb-4">
                    <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Reported Causes</h4>
                    <ul className="list-disc pl-5 space-y-1">
                      {alert.riskFactors.map((rf, i) => (
                        <li key={i} className="text-slate-700">{rf}</li>
                      ))}
                    </ul>
                  </div>

                  {/* AI Analysis Section */}
                  <div className="mt-6 pt-6 border-t border-slate-100">
                    {!analysis ? (
                      <button
                        onClick={() => handleAnalyze(alert)}
                        disabled={analyzing === alert.id}
                        className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Cpu className={`w-4 h-4 ${analyzing === alert.id ? 'animate-pulse text-blue-400' : ''}`} />
                        {analyzing === alert.id ? 'Analyzing...' : 'Get AI Analysis'}
                      </button>
                    ) : (
                      <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
                        <div className="flex items-center gap-2 mb-3">
                          <Cpu className="w-5 h-5 text-purple-600" />
                          <h4 className="font-bold text-slate-800">Claude AI Analysis</h4>
                        </div>
                        <div className="space-y-3 text-sm text-slate-700">
                          <p><strong>Summary:</strong> {analysis.summary}</p>
                          <p><strong>Recommendation:</strong> {analysis.recommendation}</p>
                          <div className="flex gap-4 mt-2">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-200 font-medium">
                              New ETA: {new Date(analysis.new_eta).toLocaleDateString()}
                            </span>
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-medium ${
                              analysis.severity === 'high' ? 'bg-red-100 text-red-700' : 
                              analysis.severity === 'medium' ? 'bg-amber-100 text-amber-700' : 
                              'bg-green-100 text-green-700'
                            }`}>
                              Severity: {analysis.severity.toUpperCase()}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
