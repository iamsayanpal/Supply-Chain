import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import LiveMap from './components/LiveMap';
import AlertsPanel from './components/AlertsPanel';
import ShipmentDetail from './components/ShipmentDetail';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('map'); // 'map' or 'alerts'
  const [shipments, setShipments] = useState([]);
  const [selectedShipment, setSelectedShipment] = useState(null);

  // Fetch initial shipments
  const fetchShipments = async () => {
    try {
      const res = await fetch('/api/shipments');
      const data = await res.json();
      setShipments(data);
    } catch (err) {
      console.error("Failed to fetch shipments", err);
    }
  };

  useEffect(() => {
    fetchShipments();
    // Poll every 10 seconds to keep UI fresh if another user changes something
    const interval = setInterval(fetchShipments, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleTriggerDisruption = async () => {
    // Find an on_track shipment to disrupt
    const onTrack = shipments.find(s => s.status === 'on_track');
    if (!onTrack) {
      alert("No on-track shipments available to disrupt.");
      return;
    }

    try {
      const res = await fetch(`/api/shipments/${onTrack.id}/disrupt`, { method: 'POST' });
      const updatedShipment = await res.json();
      setShipments(prev => prev.map(s => s.id === updatedShipment.id ? updatedShipment : s));
      // Switch to alerts view to see it
      setCurrentScreen('alerts');
    } catch (err) {
      console.error("Failed to trigger disruption", err);
    }
  };

  const handleShipmentClick = (shipment) => {
    setSelectedShipment(shipment);
  };

  const handleAcceptReroute = (updatedShipment) => {
    setShipments(prev => prev.map(s => s.id === updatedShipment.id ? updatedShipment : s));
    setSelectedShipment(null); // Close detail panel
    setCurrentScreen('map'); // Go back to map
  };

  return (
    <div className="flex h-screen w-full bg-slate-100 overflow-hidden font-sans">
      <Sidebar currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />
      
      <main className="flex-1 relative flex flex-col min-w-0">
        {selectedShipment ? (
          <ShipmentDetail 
            shipment={selectedShipment} 
            onClose={() => setSelectedShipment(null)} 
            onAcceptReroute={handleAcceptReroute}
          />
        ) : (
          <>
            {currentScreen === 'map' && (
              <LiveMap 
                shipments={shipments} 
                onShipmentClick={handleShipmentClick}
                onTriggerDisruption={handleTriggerDisruption}
              />
            )}
            {currentScreen === 'alerts' && (
              <AlertsPanel 
                shipments={shipments}
                onShipmentClick={handleShipmentClick}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}
