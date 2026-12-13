import React from 'react';
import {
  BookOpen,
  PenTool,
  Blocks,
  Dumbbell,
  BarChart3,
  Flame,
  Wifi,
  WifiOff,
  Sun,
  Moon,
  Download,
} from 'lucide-react';
import type { AppTab } from '../../types/hangul';

interface AppShellProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  streak: number;
  isOnline: boolean;
  offlineReady: boolean;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  canInstall: boolean;
  onPromptInstall: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: AppTab; label: string; shortLabel: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'learn', label: 'Học Chữ & Phát Âm', shortLabel: 'Học', icon: BookOpen },
  { id: 'write', label: 'Tập Viết Nét', shortLabel: 'Tập Viết', icon: PenTool },
  { id: 'syllables', label: 'Ghép Vần', shortLabel: 'Ghép Vần', icon: Blocks },
  { id: 'practice', label: 'Luyện Liên Tục', shortLabel: 'Luyện Tập', icon: Dumbbell },
  { id: 'progress', label: 'Tiến Độ & Offline', shortLabel: 'Tiến Độ', icon: BarChart3 },
];

export const AppShell: React.FC<AppShellProps> = ({
  activeTab,
  onSelectTab,
  streak,
  isOnline,
  offlineReady,
  theme,
  onToggleTheme,
  canInstall,
  onPromptInstall,
  children,
}) => {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-slate-900 dark:bg-slate-950 dark:text-slate-100 flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 lg:w-72 md:flex-col md:fixed md:inset-y-0 border-r border-stone-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/95 backdrop-blur-md z-30">
        <div className="p-5 flex items-center gap-3 border-b border-stone-200/70 dark:border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-[#1E3A5F] text-[#FAF7F2] flex items-center justify-center font-kr-sans text-xl font-bold shadow-sm relative">
            한
            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#D9483B] border-2 border-white dark:border-slate-900" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight tracking-tight text-[#1E3A5F] dark:text-sky-300">
              HangulFlow
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Học tiếng Hàn 100% Offline
            </p>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1.5 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-[#1E3A5F] text-white shadow-sm dark:bg-sky-600'
                    : 'text-slate-700 hover:bg-stone-100 dark:text-slate-300 dark:hover:bg-slate-800/80'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-stone-200/70 dark:border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between text-xs bg-stone-100 dark:bg-slate-800 px-3 py-2 rounded-xl">
            <span className="flex items-center gap-1.5 font-medium text-amber-600 dark:text-amber-400">
              <Flame className="w-4 h-4 fill-current" />
              {streak} ngày liên tiếp
            </span>
            <span
              className={`flex items-center gap-1 font-medium ${
                isOnline
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-sky-600 dark:text-sky-400'
              }`}
              title={
                offlineReady
                  ? 'Đã lưu bộ nhớ đệm Offline'
                  : isOnline
                    ? 'Đang trực tuyến'
                    : 'Đang chạy chế độ Offline'
              }
            >
              {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
              {offlineReady ? 'Offline OK' : isOnline ? 'Online' : 'Offline'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border border-stone-200 dark:border-slate-700 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-3.5 h-3.5" /> Giao diện tối
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5" /> Giao diện sáng
                </>
              )}
            </button>

            {canInstall && (
              <button
                type="button"
                onClick={onPromptInstall}
                className="flex items-center justify-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold bg-[#D9483B] text-white hover:bg-[#c53d31] transition-colors cursor-pointer"
                title="Cài đặt ứng dụng về máy"
              >
                <Download className="w-3.5 h-3.5" /> Cài App
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="md:hidden sticky top-0 z-20 bg-[#FAF7F2]/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-stone-200/80 dark:border-slate-800 px-4 py-2.5 safe-top flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#1E3A5F] text-[#FAF7F2] flex items-center justify-center font-kr-sans text-base font-bold relative">
            한
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#D9483B] border border-white" />
          </div>
          <div>
            <span className="font-bold text-base text-[#1E3A5F] dark:text-sky-300">
              HangulFlow
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
            <Flame className="w-3.5 h-3.5 fill-current" />
            {streak}
          </span>
          <span
            className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-1 rounded-full ${
              offlineReady
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
                : 'bg-stone-200 text-stone-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
            {offlineReady ? 'Offline OK' : isOnline ? 'Online' : 'Offline'}
          </span>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Đổi giao diện sáng tối"
            className="p-1.5 rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 min-w-0 w-full md:pl-64 lg:pl-72 pb-24 md:pb-8">
        <div className="max-w-5xl mx-auto px-3.5 sm:px-6 py-4 sm:py-6 min-w-0">{children}</div>
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-stone-200 dark:border-slate-800 safe-bottom">
        <div className="grid grid-cols-5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`flex flex-col items-center justify-center py-2 px-1 text-[11px] font-medium transition-colors ${
                  active
                    ? 'text-[#1E3A5F] dark:text-sky-400 font-semibold'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <div
                  className={`p-1 rounded-lg mb-0.5 ${
                    active ? 'bg-[#1E3A5F]/10 dark:bg-sky-500/20' : ''
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span className="truncate max-w-full">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
