import { ShieldAlert, Backpack, Contact, BookOpen } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'planim', label: 'Planım', icon: ShieldAlert },
  { id: 'cantam', label: 'Çantam', icon: Backpack },
  { id: 'kartim', label: 'Kartım', icon: Contact },
  { id: 'rehber', label: 'Rehber', icon: BookOpen },
];

export default function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav
      aria-label="Alt Navigasyon"
      className="fixed bottom-0 inset-x-0 z-30 max-w-md mx-auto bg-[#0A0A0A] border-t border-x border-neutral-900 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-4 h-[68px]">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;

          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 h-[68px] transition-colors active:bg-neutral-900/60 ${
                isActive
                  ? 'text-[#F97316]'
                  : 'text-[#737373] hover:text-neutral-300'
              }`}
            >
              {isActive && (
                <span className="absolute top-0 inset-x-5 h-[2px] bg-[#F97316] rounded-b-full" />
              )}
              <Icon
                className={`w-5 h-5 ${
                  isActive ? 'stroke-[2.25]' : 'stroke-[1.75]'
                }`}
              />
              <span className="text-[11px] font-semibold tracking-tight leading-none">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}