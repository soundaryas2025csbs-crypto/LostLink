import { useState, useEffect } from "react";

import {
  Plus,
  Search,
  Filter,
  Package,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StatsCard from "../components/StatsCard";
import ItemCard from "../components/ItemCard";
import ReportItemModal from "../components/ReportItemModal";

function Dashboard() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [items, setItems] = useState([]);
  const [showReportModal, setShowReportModal] = useState(false);

  useEffect(() => {
    const sampleItems = [
      {
        id: 1,
        name: "Black Wallet",
        category: "Accessories",
        status: "Lost",
        type: "Lost",
        location: "College Library",
        date: "26 Nov 2026",
        description: "Black leather wallet with cards inside.",
        image: "",
      },
      {
        id: 2,
        name: "Blue Water Bottle",
        category: "Personal Items",
        status: "Found",
        type: "Found",
        location: "College Canteen",
        date: "25 Nov 2026",
        description: "Blue reusable water bottle.",
        image: "",
      },
      {
        id: 3,
        name: "Wireless Earbuds",
        category: "Electronics",
        status: "Lost",
        type: "Lost",
        location: "Computer Lab",
        date: "24 Nov 2026",
        description: "White wireless earbuds in a case.",
        image: "",
      },
      {
        id: 4,
        name: "Student ID Card",
        category: "Documents",
        status: "Found",
        type: "Found",
        location: "Main Block",
        date: "23 Nov 2026",
        description: "Student identity card found near entrance.",
        image: "",
      },
    ];

    setItems(sampleItems);
  }, []);

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || item.status === filter;

    return matchesSearch && matchesFilter;
  });

  const handleNavigation = (page) => {
    setActivePage(page);
    setSidebarOpen(false);
  };

  const handleReportSubmit = (newItem) => {
    setItems((previousItems) => [newItem, ...previousItems]);
  };

  return (
    <div className="min-h-screen bg-[#071c16]">

      <Navbar onMenuClick={() => setSidebarOpen(true)} />

      <div className="flex">

        <Sidebar
          activePage={activePage}
          onNavigate={handleNavigation}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="flex-1 min-w-0 p-5 md:p-8 lg:p-10">

          {/* Welcome Banner */}
          <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#064e3b] via-[#047857] to-[#14532d] p-7 md:p-10 mb-9 shadow-xl shadow-black/30 border border-emerald-500/20">

            <div className="absolute -right-10 -top-20 w-72 h-72 rounded-full bg-emerald-200/10 blur-sm" />

            <div className="absolute right-40 -bottom-32 w-64 h-64 rounded-full bg-yellow-300/10 blur-sm" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">

              <div>

                <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 text-emerald-100 px-4 py-2 rounded-full text-xs font-semibold mb-5 backdrop-blur-sm">

                  <Sparkles size={15} />

                  YOUR SMART LOST & FOUND PLATFORM

                </div>

                <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">

                  Find What's Lost.

                  <br />

                  <span className="text-emerald-200">
                    Reunite What's Yours.
                  </span>

                </h1>

                <p className="text-emerald-100/80 mt-4 max-w-lg text-sm md:text-base leading-7">

                  Welcome to LostLink! Discover lost belongings,
                  report found items and help your campus community
                  reconnect with what matters.

                </p>

                <button
                  onClick={() => setShowReportModal(true)}
                  className="mt-7 inline-flex items-center gap-3 bg-[#e8c978] text-[#173b2b] px-6 py-3.5 rounded-xl font-bold text-sm shadow-lg hover:bg-[#f4d991] hover:scale-105 transition-all duration-300"
                >
                  <Plus size={19} />

                  Report an Item

                  <ArrowRight size={17} />
                </button>

              </div>

              <div className="hidden lg:flex items-center justify-center">

                <div className="w-48 h-48 rounded-full bg-emerald-100/10 border border-emerald-100/20 flex items-center justify-center backdrop-blur-sm">

                  <div className="w-36 h-36 rounded-full bg-emerald-100/10 flex items-center justify-center">

                    <Package
                      size={75}
                      className="text-emerald-100"
                      strokeWidth={1.5}
                    />

                  </div>

                </div>

              </div>

            </div>

          </section>

          {/* Statistics */}
          <section className="mb-10">

            <div className="flex items-center justify-between mb-6">

              <div>

                <h2 className="text-xl font-extrabold text-emerald-50">
                  Dashboard Overview
                </h2>

                <p className="text-sm text-emerald-100/50 mt-1">
                  Here's what's happening in your community.
                </p>

              </div>

              <span className="hidden sm:block text-xs font-semibold text-emerald-300 bg-emerald-900/40 border border-emerald-700/30 px-4 py-2 rounded-full">
                LIVE OVERVIEW
              </span>

            </div>

            <StatsCard />

          </section>

          {/* Recent Items */}
          <section>

            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5 mb-7">

              <div>

                <h2 className="text-2xl font-extrabold text-emerald-50">
                  Recent Lost & Found Items
                </h2>

                <p className="text-sm text-emerald-100/50 mt-2">
                  Explore recently reported belongings around your campus.
                </p>

              </div>

              {/* Search and Filter */}
              <div className="flex flex-col sm:flex-row gap-3">

                <div className="flex items-center gap-3 bg-[#0d2920] border border-emerald-800/60 rounded-xl px-4 py-3 shadow-sm focus-within:border-emerald-400 focus-within:ring-2 focus-within:ring-emerald-900 transition-all">

                  <Search size={19} className="text-emerald-400" />

                  <input
                    type="text"
                    placeholder="Search items..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="outline-none text-sm w-full sm:w-44 bg-transparent text-white placeholder:text-emerald-100/40"
                  />

                </div>

                <div className="flex items-center gap-3 bg-[#0d2920] border border-emerald-800/60 rounded-xl px-4 py-3 shadow-sm">

                  <Filter size={19} className="text-emerald-400" />

                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="outline-none text-sm bg-transparent font-medium text-emerald-100"
                  >

                    <option className="bg-[#0d2920]" value="All">All Items</option>

                    <option className="bg-[#0d2920]" value="Lost">Lost Items</option>

                    <option className="bg-[#0d2920]" value="Found">Found Items</option>

                  </select>

                </div>

              </div>

            </div>

            {/* Item Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-7">

              {filteredItems.length > 0 ? (

                filteredItems.map((item) => (

                  <ItemCard
                    key={item.id}
                    item={item}
                  />

                ))

              ) : (

                <div className="col-span-full bg-[#0d2920] rounded-3xl p-14 text-center border border-emerald-900/60 shadow-sm">

                  <div className="w-20 h-20 mx-auto rounded-2xl bg-emerald-900/40 flex items-center justify-center">

                    <Package
                      size={38}
                      className="text-emerald-400"
                    />

                  </div>

                  <h3 className="text-xl font-bold text-emerald-50 mt-5">
                    No Items Found
                  </h3>

                  <p className="text-sm text-emerald-100/50 mt-2">
                    Try searching with a different name or changing the filter.
                  </p>

                </div>

              )}

            </div>

          </section>

        </main>

      </div>

      {/* Report Item Modal */}
      {showReportModal && (

        <ReportItemModal
          onClose={() => setShowReportModal(false)}
          onSubmit={handleReportSubmit}
        />

      )}

    </div>
  );
}

export default Dashboard;