import MerchantList from "./components/MerchantList";
// import ProductCounter from "./components/ProductCounter";
import SimpleFormPreview from "./components/SimpleFormPreview";
import { MERCHANTS } from "./data/merchant";
import ProductsPage from "./pages/ProductsPage";

function App() {
  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Mini Katalog UMKM</h1>
        <p>Menampilkan produk pilihan lokal</p>
      </header>

      <ProductsPage />

      <MerchantList merchants={MERCHANTS} />

      <SimpleFormPreview />
    </main>
  );
}

export default App;
