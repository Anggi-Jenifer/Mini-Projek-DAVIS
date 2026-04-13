import React, { useEffect, useState } from "react";
import Papa from "papaparse";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line, Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
);

const Dashboard = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Papa.parse("/products.csv", {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        console.log("Data CSV Diterima:", results.data);
        setData(results.data);
        setLoading(false);
      },
    });
  }, []);

  if (loading)
    return (
      <h1 style={{ textAlign: "center", marginTop: "50px" }}>
        Memuat Data Cokelat...
      </h1>
    );

  // --- PROSES DATA UNTUK VISUALISASI ---

  // 1. Hitung rata-rata Cocoa %
  const totalCocoa = data.reduce(
    (sum, item) => sum + Number(item.cocoa_percent || 0),
    0,
  );
  const avgCocoa = (totalCocoa / data.length).toFixed(1);

  // 2. Data untuk Bar Chart (Jumlah Produk per Brand)
  const brands = [...new Set(data.map((item) => item.brand))];
  const countPerBrand = brands.map(
    (b) => data.filter((item) => item.brand === b).length,
  );

  // 3. Data untuk Pie Chart (Distribusi Kategori)
  const categories = [...new Set(data.map((item) => item.category))];
  const countPerCategory = categories.map(
    (c) => data.filter((item) => item.category === c).length,
  );

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#fdf5e6",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ textAlign: "center", color: "#4b2c20" }}>
        Chocolate Inventory Dashboard
      </h1>

      {/* KPI SECTION */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
        <div style={cardStyle}>
          <h3>Total Produk</h3>
          <p style={{ fontSize: "24px" }}>{data.length}</p>
        </div>
        <div style={cardStyle}>
          <h3>Rata-rata Cocoa</h3>
          <p style={{ fontSize: "24px" }}>{avgCocoa}%</p>
        </div>
        <div style={cardStyle}>
          <h3>Jumlah Brand</h3>
          <p style={{ fontSize: "24px" }}>{brands.length}</p>
        </div>
      </div>

      {/* CHARTS SECTION */}
      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "25px" }}
      >
        {/* Line Chart: Tren Cocoa Percent 15 Produk Pertama */}
        <div style={chartBox}>
          <h4>Line Chart: Persentase Cocoa (15 Produk Pertama)</h4>
          <Line
            data={{
              labels: data.slice(0, 15).map((i) => i.product_id),
              datasets: [
                {
                  label: "Cocoa %",
                  data: data.slice(0, 15).map((i) => i.cocoa_percent),
                  borderColor: "#7b3f00",
                  tension: 0.3,
                },
              ],
            }}
          />
        </div>

        {/* Bar Chart: Jumlah Produk per Brand */}
        <div style={chartBox}>
          <h4>Bar Chart: Populasi Produk per Brand</h4>
          <Bar
            data={{
              labels: brands,
              datasets: [
                {
                  label: "Jumlah Produk",
                  data: countPerBrand,
                  backgroundColor: "#d2691e",
                },
              ],
            }}
          />
        </div>

        {/* Pie Chart: Distribusi Kategori */}
        <div style={chartBox}>
          <h4>Pie Chart: Distribusi Kategori Cokelat</h4>
          <div style={{ width: "280px", margin: "auto" }}>
            <Pie
              data={{
                labels: categories,
                datasets: [
                  {
                    data: countPerCategory,
                    backgroundColor: [
                      "#826359",
                      "#c0816a",
                      "#f5f1f0",
                      "#3e2723",
                      "#e0d3cf",
                    ],
                  },
                ],
              }}
            />
          </div>
        </div>

        {/* Table Section */}
        <div style={chartBox}>
          <h4>Table: Daftar Produk (Weight {">"} 150g)</h4>
          <div style={{ maxHeight: "250px", overflowY: "auto" }}>
            <table
              border="1"
              style={{
                width: "100%",
                borderCollapse: "collapse",
                textAlign: "left",
              }}
            >
              <thead style={{ backgroundColor: "#4b2c20", color: "white" }}>
                <tr>
                  <th>ID</th>
                  <th>Nama</th>
                  <th>Brand</th>
                  <th>Gram</th>
                </tr>
              </thead>
              <tbody>
                {data
                  .filter((i) => Number(i.weight_g) > 150)
                  .map((item, i) => (
                    <tr key={i}>
                      <td>{item.product_id}</td>
                      <td>{item.product_name}</td>
                      <td>{item.brand}</td>
                      <td>{item.weight_g}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ANALISIS SESUAI TUGAS */}
      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          background: "#fff",
          borderRadius: "10px",
        }}
      >
        <h3>Analisis & Insight</h3>
        <p>
          <strong>1. Insight Utama:</strong>
          <p>
            <strong>- Dominasi Pasar:</strong> Ferrero dan Mars menguasai jumlah
            stok terbesar, menunjukkan ketergantungan inventaris pada dua brand
            ini.
          </p>
          <p>
            <strong>- Segmentasi Premium:</strong> Rata-rata Cocoa sebesar 69.2%
            menunjukkan stok berfokus pada segmen Dark Chocolate (produk
            premium/dewasa).
          </p>
          <p>
            <strong>- Produk Unggulan:</strong>- Produk Unggulan: Kategori
            Praline adalah kategori paling populer, mencerminkan minat konsumen
            yang tinggi pada cokelat isian.
          </p>
        </p>
        <p>
          <strong>2. Tren:</strong>
          <p>
            <strong>- Variasi Produk Ekstrem:</strong> Line Chart menunjukkan
            fluktuasi tajam kandungan cocoa (50% ke 90%) antar produk,
            membuktikan strategi brand yang menyediakan pilihan kontras untuk
            konsumen.
          </p>
          <p>
            <strong>- Tren Ukuran:</strong> Brand Mars dan Lindt mendominasi
            stok berukuran besar (150g), sementara brand lain lebih fokus pada
            ukuran personal/kecil.
          </p>
        </p>
        <p>
          <strong>3. Rekomendasi:</strong>
          <p>
            <strong>- Ekspansi Kategori:</strong> Tambah varian pada kategori
            White dan Milk Chocolate karena porsinya saat ini terlalu kecil
            (berdasarkan Pie Chart).
          </p>
          <p>
            <strong>- Rebalancing Stok:</strong> Kurangi dominasi Praline dan
            mulai tingkatkan stok brand premium yang masih sedikit (seperti
            Godiva atau Lindt) untuk menaikkan nilai jual inventaris.
          </p>
          <p>
            <strong>- Pelabelan Rak:</strong> Kelompokkan produk berdasarkan
            rentang cocoa (50%, 70%, 90%) untuk memudahkan navigasi konsumen
            daripada berdasarkan ID produk.
          </p>
        </p>
      </div>
    </div>
  );
};

const cardStyle = {
  flex: 1,
  padding: "15px",
  background: "#fff",
  borderRadius: "10px",
  textAlign: "center",
  boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
  color: "#4b2c20",
};
const chartBox = {
  padding: "20px",
  background: "#fff",
  borderRadius: "10px",
  boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
};

export default Dashboard;
