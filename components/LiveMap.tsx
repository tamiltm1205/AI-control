
import React, { useEffect, useRef, useState } from 'react';
import { Navigation, Info, Layers, Activity, ShieldAlert, Terminal, CloudSun, Map as MapIcon, Wind, CloudRain, ParkingCircle, Ban, ArrowRightLeft } from 'lucide-react';
import { MAP_ZONES, MAP_POINTS } from '../constants';
import ControlPanel from './ControlPanel';
import ActivityLogs from './ActivityLogs';

// Declare Leaflet globally
declare const L: any;

interface TrafficRoute {
  id: string;
  from: string;
  to: string;
  coords: [number, number][];
  density: 'low' | 'medium' | 'high';
}

const LiveMap: React.FC = () => {
  const mapRef = useRef<any>(null);
  const tileLayerRef = useRef<any>(null);
  const weatherLayerGroupRef = useRef<any>(null);
  const routeLayersRef = useRef<{ [key: string]: any }>({});
  const mapContainerRef = useRef<HTMLDivElement>(null);
  
  const [currentLayer, setCurrentLayer] = useState<'dark' | 'satellite'>('dark');
  const [showWeather, setShowWeather] = useState(false);
  const [hoveredPoint, setHoveredPoint] = useState<any>(null);
  const [showHUD, setShowHUD] = useState(true);

  // Initial Route State
  const [liveRoutes, setLiveRoutes] = useState<TrafficRoute[]>([
    { id: 'r1', from: 'Gudalur', to: 'Ooty', coords: [[11.5034, 76.4934], [11.4102, 76.6950]], density: 'low' },
    { id: 'r2', from: 'Ooty', to: 'Coonoor', coords: [[11.4102, 76.6950], [11.3530, 76.7959]], density: 'medium' },
    { id: 'r3', from: 'Coonoor', to: 'Kotagiri', coords: [[11.3530, 76.7959], [11.4385, 76.8783]], density: 'high' },
  ]);

  // Mock WebSocket Simulation for Traffic Updates
  useEffect(() => {
    const wsSimulation = setInterval(() => {
      setLiveRoutes(prev => prev.map(route => {
        const densities: ('low' | 'medium' | 'high')[] = ['low', 'medium', 'high'];
        // Randomly change density to simulate live feed
        const newDensity = densities[Math.floor(Math.random() * densities.length)];
        return { ...route, density: newDensity };
      }));
      console.debug("WS_EVENT: Traffic Density Update Received");
    }, 7000); // Every 7 seconds

    return () => clearInterval(wsSimulation);
  }, []);

  const layers = {
    dark: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    satellite: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
  };

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [11.41, 76.70],
      zoom: 11,
      zoomControl: false,
      attributionControl: false
    });

    mapRef.current = map;

    // Initial Tile Layer
    tileLayerRef.current = L.tileLayer(layers.dark).addTo(map);
    weatherLayerGroupRef.current = L.layerGroup();

    // Add Zones and Static Points
    MAP_ZONES.forEach(zone => {
      const heatmapColor = zone.level === 'high' ? '#f43f5e' : zone.level === 'moderate' ? '#f59e0b' : '#10b981';
      const capacityUsage = (zone.vehicleCount / zone.capacity) * 100;
      const capacityColor = capacityUsage > 80 ? '#f43f5e' : capacityUsage > 50 ? '#f59e0b' : '#10b981';

      L.circle(zone.coords, { color: 'transparent', fillColor: heatmapColor, fillOpacity: 0.12, radius: 2500 }).addTo(map);
      
      const markerHtml = `
        <div class="relative flex items-center justify-center group/marker">
          <div class="absolute w-8 h-8 rounded-full border-2 opacity-80 group-hover/marker:scale-110 transition-transform duration-300" style="border-color: ${capacityColor}; border-style: solid;"></div>
          <div class="absolute w-5 h-5 rounded-full blur-md opacity-40 animate-pulse" style="background-color: ${heatmapColor}"></div>
          <div class="w-2.5 h-2.5 rounded-full border border-white/40 shadow-xl" style="background-color: ${heatmapColor}"></div>
        </div>
      `;
      
      L.marker(zone.coords, { 
        icon: L.divIcon({ className: '', html: markerHtml, iconSize: [32, 32], iconAnchor: [16, 16] }) 
      }).addTo(map).on('mouseover', () => setHoveredPoint({ ...zone, type: 'Tactical Zone', detail: `Usage: ${Math.round(capacityUsage)}% | Veh: ${zone.vehicleCount}`, status: zone.level === 'high' ? 'CRITICAL' : 'STABLE', screenPos: map.latLngToContainerPoint(zone.coords) })).on('mouseout', () => setHoveredPoint(null));

      // Weather Markers
      const weatherIconHtml = `<div class="bg-indigo-950/90 border border-indigo-500/40 p-1.5 rounded-xl shadow-2xl flex flex-col items-center gap-0.5 backdrop-blur-md min-w-[64px] border-b-2"><div class="text-indigo-300">${zone.weather.condition === 'Rain' ? '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/></svg>' : zone.weather.condition === 'Clear' ? '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>' : '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19c2.5 0 4.5-2 4.5-4.5 0-2.3-1.7-4.2-4-4.5-.4-2.8-2.7-5-5.5-5-2.3 0-4.3 1.4-5.2 3.4C5 8.2 3 10.4 3 13c0 3.3 2.7 6 6 6h8.5Z"/></svg>'}</div><span class="text-[9px] font-black text-white leading-none">${zone.weather.temp}</span></div>`;
      L.marker(zone.coords, { icon: L.divIcon({ className: '', html: weatherIconHtml, iconSize: [64, 40], iconAnchor: [32, 55] }) }).addTo(weatherLayerGroupRef.current);
    });

    MAP_POINTS.forEach(point => {
      const glowColor = point.type === 'gate' ? 'rgba(59, 130, 246, 0.4)' : 'rgba(245, 158, 11, 0.4)';
      const iconHtml = point.type === 'gate' 
        ? `<div class="p-2 rounded-xl border border-slate-700 bg-slate-900/95 text-blue-400 shadow-2xl backdrop-blur-xl transform transition-all duration-300" style="box-shadow: 0 0 15px ${glowColor}"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 4h3a2 2 0 0 1 2 2v14"/><path d="M2 20h20"/><path d="M13 20V4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"/><path d="M10 12v.01"/></svg></div>`
        : `<div class="p-2 rounded-xl border border-slate-700 bg-slate-900/95 text-amber-500 shadow-2xl backdrop-blur-xl transform transition-all duration-300" style="box-shadow: 0 0 15px ${glowColor}"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></svg></div>`;

      L.marker(point.coords, { 
        icon: L.divIcon({ className: '', html: iconHtml, iconSize: [36, 36], iconAnchor: [18, 18] }) 
      }).addTo(map).on('mouseover', () => setHoveredPoint({ ...point, screenPos: map.latLngToContainerPoint(point.coords) })).on('mouseout', () => setHoveredPoint(null));
    });

    return () => { if (mapRef.current) mapRef.current.remove(); };
  }, []);

  // Update Traffic Flow based on Live State
  useEffect(() => {
    if (!mapRef.current) return;

    // Clear old route layers
    Object.values(routeLayersRef.current).forEach(layer => mapRef.current.removeLayer(layer));
    routeLayersRef.current = {};

    liveRoutes.forEach(route => {
      const color = route.density === 'high' ? '#f43f5e' : route.density === 'medium' ? '#f59e0b' : '#10b981';
      const weight = route.density === 'high' ? 8 : route.density === 'medium' ? 5 : 2.5;
      const opacity = route.density === 'high' ? 0.8 : route.density === 'medium' ? 0.6 : 0.4;
      
      // Speed is inverted: High density = slow flow
      const flowSpeed = route.density === 'high' ? '20s' : route.density === 'medium' ? '10s' : '4s';

      // Create the Polyline Flow
      const poly = L.polyline(route.coords, { 
        color, 
        weight, 
        opacity,
        lineCap: 'round',
        lineJoin: 'round',
        // Creating "arrows" via dash patterns
        dashArray: route.density === 'high' ? '4, 8' : route.density === 'medium' ? '8, 15' : '15, 30',
        className: 'traffic-arrow-flow'
      }).addTo(mapRef.current);

      const path = poly.getElement();
      if (path) {
        path.style.setProperty('--flow-speed', flowSpeed);
        path.style.setProperty('--flow-color', color);
        // We use a CSS filter or drop shadow to enhance the "glow" of active flows
        path.style.filter = `drop-shadow(0 0 4px ${color})`;
      }

      routeLayersRef.current[route.id] = poly;
    });
  }, [liveRoutes]);

  useEffect(() => {
    if (mapRef.current && tileLayerRef.current) {
      mapRef.current.removeLayer(tileLayerRef.current);
      tileLayerRef.current = L.tileLayer(layers[currentLayer]).addTo(mapRef.current);
    }
  }, [currentLayer]);

  useEffect(() => {
    if (mapRef.current && weatherLayerGroupRef.current) {
      if (showWeather) weatherLayerGroupRef.current.addTo(mapRef.current);
      else mapRef.current.removeLayer(weatherLayerGroupRef.current);
    }
  }, [showWeather]);

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden h-full relative group">
      <style>{`
        .traffic-arrow-flow {
          animation: traffic-flow-anim var(--flow-speed, 5s) linear infinite;
          stroke-dashoffset: 1000;
        }
        @keyframes traffic-flow-anim {
          from { stroke-dashoffset: 200; }
          to { stroke-dashoffset: 0; }
        }
        .leaflet-container { background: #020617 !important; }
        .custom-hud { transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1); }
      `}</style>
      
      {/* HUD Overlays */}
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start z-[1000] pointer-events-none">
        <div className="flex flex-col gap-2 pointer-events-auto">
          <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/40 p-3 rounded-xl shadow-2xl flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400"><Navigation size={18} /></div>
            <div>
              <h2 className="text-sm font-black text-slate-100 uppercase tracking-tighter">Live Tactical Grid</h2>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 text-[9px] font-bold text-emerald-400 uppercase tracking-widest animate-pulse">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Feed: Active
                </span>
                <span className="text-[9px] text-slate-500 font-mono tracking-tighter">SECURE_LINK: NIL_COMMAND_S1</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pointer-events-auto">
          <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700/40 p-2 rounded-xl shadow-2xl flex flex-col gap-1.5">
            <button onClick={() => setCurrentLayer('dark')} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-[10px] font-black uppercase transition-all ${currentLayer === 'dark' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-800'}`}><Layers size={14} /> Grid</button>
            <button onClick={() => setCurrentLayer('satellite')} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-[10px] font-black uppercase transition-all ${currentLayer === 'satellite' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-800'}`}><Layers size={14} /> Satellite</button>
            <div className="h-px bg-slate-800/50 my-1 mx-2"></div>
            <button onClick={() => setShowWeather(!showWeather)} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-[10px] font-black uppercase transition-all ${showWeather ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:bg-slate-800'}`}><CloudSun size={14} /> Weather</button>
          </div>

          <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700/40 p-3 rounded-xl shadow-2xl min-w-[160px] max-w-[200px]">
            <h4 className="text-[10px] font-black text-slate-400 uppercase mb-3 flex items-center gap-2 tracking-widest"><MapIcon size={12} className="text-blue-500" /> Legend</h4>
            <div className="space-y-4">
              <div className="space-y-2">
                <span className="text-[8px] font-bold text-slate-600 uppercase tracking-widest block border-b border-slate-800 pb-1 mb-1.5">Asset Flow</span>
                <div className="flex items-center gap-3"><div className="w-4 h-0.5 bg-emerald-500 rounded-full"></div><span className="text-[9px] text-slate-400 uppercase font-black tracking-tighter">Fluid</span></div>
                <div className="flex items-center gap-3"><div className="w-4 h-1.5 bg-amber-500 rounded-full"></div><span className="text-[9px] text-slate-400 uppercase font-black tracking-tighter">Congested</span></div>
                <div className="flex items-center gap-3"><div className="w-4 h-2.5 bg-rose-500 rounded-full animate-pulse"></div><span className="text-[9px] text-slate-400 uppercase font-black tracking-tighter">Critical</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div ref={mapContainerRef} className="absolute inset-0 z-0 h-full w-full" />

      {/* Control Panels HUD */}
      <div className={`absolute inset-0 z-[1001] pointer-events-none custom-hud ${showHUD ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute top-28 left-4 w-72 pointer-events-auto">
          <div className="bg-slate-950/80 backdrop-blur-xl border border-slate-800/60 rounded-2xl shadow-2xl overflow-hidden max-h-[420px]"><div className="p-3 border-b border-slate-800 flex items-center justify-between bg-slate-900/40"><span className="text-[10px] font-black text-slate-400 flex items-center gap-2 uppercase tracking-widest"><ShieldAlert size={14} className="text-amber-500" /> Overrides</span><button onClick={() => setShowHUD(false)} className="text-slate-600 hover:text-slate-300">×</button></div><div className="p-4"><ControlPanel /></div></div>
        </div>

        <div className="absolute bottom-6 right-6 w-96 pointer-events-auto">
          <div className="bg-slate-950/80 backdrop-blur-xl border border-slate-800/60 rounded-2xl shadow-2xl overflow-hidden h-[260px]"><div className="p-3 border-b border-slate-800 flex items-center justify-between bg-slate-900/40"><span className="text-[10px] font-black text-slate-400 flex items-center gap-2 uppercase tracking-widest"><Terminal size={14} className="text-blue-500" /> Operational Feed</span><Activity size={12} className="text-blue-500 animate-pulse" /></div><div className="p-1 overflow-y-auto h-[210px]"><div className="scale-95 origin-top"><ActivityLogs /></div></div></div>
        </div>
      </div>

      {!showHUD && (
        <button onClick={() => setShowHUD(true)} className="absolute bottom-6 left-6 pointer-events-auto bg-blue-600 hover:bg-blue-700 text-white p-3.5 rounded-full shadow-2xl animate-bounce z-[1002]"><ShieldAlert size={20} /></button>
      )}

      {hoveredPoint && (
        <div className="absolute z-[2000] pointer-events-none" style={{ top: `${hoveredPoint.screenPos.y - 120}px`, left: `${hoveredPoint.screenPos.x}px`, transform: 'translateX(-50%)' }}><div className="bg-slate-950/90 backdrop-blur-xl border border-slate-700/60 p-4 rounded-2xl shadow-2xl min-w-[200px] border-b-4 border-b-blue-500"><div className="flex items-center justify-between mb-3"><span className="text-[9px] font-black text-slate-500 uppercase">{hoveredPoint.type}</span><span className={`text-[8px] px-2.5 py-1 rounded-full font-black uppercase ${hoveredPoint.status === 'Active' || hoveredPoint.status === 'STABLE' || hoveredPoint.status === 'Normal' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>{hoveredPoint.status}</span></div><h5 className="text-sm font-black text-white mb-2">{hoveredPoint.name}</h5><div className="text-[11px] text-slate-200 bg-slate-900/80 p-2 rounded-xl flex items-center gap-2.5 border border-slate-800 font-mono"><Activity size={14} className="text-blue-400" />{hoveredPoint.detail}</div><div className="absolute top-full left-1/2 -translate-x-1/2 w-4 h-4 bg-slate-950/90 rotate-45 border-r border-b border-slate-700/60 -mt-2"></div></div></div>
      )}

      <div className="absolute bottom-6 left-6 flex flex-col gap-2 z-[1000]">
        <button onClick={() => mapRef.current?.zoomIn()} className="w-10 h-10 bg-slate-900/90 backdrop-blur-md border border-slate-700/50 rounded-xl flex items-center justify-center hover:bg-slate-800 transition-colors shadow-2xl text-slate-300 font-black text-lg">+</button>
        <button onClick={() => mapRef.current?.zoomOut()} className="w-10 h-10 bg-slate-900/90 backdrop-blur-md border border-slate-700/50 rounded-xl flex items-center justify-center hover:bg-slate-800 transition-colors shadow-2xl text-slate-300 font-black text-lg">-</button>
      </div>
    </div>
  );
};

export default LiveMap;
