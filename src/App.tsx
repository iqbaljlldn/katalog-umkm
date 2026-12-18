import SimpleFormPreview from "./components/SimpleFormPreview";
import MerchantsPage from "./pages/MerchantsPage";
import ProductsPage from "./pages/ProductsPage";

function App() {
  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Mini Katalog UMKM</h1>
        <p>Menampilkan produk pilihan lokal</p>
      </header>

      <ProductsPage />

      <MerchantsPage />

      <SimpleFormPreview />
    </main>
  );
}

export default App;
