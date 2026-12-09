import MerchantList from "./components/MerchantList";
import ProductCounter from "./components/ProductCounter";
import ProductList from "./components/ProductList";
import { MERCHANTS } from "./data/merchant";
import { products } from "./data/products";

function App() {
  return (
    <main
      style={{ maxWidth: "1000px", margin: "0 auto", padding: "24px 16px" }}
    >
      <header>
        <h1>Mini Katalog UMKM</h1>
        <p>Menampilkan {products.length} produk pilihan lokal</p>
      </header>

      <ProductList products={products} />

      <MerchantList merchants={MERCHANTS} />

      <ProductCounter />
    </main>
  );
}

export default App;
