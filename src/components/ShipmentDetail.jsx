import React, { useState } from 'react';
import { X, Navigation, Package, MapPin, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function ShipmentDetail({ shipment, onClose, onAcceptReroute }) {
  const [accepting, setAccepting] = useState(false);

  const getAlternateRoutes = () => {
    const cLat = shipment.currentLocation.lat;
    const cLng = shipment.currentLocation.lng;

    return [
      {
        id: 'alt-1',
        name: 'Expedited Rail + Sea',
        eta: new Date(new Date(shipment.eta).getTime() - 24 * 60 * 60 * 1000).toISOString(), // 1 day earlier
        costDelta: '+$2,500',
        route: [shipment.origin, 'Connecting Port A', shipment.destination],
        path: [[cLat, cLng], [cLat + 2, cLng + 5], [cLat + 5, cLng + 12]] // Sample dotted path
      },
      {
        id: 'alt-2',
        name: 'Alternate Port Routing',
        eta: new Date(new Date(shipment.eta).getTime() + 12 * 60 * 60 * 1000).toISOString(), // 12 hours later
        costDelta: '+$800',
        route: [shipment.origin, 'Safe Port B', shipment.destination],
        path: [[cLat, cLng], [cLat - 3, cLng + 4], [cLat + 2, cLng + 15]]
      },
      {
        id: 'alt-3',
        name: 'Air Freight Bypass',
        eta: new Date(new Date(shipment.eta).getTime() - 48 * 60 * 60 * 1000).toISOString(), // 2 days earlier
        costDelta: '+$12,000',
        route: [shipment.origin, 'Air Cargo Hub', shipment.destination],
        path: [[cLat, cLng], [cLat + 8, cLng + 8], [cLat + 10, cLng + 20]]
      }
    ];
  };

  const handleReroute = async (altRoute) => {
    setAccepting(true);
    try {
      const response = await fetch(`/api/shipments/${shipment.id}/accept-reroute`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ newRoute: altRoute.route, newEta: altRoute.eta, newRoutePath: altRoute.path })
      });
      const updatedShipment = await response.json();
      onAcceptReroute(updatedShipment);
    } catch (error) {
      console.error('Failed to reroute', error);
    } finally {
      setAccepting(false);
    }
  };

  const isDelayed = shipment.delay_hours > 0;

  return (
    <div className="flex-1 bg-slate-50 flex flex-col h-full relative z-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-8 py-5 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center gap-4">
          <div className="bg-blue-100 p-3 rounded-xl">
            <Package className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">{shipment.id}</h2>
            <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
              <span>{shipment.origin}</span>
              <ArrowRight className="w-4 h-4" />
              <span>{shipment.destination}</span>
            </div>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-5xl mx-auto grid grid-cols-3 gap-8">
          
          {/* Main Info Column */}
          <div className="col-span-2 space-y-6">
            
            {/* Status Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Current Status</h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm font-medium text-slate-500 mb-1 flex items-center gap-2"><MapPin className="w-4 h-4" /> Location</p>
                  <p className="font-semibold text-slate-800">
                    Lat: {shipment.currentLocation.lat.toFixed(2)}, Lng: {shipment.currentLocation.lng.toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500 mb-1 flex items-center gap-2"><Clock className="w-4 h-4" /> ETA</p>
                  <p className={`font-semibold ${isDelayed ? 'text-red-600' : 'text-green-600'}`}>
                    {new Date(shipment.eta).toLocaleString()}
                    {isDelayed && ` (+${shipment.delay_hours}h)`}
                  </p>
                </div>
              </div>

              {shipment.riskFactors.length > 0 && (
                <div className="mt-6 pt-6 border-t border-slate-100">
                  <h4 className="text-sm font-bold text-slate-800 mb-2">Risk Factors</h4>
                  <ul className="space-y-2">
                    {shipment.riskFactors.map((rf, i) => (
                      <li key={i} className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg border border-red-100 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                        {rf}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Current Route */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                <Navigation className="w-5 h-5 text-blue-500" /> Current Route
              </h3>
              <div className="relative flex items-center justify-between">
                <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2 z-0" />
                {shipment.route.map((stop, i) => (
                  <div key={i} className="relative z-10 flex flex-col items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow-sm" />
                    <span className="text-xs font-bold text-slate-600">{stop}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Alternate Routes Column */}
          <div className="col-span-1 space-y-6">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              Alternate Routes
            </h3>
            
            {shipment.status === 'on_track' ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center">
                <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-3" />
                <h4 className="font-bold text-green-800 mb-1">Shipment is On Track</h4>
                <p className="text-sm text-green-700">No rerouting necessary at this time.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {getAlternateRoutes().map((alt) => (
                  <div key={alt.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:border-blue-300 transition-colors">
                    <h4 className="font-bold text-slate-800 mb-1">{alt.name}</h4>
                    <div className="text-sm text-slate-600 space-y-1 mb-4">
                      <p>New ETA: <span className="font-semibold text-slate-800">{new Date(alt.eta).toLocaleDateString()}</span></p>
                      <p>Impact: <span className="font-semibold text-red-500">{alt.costDelta}</span></p>
                    </div>
                    <button
                      onClick={() => handleReroute(alt)}
                      disabled={accepting}
                      className="w-full py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold rounded-lg text-sm transition-colors"
                    >
                      Accept Reroute
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
