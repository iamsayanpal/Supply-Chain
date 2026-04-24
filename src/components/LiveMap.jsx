import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { AlertCircle, CheckCircle, Clock } from 'lucide-react';

// Define custom icons
const getIcon = (status) => {
  const colorMap = {
    on_track: '#22c55e',
    at_risk: '#f59e0b',
    disrupted: '#ef4444'
  };
  const color = colorMap[status] || '#22c55e';
  
  return L.divIcon({
    className: 'custom-div-icon',
    html: `<div style="background-color: ${color}; width: 16px; height: 16px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 4px rgba(0,0,0,0.4);"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8]
  });
};

export default function LiveMap({ shipments, onShipmentClick, onTriggerDisruption }) {
  // Center roughly on India/Indian Ocean
  const center = [20.5937, 78.9629];

  const statusConfig = {
    on_track: { label: 'On Track', color: 'text-green-500', bg: 'bg-green-100', icon: CheckCircle },
    at_risk: { label: 'At Risk', color: 'text-amber-500', bg: 'bg-amber-100', icon: Clock },
    disrupted: { label: 'Disrupted', color: 'text-red-500', bg: 'bg-red-100', icon: AlertCircle }
  };

  return (
    <div className="flex h-full bg-white">
      {/* Map Area */}
      <div className="flex-1 relative">
        <MapContainer center={center} zoom={4} className="h-full w-full z-0">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />
          {shipments.map((shipment) => (
            <React.Fragment key={shipment.id}>
              <Marker 
                position={[shipment.currentLocation.lat, shipment.currentLocation.lng]}
                icon={getIcon(shipment.status)}
                eventHandlers={{
                  click: () => onShipmentClick(shipment)
                }}
              >
                <Popup>
                  <div className="p-1">
                    <p className="font-bold text-slate-800">{shipment.id}</p>
                    <p className="text-sm text-slate-600">{shipment.origin} &rarr; {shipment.destination}</p>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onShipmentClick(shipment);
                      }}
                      className="mt-2 text-blue-600 text-sm font-medium hover:underline"
                    >
                      View Details
                    </button>
                  </div>
                </Popup>
              </Marker>
              
              {shipment.isRerouted && shipment.routePath && (
                <Polyline 
                  positions={shipment.routePath} 
                  pathOptions={{ color: '#8b5cf6', dashArray: '5, 10', weight: 3 }} 
                />
              )}
            </React.Fragment>
          ))}
        </MapContainer>

        <button 
          onClick={onTriggerDisruption}
          className="absolute bottom-6 right-6 z-[1000] bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl shadow-lg font-bold flex items-center gap-2 transition-transform hover:scale-105 active:scale-95"
        >
          <AlertCircle className="w-5 h-5" />
          Trigger Disruption
        </button>
      </div>

      {/* Sidebar List */}
      <div className="w-80 border-l border-slate-200 bg-slate-50 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-white">
          <h2 className="text-lg font-bold text-slate-800">Active Shipments</h2>
          <p className="text-sm text-slate-500">{shipments.length} total tracked</p>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {shipments.map((shipment) => {
            const status = statusConfig[shipment.status];
            const StatusIcon = status.icon;
            return (
              <div 
                key={shipment.id}
                onClick={() => onShipmentClick(shipment)}
                className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 cursor-pointer transition-all"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-slate-800">{shipment.id}</span>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                    <StatusIcon className="w-3 h-3" />
                    {status.label}
                  </span>
                </div>
                <div className="text-sm text-slate-600">
                  <p className="truncate">{shipment.origin} &rarr;</p>
                  <p className="truncate font-medium">{shipment.destination}</p>
                </div>
                {shipment.delay_hours > 0 && (
                  <p className="text-xs text-red-500 mt-2 font-medium">
                    +{shipment.delay_hours}h delay
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
