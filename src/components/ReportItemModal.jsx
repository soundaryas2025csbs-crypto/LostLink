import { useState } from "react";
import {
  X,
  Package,
  MapPin,
  CalendarDays,
  FileText,
  ImagePlus,
  Send,
} from "lucide-react";

function ReportItemModal({ onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    name: "",
    category: "Electronics",
    status: "Lost",
    location: "",
    date: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      ...formData,
      id: Date.now(),
      image: "",
      date: new Date(formData.date).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] bg-gray-900/60 backdrop-blur-sm flex items-center justify-center p-4">

      <div className="bg-white w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl">

        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-violet-600 p-6 text-white sticky top-0 z-10">

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <Package size={26} />
              </div>

              <div>
                <h2 className="text-xl font-bold">
                  Report an Item
                </h2>
                <p className="text-xs text-blue-100 mt-1">
                  Help someone reconnect with their belongings.
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-white/20 transition"
            >
              <X size={22} />
            </button>
          </div>

        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">

          {/* Status */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              What would you like to report?
            </label>

            <div className="grid grid-cols-2 gap-3">

              <button
                type="button"
                onClick={() =>
                  setFormData({ ...formData, status: "Lost" })
                }
                className={`p-4 rounded-xl border-2 font-semibold transition ${
                  formData.status === "Lost"
                    ? "border-red-500 bg-red-50 text-red-600"
                    : "border-gray-200 text-gray-500"
                }`}
              >
                Lost Item
              </button>

              <button
                type="button"
                onClick={() =>
                  setFormData({ ...formData, status: "Found" })
                }
                className={`p-4 rounded-xl border-2 font-semibold transition ${
                  formData.status === "Found"
                    ? "border-green-500 bg-green-50 text-green-600"
                    : "border-gray-200 text-gray-500"
                }`}
              >
                Found Item
              </button>

            </div>
          </div>

          {/* Item Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Item Name
            </label>

            <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-indigo-500">
              <Package size={19} className="text-indigo-500" />

              <input
                type="text"
                name="name"
                placeholder="e.g. Black Wallet"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full outline-none text-sm"
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Category
            </label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 text-sm"
            >
              <option>Electronics</option>
              <option>Accessories</option>
              <option>Documents</option>
              <option>Personal Items</option>
              <option>Clothing</option>
              <option>Other</option>
            </select>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Location
            </label>

            <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-indigo-500">
              <MapPin size={19} className="text-indigo-500" />

              <input
                type="text"
                name="location"
                placeholder="Where was it lost or found?"
                value={formData.location}
                onChange={handleChange}
                required
                className="w-full outline-none text-sm"
              />
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Date
            </label>

            <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-indigo-500">
              <CalendarDays size={19} className="text-indigo-500" />

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="w-full outline-none text-sm"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Description
            </label>

            <div className="flex items-start gap-3 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-indigo-500">
              <FileText size={19} className="text-indigo-500 mt-1" />

              <textarea
                name="description"
                placeholder="Describe the item..."
                value={formData.description}
                onChange={handleChange}
                required
                rows="3"
                className="w-full outline-none text-sm resize-none"
              />
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="border-2 border-dashed border-indigo-200 bg-indigo-50/50 rounded-xl p-5 text-center">
            <ImagePlus size={28} className="mx-auto text-indigo-500" />

            <p className="text-sm font-semibold text-gray-700 mt-2">
              Image upload
            </p>

            <p className="text-xs text-gray-400 mt-1">
              We'll add image upload functionality next.
            </p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-indigo-200 hover:shadow-xl hover:scale-[1.01] transition-all"
          >
            <Send size={18} />
            Submit Report
          </button>

        </form>
      </div>
    </div>
  );
}

export default ReportItemModal;