"use client";

// Integration Flow Visualizer
// Menampilkan alur integrasi antar modul secara visual

import React, { useState, useEffect } from 'react';
import { useEventStream, useIntegration } from '@/lib/providers/integration-provider';
import { SystemEvent } from '@/lib/store/types';

// ==================== FLOW DIAGRAM ====================

export function IntegrationFlowDiagram() {
  const { isScanning, lastEvent } = useIntegration();
  const events = useEventStream();
  
  // Track active connections
  const [activeConnections, setActiveConnections] = useState<Set<string>>(new Set());
  
  useEffect(() => {
    if (lastEvent) {
      // Highlight connection berdasarkan event type
      const connectionMap: Record<string, string> = {
        'SCAN_COMPLETED': 'scanner-stock',
        'STOCK_UPDATED': 'stock-dashboard',
        'TRANSACTION_CREATED': 'stock-dashboard',
        'LOW_STOCK_ALERT': 'stock-dashboard',
        'DASHBOARD_REFRESH': 'dashboard-chat',
        'AI_CONTEXT_UPDATE': 'dashboard-chat'
      };
      
      const connection = connectionMap[lastEvent.type];
      if (connection) {
        setActiveConnections(prev => new Set([...prev, connection]));
        
        // Remove after animation
        setTimeout(() => {
          setActiveConnections(prev => {
            const next = new Set(prev);
            next.delete(connection);
            return next;
          });
        }, 1500);
      }
    }
  }, [lastEvent]);

  return (
    <div className="glass rounded-2xl p-8 border border-slate-700/50">
      <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-3">
        <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </span>
        Alur Integrasi Ekosistem
      </h3>
      
      {/* Flow Diagram */}
      <div className="relative">
        {/* Modules */}
        <div className="grid grid-cols-4 gap-4">
          {/* Scanner Module */}
          <ModuleBox
            title="AI Scanner"
            icon="📷"
            color="primary"
            status={isScanning ? 'active' : 'idle'}
            description="Deteksi produk dengan YOLO AI"
          />
          
          {/* Arrow 1: Scanner → Stock */}
          <ConnectionArrow 
            active={activeConnections.has('scanner-stock')}
            label="Auto Update"
          />
          
          {/* Stock Module */}
          <ModuleBox
            title="Manajemen Stok"
            icon="📦"
            color="emerald"
            status={activeConnections.has('scanner-stock') || activeConnections.has('stock-dashboard') ? 'processing' : 'idle'}
            description="Inventori real-time"
          />
          
          {/* Empty spacer */}
          <div />
        </div>
        
        {/* Second Row */}
        <div className="grid grid-cols-4 gap-4 mt-4">
          <div /> {/* Spacer */}
          
          {/* Vertical arrow from Stock */}
          <div className="flex justify-center">
            <div className={`h-12 w-0.5 ${activeConnections.has('stock-dashboard') ? 'bg-accent-500 animate-pulse' : 'bg-slate-700'} transition-colors`} />
          </div>
          
          {/* Arrow 2: Stock → Dashboard */}
          <ConnectionArrow 
            active={activeConnections.has('stock-dashboard')}
            label="Sync Data"
            direction="down"
          />
          
          <div /> {/* Spacer */}
        </div>
        
        {/* Third Row */}
        <div className="grid grid-cols-4 gap-4 mt-4">
          {/* AI Chat Module */}
          <ModuleBox
            title="AI Assistant"
            icon="🤖"
            color="purple"
            status={activeConnections.has('dashboard-chat') ? 'processing' : 'idle'}
            description="Insight & rekomendasi"
          />
          
          {/* Arrow 3: Dashboard → Chat (reverse) */}
          <ConnectionArrow 
            active={activeConnections.has('dashboard-chat')}
            label="Konteks AI"
            direction="left"
          />
          
          {/* Dashboard Module */}
          <ModuleBox
            title="Dashboard"
            icon="📊"
            color="amber"
            status={activeConnections.has('stock-dashboard') || activeConnections.has('dashboard-chat') ? 'processing' : 'idle'}
            description="Statistik & analitik"
          />
          
          <div /> {/* Spacer */}
        </div>
        
        {/* Bidirectional Arrow: Chat ↔ All */}
        <div className="mt-6 pt-6 border-t border-slate-700/50">
          <div className="flex items-center justify-center gap-4 text-sm text-slate-400">
            <span className="text-xl">🤖</span>
            <span>AI Chat dapat mengakses:</span>
            <div className="flex gap-2">
              <span className="px-2 py-1 rounded bg-primary-500/20 text-primary-400 text-xs">Scanner</span>
              <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-400 text-xs">Stok</span>
              <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-400 text-xs">Dashboard</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Recent Events */}
      <div className="mt-6 pt-6 border-t border-slate-700/50">
        <h4 className="text-sm font-medium text-slate-400 mb-3">Event Terbaru</h4>
        <div className="space-y-2 max-h-32 overflow-y-auto">
          {events.slice(0, 5).map((event, i) => (
            <EventItem key={i} event={event} />
          ))}
          {events.length === 0 && (
            <p className="text-sm text-slate-500">Belum ada event...</p>
          )}
        </div>
      </div>
    </div>
  );
}

// ==================== MODULE BOX ====================

interface ModuleBoxProps {
  title: string;
  icon: string;
  color: 'primary' | 'emerald' | 'amber' | 'purple';
  status: 'idle' | 'active' | 'processing';
  description: string;
}

function ModuleBox({ title, icon, color, status, description }: ModuleBoxProps) {
  const colorClasses = {
    primary: 'border-primary-500/50 bg-primary-500/10',
    emerald: 'border-emerald-500/50 bg-emerald-500/10',
    amber: 'border-amber-500/50 bg-amber-500/10',
    purple: 'border-purple-500/50 bg-purple-500/10'
  };
  
  const statusIndicator = {
    idle: 'bg-slate-500',
    active: 'bg-emerald-500 animate-pulse',
    processing: 'bg-amber-500 animate-pulse'
  };

  return (
    <div className={`relative p-4 rounded-xl border-2 ${colorClasses[color]} transition-all duration-300 ${status !== 'idle' ? 'scale-105 shadow-lg' : ''}`}>
      {/* Status indicator */}
      <div className={`absolute top-2 right-2 w-2 h-2 rounded-full ${statusIndicator[status]}`} />
      
      <div className="text-2xl mb-2">{icon}</div>
      <h4 className="font-semibold text-white text-sm">{title}</h4>
      <p className="text-xs text-slate-400 mt-1">{description}</p>
    </div>
  );
}

// ==================== CONNECTION ARROW ====================

interface ConnectionArrowProps {
  active: boolean;
  label: string;
  direction?: 'right' | 'down' | 'left';
}

function ConnectionArrow({ active, label, direction = 'right' }: ConnectionArrowProps) {
  const isHorizontal = direction === 'right' || direction === 'left';
  
  return (
    <div className={`flex ${isHorizontal ? 'flex-col' : 'flex-row'} items-center justify-center`}>
      <div className={`
        ${isHorizontal ? 'w-full h-0.5' : 'h-full w-0.5'}
        ${active ? 'bg-gradient-to-r from-primary-500 to-accent-500 animate-pulse' : 'bg-slate-700'}
        transition-colors relative
      `}>
        {/* Arrow head */}
        <div className={`
          absolute ${direction === 'right' ? 'right-0' : direction === 'left' ? 'left-0' : 'bottom-0'}
          ${isHorizontal ? '-translate-y-1/2 top-1/2' : '-translate-x-1/2 left-1/2'}
        `}>
          <svg 
            className={`w-3 h-3 ${active ? 'text-accent-500' : 'text-slate-600'} transition-colors
              ${direction === 'left' ? 'rotate-180' : ''}
              ${direction === 'down' ? 'rotate-90' : ''}
            `} 
            fill="currentColor" 
            viewBox="0 0 24 24"
          >
            <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
          </svg>
        </div>
      </div>
      <span className={`text-xs ${active ? 'text-accent-400' : 'text-slate-500'} mt-1 transition-colors`}>
        {label}
      </span>
    </div>
  );
}

// ==================== EVENT ITEM ====================

interface EventItemProps {
  event: SystemEvent;
}

function EventItem({ event }: EventItemProps) {
  const eventConfig: Record<string, { icon: string; color: string }> = {
    'SCAN_COMPLETED': { icon: '📷', color: 'text-primary-400' },
    'STOCK_UPDATED': { icon: '📦', color: 'text-emerald-400' },
    'TRANSACTION_CREATED': { icon: '💰', color: 'text-amber-400' },
    'LOW_STOCK_ALERT': { icon: '⚠️', color: 'text-red-400' },
    'DASHBOARD_REFRESH': { icon: '📊', color: 'text-cyan-400' },
    'AI_CONTEXT_UPDATE': { icon: '🤖', color: 'text-purple-400' }
  };
  
  const config = eventConfig[event.type] || { icon: '📡', color: 'text-slate-400' };
  const time = new Date(event.timestamp).toLocaleTimeString('id-ID');

  return (
    <div className="flex items-center gap-3 text-xs">
      <span>{config.icon}</span>
      <span className={`font-medium ${config.color}`}>{event.type.replace(/_/g, ' ')}</span>
      <span className="text-slate-500 ml-auto">{time}</span>
    </div>
  );
}

// ==================== INTEGRATION STATUS BADGE ====================

export function IntegrationStatusBadge() {
  const { isInitialized, isScanning } = useIntegration();
  
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-slate-700/50">
      <div className={`w-2 h-2 rounded-full ${isInitialized ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`} />
      <span className="text-xs text-slate-300">
        {isInitialized ? 'Ekosistem Aktif' : 'Initializing...'}
      </span>
      {isScanning && (
        <>
          <span className="text-slate-600">|</span>
          <span className="text-xs text-primary-400">📷 Scanning</span>
        </>
      )}
    </div>
  );
}

// ==================== DATA FLOW INDICATOR ====================

export function DataFlowIndicator() {
  const events = useEventStream();
  const recentCount = events.filter(e => 
    Date.now() - new Date(e.timestamp).getTime() < 5000
  ).length;

  return (
    <div className="flex items-center gap-2">
      <div className="flex -space-x-1">
        {[...Array(Math.min(recentCount, 5))].map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-accent-500 animate-ping"
            style={{ animationDelay: `${i * 100}ms` }}
          />
        ))}
      </div>
      {recentCount > 0 && (
        <span className="text-xs text-accent-400">{recentCount} events/5s</span>
      )}
    </div>
  );
}
