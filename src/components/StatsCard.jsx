import {
  Package,
  Search,
  CheckCircle,
  Clock,
} from "lucide-react";

const StatsCard = () => {
  const stats = [
    {
      title: "Total Reports",
      value: "128",
      icon: Package,
      color: "emerald",
    },
    {
      title: "Lost Items",
      value: "48",
      icon: Search,
      color: "gold",
    },
    {
      title: "Found Items",
      value: "65",
      icon: CheckCircle,
      color: "mint",
    },
    {
      title: "Pending Items",
      value: "15",
      icon: Clock,
      color: "green",
    },
  ];

  const themes = {
    emerald: "from-emerald-500/20 to-emerald-900/10 text-emerald-300 border-emerald-500/20",
    gold: "from-yellow-500/20 to-yellow-900/10 text-yellow-300 border-yellow-500/20",
    mint: "from-teal-500/20 to-teal-900/10 text-teal-300 border-teal-500/20",
    green: "from-green-500/20 to-green-900/10 text-green-300 border-green-500/20",
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className={`bg-gradient-to-br ${themes[stat.color]} border rounded-2xl p-6 shadow-xl shadow-black/10 hover:-translate-y-2 transition-all duration-300`}
          >

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-emerald-100/60 font-medium">
                  {stat.title}
                </p>

                <h2 className="text-3xl font-bold text-white mt-3">
                  {stat.value}
                </h2>
              </div>

              <div className="w-12 h-12 rounded-xl bg-[#14372a] flex items-center justify-center">
                <Icon size={24} />
              </div>

            </div>

            <div className="mt-5 h-1.5 rounded-full bg-emerald-950/50 overflow-hidden">
              <div className="h-full w-2/3 rounded-full bg-current opacity-60" />
            </div>

          </div>
        );
      })}

    </div>
  );
};

export default StatsCard;