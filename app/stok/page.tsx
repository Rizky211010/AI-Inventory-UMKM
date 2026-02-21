"use client";

import { useState } from "react";

// Data dummy untuk stok
const stockData = [
  { id: 1, name: "Indomie Goreng", stock: 45, minStock: 20, price: 3500, category: "Mie Instan", status: "aman" },
  { id: 2, name: "Aqua 600ml", stock: 12, minStock: 24, price: 3000, category: "Minuman", status: "rendah" },
  { id: 3, name: "Teh Botol Sosro", stock: 8, minStock: 12, price: 5000, category: "Minuman", status: "kritis" },
  { id: 4, name: "Rokok Surya 16", stock: 25, minStock: 10, price: 25000, category: "Rokok", status: "aman" },
  { id: 5, name: "Pop Mie", stock: 18, minStock: 15, price: 5000, category: "Mie Instan", status: "aman" },
  { id: 6, name: "Roti Tawar Sari Roti", stock: 5, minStock: 8, price: 15000, category: "Roti", status: "kritis" },
  { id: 7, name: "Sabun Lifebuoy", stock: 20, minStock: 10, price: 7000, category: "Toiletries", status: "aman" },
  { id: 8, name: "Minyak Goreng 1L", stock: 10, minStock: 8, price: 18000, category: "Kebutuhan Dapur", status: "aman" },
  { id: 9, name: "Gula Pasir 1kg", stock: 6, minStock: 10, price: 15000, category: "Kebutuhan Dapur", status: "rendah" },
  { id: 10, name: "Kopi Kapal Api", stock: 30, minStock: 20, price: 2000, category: "Kopi", status: "aman" },
];

const categories = ["Semua", "Mie Instan", "Minuman", "Rokok", "Roti", "Toiletries", "Kebutuhan Dapur", "Kopi"];

const aiPredictions = [
  { product: "Aqua 600ml", prediction: "Stok habis dalam 2 hari", action: "Restock 24 pcs", urgency: "high" },
  { product: "Teh Botol Sosro", prediction: "Stok habis besok", action: "Restock 12 pcs", urgency: "critical" },
  { product: "Gula Pasir 1kg", prediction: "Stok habis dalam 4 hari", action: "Restock 10 pcs", urgency: "medium" },
  { product: "Roti Tawar", prediction: "Stok habis besok", action: "Restock 8 pcs", urgency: "critical" },
];

export default function StokPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [filterStatus, setFilterStatus] = useState<"semua" | "rendah" | "kritis">("semua");

  // Filter stok berdasarkan pencarian dan kategori
  const filteredStock = stockData.filter((item) => {
    const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCategory = selectedCategory === "Semua" || item.category === selectedCategory;
    const matchStatus = filterStatus === "semua" || 
                       (filterStatus === "rendah" && (item.status === "rendah" || item.status === "kritis")) ||
                       (filterStatus === "kritis" && item.status === "kritis");
    return matchSearch && matchCategory && matchStatus;
  });

  // Hitung statistik
  const totalProducts = stockData.length;
  const lowStockCount = stockData.filter(i => i.status === "rendah").length;
  const criticalCount = stockData.filter(i => i.status === "kritis").length;
  const totalValue = stockData.reduce((acc, item) => acc + (item.stock * item.price), 0);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Manajemen Stok</h1>
          <p className="text-slate-400 text-sm mt-1">Kelola inventaris produk warung Anda</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium text-sm hover:shadow-lg hover:shadow-primary-500/25 transition-all">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Tambah Produk
        </button>
      </div>

      {/* AI Predictions Alert */}
      <div className="glass rounded-xl p-5 border border-amber-500/30 bg-amber-500/5">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-white mb-2">🤖 Prediksi AI - Stok Perlu Diperhatikan</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {aiPredictions.map((pred, index) => (
                <div key={index} className={`flex items-center justify-between p-3 rounded-lg ${
                  pred.urgency === "critical" ? "bg-red-500/10 border border-red-500/30" :
                  pred.urgency === "high" ? "bg-amber-500/10 border border-amber-500/30" :
                  "bg-slate-700/30 border border-slate-600/30"
                }`}>
                  <div>
                    <p className="text-sm font-medium text-white">{pred.product}</p>
                    <p className="text-xs text-slate-400">{pred.prediction}</p>
                  </div>
                  <button className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${
                    pred.urgency === "critical" ? "bg-red-500 hover:bg-red-600 text-white" :
                    pred.urgency === "high" ? "bg-amber-500 hover:bg-amber-600 text-white" :
                    "bg-slate-600 hover:bg-slate-500 text-white"
                  }`}>
                    {pred.action}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <span className="text-slate-400 text-sm">Total Produk</span>
          </div>
          <p className="text-2xl font-bold text-white">{totalProducts}</p>
        </div>

        <div className="glass rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-slate-400 text-sm">Nilai Stok</span>
          </div>
          <p className="text-2xl font-bold text-white">Rp {(totalValue / 1000000).toFixed(1)}jt</p>
        </div>

        <div className="glass rounded-xl p-4 border border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <span className="text-slate-400 text-sm">Stok Rendah</span>
          </div>
          <p className="text-2xl font-bold text-amber-400">{lowStockCount}</p>
        </div>

        <div className="glass rounded-xl p-4 border border-red-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-slate-400 text-sm">Stok Kritis</span>
          </div>
          <p className="text-2xl font-bold text-red-400">{criticalCount}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="glass rounded-xl p-4 border border-slate-700/50">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Cari produk..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-primary-500/50"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
            {categories.slice(0, 5).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? "bg-primary-500 text-white"
                    : "bg-slate-800/50 text-slate-400 hover:text-white border border-slate-700/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Status Filter */}
          <div className="flex gap-1 p-1 glass rounded-lg border border-slate-700/50">
            {(["semua", "rendah", "kritis"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
                  filterStatus === s
                    ? s === "kritis" ? "bg-red-500 text-white" : s === "rendah" ? "bg-amber-500 text-white" : "bg-primary-500 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stock Table */}
      <div className="glass rounded-xl border border-slate-700/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-800/50 border-b border-slate-700/50">
                <th className="text-left py-4 px-4 text-sm font-medium text-slate-400">Produk</th>
                <th className="text-center py-4 px-4 text-sm font-medium text-slate-400">Kategori</th>
                <th className="text-center py-4 px-4 text-sm font-medium text-slate-400">Stok</th>
                <th className="text-center py-4 px-4 text-sm font-medium text-slate-400">Min. Stok</th>
                <th className="text-right py-4 px-4 text-sm font-medium text-slate-400">Harga</th>
                <th className="text-center py-4 px-4 text-sm font-medium text-slate-400">Status</th>
                <th className="text-center py-4 px-4 text-sm font-medium text-slate-400">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredStock.map((item) => (
                <tr key={item.id} className="border-b border-slate-700/30 hover:bg-slate-800/30 transition-colors">
                  <td className="py-4 px-4">
                    <p className="text-sm font-medium text-white">{item.name}</p>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="text-sm text-slate-400">{item.category}</span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className={`text-sm font-bold ${
                      item.status === "kritis" ? "text-red-400" :
                      item.status === "rendah" ? "text-amber-400" :
                      "text-white"
                    }`}>{item.stock}</span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="text-sm text-slate-400">{item.minStock}</span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="text-sm text-white">Rp {item.price.toLocaleString("id-ID")}</span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${
                      item.status === "aman" ? "bg-emerald-500/20 text-emerald-400" :
                      item.status === "rendah" ? "bg-amber-500/20 text-amber-400" :
                      "bg-red-500/20 text-red-400"
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        item.status === "aman" ? "bg-emerald-400" :
                        item.status === "rendah" ? "bg-amber-400" :
                        "bg-red-400"
                      }`} />
                      {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </button>
                      <button className="p-2 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredStock.length === 0 && (
          <div className="py-12 text-center">
            <svg className="w-12 h-12 text-slate-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            <p className="text-slate-400">Tidak ada produk ditemukan</p>
          </div>
        )}
      </div>
    </div>
  );
}