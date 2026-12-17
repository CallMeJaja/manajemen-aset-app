function Statistik({ totalBarang, nilaiBarang }) {
  return (
    <div className="statistik">
      <div className="card">
        <h3>Total Barang</h3>
        <p>{totalBarang}</p>
      </div>
      <div className="card">
        <h3>Nilai Barang</h3>
        <p>{nilaiBarang}</p>
      </div>
    </div>
  );
}

export default Statistik;
