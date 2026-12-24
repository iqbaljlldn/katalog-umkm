import { Link, NavLink, Route, Routes } from "react-router-dom";
import MerchantsPage from "./pages/MerchantsPage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";

function AboutPage() {
  return (
    <div>
      <h2>Tentang Mini Katalog UMKM</h2>
      <p>Aplikasi kurasi produk lokal karya pengusaha UMKM Nusantara.</p>
      <Link to="/">← Kembali ke Beranda</Link>
    </div>
  );
}

function App() {
  return (
    <main
      className="app-container"
      style={{ maxWidth: "1000px", margin: "0 auto", padding: "24px 16px" }}
    >
      <header className="app-header" style={{ marginBottom: "24px" }}>
        <h1>Katalog UMKM Nusantara</h1>
        <nav style={{ display: "flex", gap: "16px" }}>
          <NavLink to={"/"}>Daftar Produk</NavLink>
          <NavLink to={"/merchants"}>Daftar Mitra UMKM</NavLink>
          <NavLink to={"/about"}>Tentang Kami</NavLink>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="/merchants" element={<MerchantsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route
          path="*"
          element={
            <p>
              Halaman tidak ditemukan. <Link to="/">Kembali ke Katalog</Link>
            </p>
          }
        />
      </Routes>
    </main>
  );
}

export default App;
