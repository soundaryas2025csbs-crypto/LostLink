import {
  LayoutDashboard,
  Search,
  PlusCircle,
  Package,
  Settings,
  HelpCircle,
  Leaf,
} from "lucide-react";

const Sidebar = () => {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Browse Items", icon: Search },
    { name: "Report Lost Item", icon: PlusCircle },
    { name: "My Reports", icon: Package },
  ];

  return (
    <aside className="w-72 min-h-screen bg-[#0d2920] border-r border-emerald-900/50 text-white flex flex-col px-5 py-7">

      {/* Logo */}
      <div className="flex items-center gap-3 px-3 mb-12">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-400 to-green-700 flex items-center justify-center shadow-lg shadow-emerald-900/50">
          <Leaf size={25} className="text-white" />
        </div>

        <div>
          <h1 className="text-2xl font-bold tracking-wide">
            Lost<span className="text-emerald-400">Link</span>
          </h1>
          <p className="text-xs text-emerald-200/50 tracking-widest">
            SMART LOST & FOUND
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="mb-4 px-3">
        <p className="text-xs font-semibold text-emerald-400/60 uppercase tracking-widest">
          Main Menu
        </p>
      </div>

      <nav className="flex flex-col gap-3">
        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                index === 0
                  ? "bg-gradient-to-r from-emerald-600 to-green-500 text-white shadow-lg shadow-emerald-900/30"
                  : "text-emerald-100/70 hover:bg-emerald-900/50 hover:text-emerald-300"
              }`}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      {/* Preferences */}
      <div className="mt-12 mb-4 px-3">
        <p className="text-xs font-semibold text-emerald-400/60 uppercase tracking-widest">
          Preferences
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <button className="flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm text-emerald-100/70 hover:bg-emerald-900/50 hover:text-emerald-300 transition-all">
          <Settings size={20} />
          Settings
        </button>

        <button className="flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm text-emerald-100/70 hover:bg-emerald-900/50 hover:text-emerald-300 transition-all">
          <HelpCircle size={20} />
          Help & Support
        </button>
      </div>

      {/* Bottom Card */}
      <div className="mt-auto pt-10">
        <div className="rounded-2xl bg-gradient-to-br from-emerald-800 to-[#123b2c] border border-emerald-600/20 p-5">
          <Leaf className="text-emerald-300 mb-3" size={24} />

          <h3 className="font-semibold text-white mb-2">
            Lost something?
          </h3>

          <p className="text-xs text-emerald-100/60 leading-relaxed">
            Don't worry! Your next connection could be just one search away.
          </p>
        </div>

        <p className="text-center text-xs text-emerald-100/30 mt-6">
          © 2026 LostLink
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;