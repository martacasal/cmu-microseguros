"use client";

import React from "react";
import { Users, Compass, AlertTriangle, ShieldCheck, MessageSquareCode, BarChart3 } from "lucide-react";

export type ActiveTab = "survey" | "personas" | "journeys" | "matrix" | "antipersona" | "chat";

interface NavbarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: "survey" as ActiveTab, label: "Survey", icon: BarChart3 },
    { id: "personas" as ActiveTab, label: "Personas", icon: Users },
    { id: "journeys" as ActiveTab, label: "Jornadas", icon: Compass },
    { id: "matrix" as ActiveTab, label: "Dores e oportunidades", icon: AlertTriangle },
    { id: "antipersona" as ActiveTab, label: "Anti-persona", icon: ShieldCheck },
    { id: "chat" as ActiveTab, label: "Chat", icon: MessageSquareCode },
  ];

  return (
    <header className="sticky top-0 z-50 bg-page/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6 h-16">
          {/* the PULSE wordmark, as in the prototype */}
          <div className="flex items-baseline gap-2 shrink-0">
            <span className="font-title text-2xl font-extrabold tracking-tight text-accent">PULSE</span>
            <span className="hidden lg:inline text-sm text-slate-500">Research</span>
          </div>

          {/* one line of tabs: labels on wide screens, icons with a tooltip on small ones */}
          <nav className="flex items-center gap-1 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  title={tab.label}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center gap-2 whitespace-nowrap px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                    isActive ? "bg-ink text-white" : "text-slate-600 hover:text-ink hover:bg-white"
                  }`}
                >
                  <Icon className="w-4 h-4 lg:hidden" />
                  <span className="hidden lg:inline">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
};
