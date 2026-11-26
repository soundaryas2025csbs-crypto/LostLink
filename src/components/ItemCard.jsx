import { MapPin, CalendarDays, ArrowUpRight } from "lucide-react";

const ItemCard = ({ item }) => {
  return (
    <div className="group bg-[#0d2920] border border-emerald-900/60 rounded-2xl overflow-hidden shadow-xl shadow-black/20 hover:border-emerald-500/50 hover:-translate-y-2 transition-all duration-300">

      {/* Image */}
      <div className="h-48 bg-gradient-to-br from-emerald-800 via-[#123b2c] to-[#071c16] flex items-center justify-center relative">

        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-emerald-300/30 text-5xl">✦</div>
        )}

        <span
          className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold ${
            item.type === "Lost"
              ? "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30"
              : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
          }`}
        >
          {item.type}
        </span>

      </div>

      {/* Content */}
      <div className="p-5">

        <div className="flex justify-between items-start">
          <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition">
            {item.name}
          </h3>

          <ArrowUpRight
            size={20}
            className="text-emerald-400 opacity-0 group-hover:opacity-100 transition"
          />
        </div>

        <p className="text-sm text-emerald-100/50 mt-2 line-clamp-2">
          {item.description}
        </p>

        <div className="flex flex-col gap-3 mt-5 text-xs text-emerald-100/60">

          <div className="flex items-center gap-2">
            <MapPin size={15} className="text-emerald-400" />
            {item.location}
          </div>

          <div className="flex items-center gap-2">
            <CalendarDays size={15} className="text-yellow-400" />
            {item.date}
          </div>

        </div>

        <button className="w-full mt-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-green-500 text-white text-sm font-semibold hover:from-emerald-500 hover:to-green-400 transition-all shadow-lg shadow-emerald-950/30">
          View Details
        </button>

      </div>
    </div>
  );
};

export default ItemCard;