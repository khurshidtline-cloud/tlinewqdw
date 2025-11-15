import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { DashboardHeader } from './DashboardHeader';
import { DashboardHome } from './DashboardHome';
import { VoipBilling } from './voip/VoipBilling';
import { VoipInvoices } from './voip/VoipInvoices';
import { VoipUsageReports } from './voip/VoipUsageReports';
import { VoipRatePlans } from './voip/VoipRatePlans';
import { MicrosoftBilling } from './microsoft/MicrosoftBilling';
import { MicrosoftLicenses } from './microsoft/MicrosoftLicenses';
import { MicrosoftSubscriptions } from './microsoft/MicrosoftSubscriptions';
import { MicrosoftInvoices } from './microsoft/MicrosoftInvoices';
import { ClientQueries } from './ClientQueries';

interface DashboardProps {
  onLogout: () => void;
}

export function Dashboard({ onLogout }: DashboardProps) {
  const [currentPage, setCurrentPage] = useState('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <DashboardHome />;
      case 'voip-overview':
        return <VoipBilling />;
      case 'voip-invoices':
        return <VoipInvoices />;
      case 'voip-usage':
        return <VoipUsageReports />;
      case 'voip-rates':
        return <VoipRatePlans />;
      case 'microsoft-overview':
        return <MicrosoftBilling />;
      case 'microsoft-licenses':
        return <MicrosoftLicenses />;
      case 'microsoft-subscriptions':
        return <MicrosoftSubscriptions />;
      case 'microsoft-invoices':
        return <MicrosoftInvoices />;
      case 'client-queries':
        return <ClientQueries />;
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      <div className={`transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-0'}`}>
        <DashboardHeader onLogout={onLogout} onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)} />
        <main className="p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
