import React, { useState } from 'react';
import {
  Sliders,
  ChevronDown,
  ChevronUp,
  Cpu,
  Droplets,
  RotateCcw,
} from 'lucide-react';
import { useVexel } from '../context/VexelContext';

export const DemoControlPanel: React.FC = () => {
  const { runScenarioPriusP0420, runScenarioOilDue, resetDemoData } =
    useVexel();
  const [collapsed, setCollapsed] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 640
  );

  return (
    <div className="fixed bottom-4 left-4 z-50 max-w-xs w-[280px] sm:w-[305px]">
      <div className="rounded-2xl bg-[#0B132B]/95 backdrop-blur-md border border-[#3A86FF]/40 shadow-2xl overflow-hidden text-white">
        {/* Header */}
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="w-full flex items-center justify-between px-3.5 py-2.5 bg-[#1C2541] hover:bg-[#232f52] transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            <Sliders className="w-4 h-4 text-[#3A86FF]" />
            <span className="text-xs font-bold tracking-wide">
              სადემონსტრაციო პანელი
            </span>
          </div>
          {collapsed ? (
            <ChevronUp className="w-4 h-4 text-slate-300" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-300" />
          )}
        </button>

        {/* Body */}
        {!collapsed && (
          <div className="p-3 space-y-2">
            <p className="text-[11px] text-slate-300 leading-relaxed">
              ერთი კლიკით პრეზენტაციის სცენარების გაშვება:
            </p>

            <button
              onClick={runScenarioPriusP0420}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#1C2541] hover:bg-[#3A86FF] border border-slate-700 hover:border-[#3A86FF] text-left text-xs font-semibold transition-all cursor-pointer group"
            >
              <Cpu className="w-4 h-4 text-[#3A86FF] group-hover:text-white shrink-0" />
              <div>
                <div className="text-white">სცენარი 1: Prius P0420 ჩეკი</div>
                <div className="text-[10px] text-slate-400 group-hover:text-blue-100">
                  OBD კოდის AI ანალიზის გაშვება
                </div>
              </div>
            </button>

            <button
              onClick={runScenarioOilDue}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#1C2541] hover:bg-[#FF9F1C] hover:text-[#0B132B] border border-slate-700 hover:border-[#FF9F1C] text-left text-xs font-semibold transition-all cursor-pointer group"
            >
              <Droplets className="w-4 h-4 text-[#FF9F1C] group-hover:text-[#0B132B] shrink-0" />
              <div>
                <div>სცენარი 2: ზეთის ვადა იწურება</div>
                <div className="text-[10px] text-slate-400 group-hover:text-slate-900">
                  6,750 / 7,000 კმ გარბენის ჩატვირთვა
                </div>
              </div>
            </button>

            <button
              onClick={resetDemoData}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-200 text-xs font-semibold transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>სცენარი 3: მონაცემების გასუფთავება</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
