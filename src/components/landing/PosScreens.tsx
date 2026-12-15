import React from "react";

interface CashierMenuItem {
  category: string;
  badgeColor: string;
  name: string;
  price: string;
  stock: string;
  outOfStock?: boolean;
  selectedQty?: string;
}

const CASHIER_MENU: CashierMenuItem[] = [
  {
    category: "Coffee",
    badgeColor: "bg-amber-50 text-amber-800",
    name: "Iced Americano",
    price: "Rp 15.000",
    stock: "Stok: 97",
  },
  {
    category: "Non Coffee",
    badgeColor: "bg-emerald-50 text-emerald-700",
    name: "Creamy Matcha Latte",
    price: "Rp 22.000",
    stock: "Stok: 42",
    selectedQty: "1x",
  },
  {
    category: "Signature",
    badgeColor: "bg-amber-50 text-amber-700",
    name: "Es Kopi Resik Signature",
    price: "Rp 18.000",
    stock: "Stok: 51",
  },
  {
    category: "Makanan",
    badgeColor: "bg-rose-50 text-rose-700",
    name: "Croissant Butter",
    price: "Rp 18.000",
    stock: "Habis",
    outOfStock: true,
  },
  {
    category: "Makanan",
    badgeColor: "bg-rose-50 text-rose-700",
    name: "French Fries Crispy",
    price: "Rp 12.000",
    stock: "Stok: 23",
    selectedQty: "1x",
  },
  {
    category: "Makanan",
    badgeColor: "bg-rose-50 text-rose-700",
    name: "Roti Bakar Srikaya",
    price: "Rp 15.000",
    stock: "Stok: 18",
  },
];

const CATEGORIES = [
  { label: "Semua Kategori", active: true },
  { label: "Makanan", active: false },
  { label: "Coffee", active: false },
  { label: "Non-Coffee", active: false },
  { label: "Signature", active: false },
];

/**
 * Screen 1: Cashier interface modeled faithfully after ResikPOS screenshot 1.
 */
export function CashierScreen() {
  return (
    <div className="flex flex-1 flex-col justify-between p-3 sm:p-5 text-slate-950">
      {/* App top header */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#003082]/10 bg-white px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold tracking-tight text-[#003082] sm:text-sm">
            Resik<span className="text-[#0dcdb8]">POS</span>
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[9px] font-medium text-slate-600 sm:text-[10px]">
            ResikPOS Tasikmalaya #01
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[9px] font-semibold text-emerald-700 sm:text-[10px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0dcdb8]" />
            Shift #1
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-[9px] font-semibold sm:text-[10px]">
          <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-slate-600">
            Laporan
          </span>
          <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-slate-600">
            Riwayat
          </span>
          <span className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-rose-600">
            Tutup Shift
          </span>
        </div>
      </div>

      {/* Main split POS workspace */}
      <div className="mt-3 grid flex-1 grid-cols-1 gap-3 md:grid-cols-12">
        {/* Left menu area */}
        <div className="flex flex-col md:col-span-8">
          <div className="flex items-center gap-2">
            <div className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[10px] text-slate-400 sm:text-[11px]">
              Cari nama menu, kategori, atau SKU...
            </div>
            <span className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-[10px] font-semibold text-slate-700 sm:text-[11px]">
              ✓ Tersedia
            </span>
          </div>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <span
                key={cat.label}
                className={`rounded-full px-3 py-1 text-[9px] font-semibold sm:text-[10px] ${
                  cat.active
                    ? "bg-[#003082] text-white"
                    : "border border-slate-200 bg-white text-slate-600"
                }`}
              >
                {cat.label}
              </span>
            ))}
          </div>

          <div className="mt-3 grid flex-1 grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
            {CASHIER_MENU.map((item) => (
              <div
                key={item.name}
                className={`flex flex-col justify-between rounded-xl border bg-white p-3 sm:p-3.5 transition-colors ${
                  item.selectedQty
                    ? "border-[#0dcdb8] ring-1 ring-[#0dcdb8]/30"
                    : "border-slate-200/80"
                } ${item.outOfStock ? "opacity-65" : ""}`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[8px] font-semibold sm:text-[9px] ${item.badgeColor}`}
                  >
                    {item.category}
                  </span>
                  {item.selectedQty && (
                    <span className="rounded-full bg-[#003082] px-1.5 py-0.5 text-[8px] font-bold text-white">
                      {item.selectedQty}
                    </span>
                  )}
                </div>

                <div className="mt-3">
                  <p className="truncate text-[11px] font-bold text-slate-900 sm:text-xs">
                    {item.name}
                  </p>
                  <p className="mt-1.5 text-[11px] font-bold text-[#003082] sm:text-xs">
                    {item.price}
                  </p>
                  <p
                    className={`mt-1 text-[9px] sm:text-[10px] ${
                      item.outOfStock ? "font-semibold text-rose-500" : "text-slate-500"
                    }`}
                  >
                    {item.stock}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right active order panel */}
        <div className="flex flex-col justify-between rounded-xl border border-[#003082]/10 bg-white p-3 sm:p-3.5 md:col-span-4">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-slate-900">
                  Pesanan Aktif
                </span>
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#0dcdb8] text-[9px] font-bold text-slate-950">
                  2
                </span>
              </div>
              <span className="text-[10px] text-slate-400">⏸ &nbsp; 🗑</span>
            </div>

            <div className="mt-2.5 grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1 text-[9px] font-semibold sm:text-[10px]">
              <span className="rounded-md bg-[#003082] py-1 text-center text-white">
                Dine In
              </span>
              <span className="py-1 text-center text-slate-600">Take Away</span>
              <span className="py-1 text-center text-slate-600">Delivery</span>
            </div>

            <div className="mt-2.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[9px] text-slate-400 sm:text-[10px]">
              No. Meja / Nama Pelanggan (opsional)...
            </div>

            <div className="mt-3 space-y-2.5 border-t border-slate-100 pt-3">
              <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px]">
                <div className="min-w-0">
                  <p className="truncate font-bold text-slate-900">
                    Creamy Matcha Latte
                  </p>
                  <p className="text-[9px] text-slate-500">Rp 22.000 • Tambah catatan</p>
                </div>
                <span className="shrink-0 rounded-md border border-slate-200 px-1.5 py-0.5 text-[9px] font-bold text-slate-700">
                  - 1 +
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px]">
                <div className="min-w-0">
                  <p className="truncate font-bold text-slate-900">
                    French Fries Crispy
                  </p>
                  <p className="text-[9px] text-slate-500">Rp 12.000 • Tambah catatan</p>
                </div>
                <span className="shrink-0 rounded-md border border-slate-200 px-1.5 py-0.5 text-[9px] font-bold text-slate-700">
                  - 1 +
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 border-t border-slate-100 pt-3">
            <div className="flex items-center justify-between text-[10px] text-slate-500">
              <span>Mode: Dine In</span>
              <span>2 item</span>
            </div>
            <div className="mt-1 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase text-slate-500">
                Total Tagihan
              </span>
              <span className="text-sm font-bold text-[#003082]">Rp 34.000</span>
            </div>
            <div className="mt-2.5 rounded-xl bg-[#0dcdb8] py-2.5 text-center text-xs font-bold text-white shadow-xs">
              Bayar Sekarang
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Screen 2: Transaction History & Analytics modeled after ResikPOS screenshot 2.
 */
export function AnalyticsScreen() {
  const kpis = [
    { label: "OMZET BERSIH", value: "Rp 682.000", sub: "7 transaksi sukses", accent: "border-emerald-200" },
    { label: "TUNAI (CASH)", value: "Rp 363.000", sub: "Masuk laci kasir", accent: "border-slate-200" },
    { label: "QRIS & VA", value: "Rp 319.000", sub: "QRIS 115rb • VA 204rb", accent: "border-blue-200" },
    { label: "RATA-RATA / STRUK", value: "Rp 97.429", sub: "Total 7 struk", accent: "border-slate-200" },
    { label: "VOID (0.0%)", value: "0 Struk", sub: "Nilai: Rp 0", accent: "border-rose-200" },
  ];

  const receipts = [
    { id: "RSP-1797195694036-589", method: "QRIS", total: "Rp 66.000", items: "4 item terjual" },
    { id: "RSP-1797194218804-520", method: "VA", total: "Rp 204.000", items: "12 item terjual", selected: true },
    { id: "RSP-1797193397757-159", method: "Cash", total: "Rp 73.000", items: "5 item terjual" },
    { id: "RSP-1797193349653-335", method: "Cash", total: "Rp 161.000", items: "9 item terjual" },
  ];

  return (
    <div className="flex flex-1 flex-col justify-between p-3 sm:p-5 text-slate-950">
      <div>
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-bold text-slate-900 sm:text-sm">
              Riwayat &amp; Analitik Transaksi
            </p>
            <p className="text-[9px] text-slate-500 sm:text-[10px]">
              ResikPOS Tasikmalaya #01 • Reza Kasir
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-[9px] font-semibold sm:text-[10px]">
            <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-emerald-700">
              Export Excel
            </span>
            <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-slate-700">
              Muat Ulang
            </span>
          </div>
        </div>

        {/* 5 KPI cards */}
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className={`rounded-xl border ${kpi.accent} bg-white p-2.5`}
            >
              <p className="truncate text-[8px] font-bold text-slate-500">{kpi.label}</p>
              <p className="mt-1 text-xs font-bold text-slate-950">{kpi.value}</p>
              <p className="truncate text-[8px] text-slate-500">{kpi.sub}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[9px] font-semibold">
          <span className="rounded-full bg-[#003082] px-2.5 py-1 text-white">
            Hari Ini
          </span>
          <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-slate-600">
            7 Hari
          </span>
          <span className="rounded-full border border-[#0dcdb8] bg-[#0dcdb8]/10 px-2.5 py-1 text-[#003082]">
            Semua Metode
          </span>
          <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-slate-600">
            Cash
          </span>
          <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-slate-600">
            QRIS
          </span>
          <span className="rounded-full bg-[#003082] px-2.5 py-1 text-white">
            Semua Status
          </span>
        </div>
      </div>

      {/* Receipt list & detail */}
      <div className="mt-3 grid flex-1 grid-cols-1 gap-3 md:grid-cols-12">
        <div className="space-y-2 md:col-span-7">
          {receipts.map((trx) => (
            <div
              key={trx.id}
              className={`flex items-center justify-between rounded-xl border bg-white px-3 py-2.5 ${
                trx.selected
                  ? "border-[#0dcdb8] ring-1 ring-[#0dcdb8]/30"
                  : "border-slate-200/80"
              }`}
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold text-slate-900 sm:text-[11px]">
                    {trx.id}
                  </span>
                  <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[8px] font-semibold text-emerald-700">
                    ✓ Success
                  </span>
                </div>
                <p className="mt-0.5 text-[9px] text-slate-500">
                  {trx.method} • {trx.items}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-slate-950 sm:text-[11px]">
                  {trx.total}
                </p>
                <span className="text-[9px] font-semibold text-[#003082]">Detail</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-3 md:col-span-5">
          <div>
            <div className="text-center">
              <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[8px] font-bold text-emerald-700">
                ✓ TRANSAKSI SUKSES
              </span>
              <p className="mt-1.5 text-[11px] font-bold text-slate-950">
                RSP-1797194218804-520
              </p>
            </div>

            <div className="mt-2.5 space-y-1 rounded-lg bg-slate-50 p-2.5 text-[9px]">
              <div className="flex justify-between">
                <span className="text-slate-500">Outlet</span>
                <span className="font-semibold text-slate-900">
                  ResikPOS Tasikmalaya #01
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Kasir</span>
                <span className="font-semibold text-slate-900">Reza Kasir</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Metode Bayar</span>
                <span className="rounded bg-indigo-50 px-1.5 py-0.5 font-bold text-[#003082]">
                  VA
                </span>
              </div>
            </div>

            <div className="mt-2.5 space-y-1.5 text-[9px]">
              <div className="flex justify-between">
                <span className="text-slate-600">Roti Bakar Srikaya (2x)</span>
                <span className="font-semibold">Rp 30.000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">French Fries Crispy (2x)</span>
                <span className="font-semibold">Rp 24.000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Croissant Butter (2x)</span>
                <span className="font-semibold">Rp 36.000</span>
              </div>
            </div>
          </div>

          <div className="mt-3 border-t border-slate-100 pt-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold text-slate-500">TOTAL</span>
              <span className="text-xs font-bold text-[#003082]">Rp 204.000</span>
            </div>
            <div className="mt-2 rounded-lg bg-[#003082] py-2 text-center text-[10px] font-bold text-white">
              Struk &amp; Cetak
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Screen 3: Automated Stock & Recipe Management view.
 */
export function InventoryScreen() {
  const items = [
    {
      menu: "Creamy Matcha Latte",
      recipe: "Matcha Powder 12gr • Susu UHT 180ml • Gula Cair 20ml",
      stock: "42 Porsi",
      status: "Tersedia",
      statusColor: "bg-emerald-50 text-emerald-700",
    },
    {
      menu: "Es Kopi Resik Signature",
      recipe: "Espresso Double Shot • Susu Evaporasi 60ml • Aren 25ml",
      stock: "51 Porsi",
      status: "Tersedia",
      statusColor: "bg-emerald-50 text-emerald-700",
    },
    {
      menu: "Roti Bakar Srikaya",
      recipe: "Roti Tawar Tebal 2pcs • Selai Srikaya 35gr • Mentega 15gr",
      stock: "18 Porsi",
      status: "Menipis",
      statusColor: "bg-amber-50 text-amber-700",
    },
    {
      menu: "Croissant Butter",
      recipe: "Pastry Dough Croissant 1pcs • Butter Glaze 10gr",
      stock: "0 Porsi",
      status: "Habis",
      statusColor: "bg-rose-50 text-rose-700",
    },
  ];

  return (
    <div className="flex flex-1 flex-col justify-between p-3 sm:p-5 text-slate-950">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#003082]/10 bg-white px-3.5 py-2.5">
          <div>
            <p className="text-xs font-bold text-[#003082] sm:text-sm">
              Manajemen Stok &amp; Resep Otomatis
            </p>
            <p className="text-[9px] text-slate-500 sm:text-[10px]">
              Pemotongan bahan baku real-time setiap transaksi selesai
            </p>
          </div>
          <span className="rounded-lg bg-[#003082] px-3 py-1.5 text-[10px] font-bold text-white">
            + Tambah Resep
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2.5">
          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <p className="text-[9px] text-slate-500">Total Menu &amp; Varian</p>
            <p className="mt-1 text-base font-bold text-[#003082]">48 SKU</p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-white p-3">
            <p className="text-[9px] text-slate-500">Perlu Restock</p>
            <p className="mt-1 text-base font-bold text-amber-600">3 Bahan</p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-white p-3">
            <p className="text-[9px] text-slate-500">Sinkronisasi Dapur</p>
            <p className="mt-1 text-base font-bold text-[#0dcdb8]">Otomatis</p>
          </div>
        </div>
      </div>

      <div className="mt-3 space-y-2">
        {items.map((item) => (
          <div
            key={item.menu}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-white px-3.5 py-3"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-bold text-slate-900 sm:text-xs">
                {item.menu}
              </p>
              <p className="mt-0.5 truncate text-[9px] text-slate-500 sm:text-[10px]">
                {item.recipe}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-[#003082]">{item.stock}</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold ${item.statusColor}`}
              >
                {item.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Screen 4: Shift Control & Multi-Outlet Synchronization view.
 */
export function ShiftOutletScreen() {
  const outlets = [
    {
      name: "ResikPOS Tasikmalaya #01",
      cashier: "Reza Kasir • Shift #1 Aktif",
      revenue: "Rp 682.000",
      status: "Online",
    },
    {
      name: "ResikPOS Bandung Dago #02",
      cashier: "Nadia Putri • Shift #2 Aktif",
      revenue: "Rp 1.245.000",
      status: "Online",
    },
    {
      name: "ResikPOS Garut Kota #03",
      cashier: "Budi Santoso • Shift Ditutup",
      revenue: "Rp 918.000",
      status: "Terkonsolidasi",
    },
  ];

  return (
    <div className="flex flex-1 flex-col justify-between p-3 sm:p-5 text-slate-950">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#003082]/10 bg-white px-3.5 py-2.5">
          <div>
            <p className="text-xs font-bold text-[#003082] sm:text-sm">
              Kendali Shift &amp; Multi-Outlet Terpusat
            </p>
            <p className="text-[9px] text-slate-500 sm:text-[10px]">
              Pantau kas laci, tutup shift, dan performa cabang dalam satu layar
            </p>
          </div>
          <span className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-[10px] font-bold text-rose-600">
            Tutup Shift
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2.5">
          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <p className="text-[9px] text-slate-500">Total Omzet Cabang</p>
            <p className="mt-1 text-base font-bold text-[#003082]">Rp 2.845.000</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <p className="text-[9px] text-slate-500">Kas Awal + Tunai</p>
            <p className="mt-1 text-base font-bold text-slate-950">Rp 1.420.000</p>
          </div>
          <div className="rounded-xl border border-[#0dcdb8]/40 bg-[#0dcdb8]/10 p-3">
            <p className="text-[9px] text-slate-600">Status Sinkronisasi</p>
            <p className="mt-1 text-base font-bold text-[#003082]">3/3 Cabang</p>
          </div>
        </div>
      </div>

      <div className="mt-3 space-y-2.5">
        {outlets.map((outlet) => (
          <div
            key={outlet.name}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-white px-3.5 py-3"
          >
            <div>
              <p className="text-[11px] font-bold text-slate-900 sm:text-xs">
                {outlet.name}
              </p>
              <p className="mt-0.5 text-[9px] text-slate-500 sm:text-[10px]">
                {outlet.cashier}
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-[11px] font-bold text-[#003082] sm:text-xs">
                {outlet.revenue}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[9px] font-bold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0dcdb8]" />
                {outlet.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
