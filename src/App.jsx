import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Statistik from "./components/Statistik";

function App() {
  const dataBarang = [
    {
      kodeBarang: "KMP-001",
      namaBarang: "Komputer Desktop",
      kategori: "Komputer",
      nilaiBarang: 12000000,
      jumlahBarang: 5,
    },
    {
      kodeBarang: "ATK-001",
      namaBarang: "Kertas A4",
      kategori: "Alat Tulis",
      nilaiBarang: 55000,
      jumlahBarang: 20,
    },
    {
      kodeBarang: "FNT-001",
      namaBarang: "Meja Kerja",
      kategori: "Furnitur",
      nilaiBarang: 1500000,
      jumlahBarang: 8,
    },
    {
      kodeBarang: "KMP-002",
      namaBarang: "Laptop",
      kategori: "Komputer",
      nilaiBarang: 9500000,
      jumlahBarang: 10,
    },
    {
      kodeBarang: "ATK-002",
      namaBarang: "Pulpen",
      kategori: "Alat Tulis",
      nilaiBarang: 5000,
      jumlahBarang: 100,
    },
    {
      kodeBarang: "FNT-002",
      namaBarang: "Kursi Kantor",
      kategori: "Furnitur",
      nilaiBarang: 850000,
      jumlahBarang: 12,
    },
    {
      kodeBarang: "ELK-001",
      namaBarang: "Proyektor",
      kategori: "Elektronik",
      nilaiBarang: 4800000,
      jumlahBarang: 3,
    },
    {
      kodeBarang: "ATK-003",
      namaBarang: "Spidol Papan Tulis",
      kategori: "Alat Tulis",
      nilaiBarang: 12000,
      jumlahBarang: 30,
    },
    {
      kodeBarang: "ELK-002",
      namaBarang: "Printer",
      kategori: "Elektronik",
      nilaiBarang: 2200000,
      jumlahBarang: 4,
    },
    {
      kodeBarang: "FNT-003",
      namaBarang: "Lemari Arsip",
      kategori: "Furnitur",
      nilaiBarang: 1750000,
      jumlahBarang: 6,
    },
  ];

  const [keyword, setKeyword] = useState("");
  const [namaBarangFilter, setNamaBarangFilter] = useState("Semua");
  const [kodeBarangFilter, setKodeBarangFilter] = useState("Semua");
  const [kategoriFilter, setKategoriFilter] = useState("Semua");

  const barangFiltered = dataBarang.filter((barang) => {
    const cocokKeyword = `${barang.kodeBarang} ${barang.namaBarang}`
      .toLowerCase()
      .includes(keyword.toLowerCase());
    const cocokNama =
      namaBarangFilter === "Semua" || barang.namaBarang === namaBarangFilter;
    const cocokKode =
      kodeBarangFilter === "Semua" || barang.kodeBarang === kodeBarangFilter;
    const cocokKategori =
      kategoriFilter === "Semua" || barang.kategori === kategoriFilter;
    return cocokKeyword && cocokNama && cocokKode && cocokKategori;
  });
  const kategoriTersedia = [
    ...new Set(dataBarang.map((barang) => barang.kategori)),
  ];
  const totalBarang = dataBarang.reduce(
    (total, barang) => total + barang.jumlahBarang,
    0,
  );
  const nilaiBarang = dataBarang.reduce(
    (total, barang) => total + barang.nilaiBarang * barang.jumlahBarang,
    0,
  );

  return (
    <div className="container">
      <Header />
      <Statistik
        totalBarang={totalBarang}
        nilaiBarang={`Rp ${nilaiBarang.toLocaleString("id-ID")}`}
      />
      <input
        id="keyword"
        name="keyword"
        type="text"
        value={keyword}
        placeholder="Cari nama atau kode barang..."
        onChange={(e) => setKeyword(e.target.value)}
      />
      <select
        id="filter-nama"
        name="namaBarangFilter"
        aria-label="Filter nama barang"
        value={namaBarangFilter}
        onChange={(e) => setNamaBarangFilter(e.target.value)}
      >
        <option value="Semua">Semua Barang</option>
        {dataBarang.map((barang) => (
          <option key={barang.kodeBarang} value={barang.namaBarang}>
            {barang.namaBarang}
          </option>
        ))}
      </select>
      <select
        id="filter-kode"
        name="kodeBarangFilter"
        aria-label="Filter kode barang"
        value={kodeBarangFilter}
        onChange={(e) => setKodeBarangFilter(e.target.value)}
      >
        <option value="Semua">Semua Kode Barang</option>
        {dataBarang.map((barang) => (
          <option key={barang.kodeBarang} value={barang.kodeBarang}>
            {barang.kodeBarang}
          </option>
        ))}
      </select>
      <select
        id="filter-kategori"
        name="kategoriFilter"
        aria-label="Filter kategori"
        value={kategoriFilter}
        onChange={(e) => setKategoriFilter(e.target.value)}
      >
        <option value="Semua">Semua Kategori</option>
        {kategoriTersedia.map((namaKategori) => (
          <option key={namaKategori} value={namaKategori}>
            {namaKategori}
          </option>
        ))}
      </select>
      <button
        onClick={() => {
          setKeyword("");
          setNamaBarangFilter("Semua");
          setKodeBarangFilter("Semua");
          setKategoriFilter("Semua");
        }}
      >
        Reset Filter
      </button>
      <div
        className="table-scroll"
        tabIndex={0}
        aria-label="Daftar barang yang dapat digulir secara horizontal"
      >
        <table>
          <thead>
            <tr>
              <th scope="col">Nomor</th>
              <th scope="col">Kode Barang</th>
              <th scope="col">Nama Barang</th>
              <th scope="col">Kategori</th>
              <th scope="col">Jumlah Barang</th>
              <th scope="col">Harga Satuan</th>
              <th scope="col">Total Nilai</th>
            </tr>
          </thead>
          <tbody>
            {barangFiltered.length === 0 ? (
              <tr>
                <td colSpan={7} className="empty">
                  Barang tidak ditemukan. Coba ubah pencarian atau filter.
                </td>
              </tr>
            ) : (
              barangFiltered.map((barang, index) => (
                <tr key={barang.kodeBarang}>
                  <td>{index + 1}</td>
                  <td>{barang.kodeBarang}</td>
                  <td>{barang.namaBarang}</td>
                  <td>{barang.kategori}</td>
                  <td>{barang.jumlahBarang}</td>
                  <td>Rp {barang.nilaiBarang.toLocaleString("id-ID")}</td>
                  <td>Rp {(barang.nilaiBarang * barang.jumlahBarang).toLocaleString("id-ID")}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <p>Data ditemukan: {barangFiltered.length} barang</p>
    </div>
  );
}

export default App;
