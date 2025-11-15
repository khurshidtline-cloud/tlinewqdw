import { useState } from 'react';
import { Building2, Home, Phone, Cloud, MessageSquare, ChevronDown, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export function Sidebar({ currentPage, onPageChange, isOpen }: SidebarProps) {
  const [voipExpanded, setVoipExpanded] = useState(false);
  const [microsoftExpanded, setMicrosoftExpanded] = useState(false);

  if (!isOpen) return null;

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-indigo-900 text-white shadow-lg z-30">
      <div className="p-6 border-b border-indigo-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-semibold">Business ERP</h1>
            <p className="text-xs text-indigo-300">Management System</p>
          </div>
        </div>
      </div>

      <nav className="p-4 space-y-2">
        <button
          onClick={() => onPageChange('home')}
          className={cn(
            'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
            currentPage === 'home'
              ? 'bg-indigo-800 text-white'
              : 'text-indigo-100 hover:bg-indigo-800/50'
          )}
        >
          <Home className="w-5 h-5" />
          <span>Dashboard</span>
        </button>

        {/* VoIP Billing System */}
        <div>
          <button
            onClick={() => setVoipExpanded(!voipExpanded)}
            className={cn(
              'w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg transition-colors',
              currentPage.startsWith('voip')
                ? 'bg-indigo-800 text-white'
                : 'text-indigo-100 hover:bg-indigo-800/50'
            )}
          >
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5" />
              <span>VoIP Billing System</span>
            </div>
            {voipExpanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>
          {voipExpanded && (
            <div className="ml-4 mt-1 space-y-1">
              <button
                onClick={() => onPageChange('voip-overview')}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm',
                  currentPage === 'voip-overview'
                    ? 'bg-indigo-800 text-white'
                    : 'text-indigo-200 hover:bg-indigo-800/50'
                )}
              >
                Overview
              </button>
              <button
                onClick={() => onPageChange('voip-invoices')}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm',
                  currentPage === 'voip-invoices'
                    ? 'bg-indigo-800 text-white'
                    : 'text-indigo-200 hover:bg-indigo-800/50'
                )}
              >
                Invoices
              </button>
              <button
                onClick={() => onPageChange('voip-usage')}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm',
                  currentPage === 'voip-usage'
                    ? 'bg-indigo-800 text-white'
                    : 'text-indigo-200 hover:bg-indigo-800/50'
                )}
              >
                Usage Reports
              </button>
              <button
                onClick={() => onPageChange('voip-rates')}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm',
                  currentPage === 'voip-rates'
                    ? 'bg-indigo-800 text-white'
                    : 'text-indigo-200 hover:bg-indigo-800/50'
                )}
              >
                Rate Plans
              </button>
            </div>
          )}
        </div>

        {/* Microsoft Billing */}
        <div>
          <button
            onClick={() => setMicrosoftExpanded(!microsoftExpanded)}
            className={cn(
              'w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg transition-colors',
              currentPage.startsWith('microsoft')
                ? 'bg-indigo-800 text-white'
                : 'text-indigo-100 hover:bg-indigo-800/50'
            )}
          >
            <div className="flex items-center gap-3">
              <Cloud className="w-5 h-5" />
              <span>Microsoft Billing</span>
            </div>
            {microsoftExpanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>
          {microsoftExpanded && (
            <div className="ml-4 mt-1 space-y-1">
              <button
                onClick={() => onPageChange('microsoft-overview')}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm',
                  currentPage === 'microsoft-overview'
                    ? 'bg-indigo-800 text-white'
                    : 'text-indigo-200 hover:bg-indigo-800/50'
                )}
              >
                Overview
              </button>
              <button
                onClick={() => onPageChange('microsoft-licenses')}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm',
                  currentPage === 'microsoft-licenses'
                    ? 'bg-indigo-800 text-white'
                    : 'text-indigo-200 hover:bg-indigo-800/50'
                )}
              >
                Licenses
              </button>
              <button
                onClick={() => onPageChange('microsoft-subscriptions')}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm',
                  currentPage === 'microsoft-subscriptions'
                    ? 'bg-indigo-800 text-white'
                    : 'text-indigo-200 hover:bg-indigo-800/50'
                )}
              >
                Subscriptions
              </button>
              <button
                onClick={() => onPageChange('microsoft-invoices')}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm',
                  currentPage === 'microsoft-invoices'
                    ? 'bg-indigo-800 text-white'
                    : 'text-indigo-200 hover:bg-indigo-800/50'
                )}
              >
                Invoices
              </button>
            </div>
          )}
        </div>

        {/* Client Queries */}
        <button
          onClick={() => onPageChange('client-queries')}
          className={cn(
            'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
            currentPage === 'client-queries'
              ? 'bg-indigo-800 text-white'
              : 'text-indigo-100 hover:bg-indigo-800/50'
          )}
        >
          <MessageSquare className="w-5 h-5" />
          <span>Client Queries</span>
        </button>
      </nav>
    </aside>
  );
}