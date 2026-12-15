import React, { useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { VexelProvider, useVexel } from './context/VexelContext';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { AiDiagnosticsView } from './components/AiDiagnosticsView';
import { ServicesView } from './components/ServicesView';
import { OilTrackerView } from './components/OilTrackerView';
import { OrdersView } from './components/OrdersView';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { DemoControlPanel } from './components/DemoControlPanel';

const VexelShell: React.FC = () => {
  const { activePage, aiSubTab, toastMessage } = useVexel();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activePage, aiSubTab]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {activePage === 'home' && <HomeView />}
        {activePage === 'diagnostics' && <AiDiagnosticsView />}
        {activePage === 'services' && <ServicesView />}
        {activePage === 'oil-tracker' && <OilTrackerView />}
        {activePage === 'orders' && <OrdersView />}
      </main>

      <footer className="bg-[#0B132B] text-slate-400 border-t border-slate-800 py-6 pb-20 sm:pb-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <div>
            <span className="font-extrabold text-white">Vexel</span> — გაიგე
            პრობლემა წამებში, შეაკეთე ადგილზე ან სერვისში
          </div>
          <div>თბილისი, საქართველო • 24/7 სმარტ ავტოდიაგნოსტიკა (Demo)</div>
        </div>
      </footer>

      <CartDrawer />
      <CheckoutModal />
      <DemoControlPanel />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-4 sm:top-auto sm:bottom-5 sm:right-5 z-[70] max-w-sm bg-[#0B132B] text-white px-4 py-3 rounded-2xl shadow-2xl border border-[#10B981]/50 flex items-center gap-2.5 text-xs font-bold">
          <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export function App() {
  return (
    <VexelProvider>
      <VexelShell />
    </VexelProvider>
  );
}

export default App;
