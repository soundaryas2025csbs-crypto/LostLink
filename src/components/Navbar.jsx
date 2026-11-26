import { Search, Bell, UserCircle } from "lucide-react";

const Navbar = () => {
  return (
    <header className="w-full h-20 bg-[#0d2920] border-b border-emerald-900/50 px-8 flex items-center justify-between">

      {/* Search */}
      <div className="flex items-center bg-[#14372a] border border-emerald-800/60 rounded-xl px-4 py-3 w-96">
        <Search size={19} className="text-emerald-400" />

        <input
          type="text"
          placeholder="Search lost or found items..."
          className="bg-transparent outline-none border-none ml-3 w-full text-sm text-white placeholder:text-emerald-100/40"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6">

        <button className="relative p-3 rounded-xl bg-[#14372a] hover:bg-emerald-900/60 transition">
          <Bell size={20} className="text-emerald-200" />

          <span className="absolute top-2 right-2 w-2 h-2 bg-yellow-400 rounded-full"></span>
        </button>

        <div className="flex items-center gap-3 border-l border-emerald-800 pl-6">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-green-700 flex items-center justify-center">
            <UserCircle size={25} className="text-white" />
          </div>

          <div>
            <p className="text-sm font-semibold text-white">
              Welcome Back
            </p>
            <p className="text-xs text-emerald-300/60">
              User Account
            </p>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Navbar;