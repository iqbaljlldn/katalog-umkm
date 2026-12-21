import { useEffect, useState } from "react";
import type { CreateMerchantInput, Merchant } from "../types/merchant";
import { createMerchant, deleteMerchant, getMerchants } from "../api/merchants";
import MerchantList from "../components/MerchantList";
import MerchantForm from "../components/MerchantForm";

export default function MerchantsPage() {
  const [merchants, setMerchants] = useState<Merchant[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<"semua" | "buka" | "tutup">(
    "semua",
  );

  useEffect(() => {
    let ignore = false;

    async function load() {
      setIsLoading(true);
      try {
        const data = await getMerchants();
        if (!ignore) setMerchants(data);
      } catch (error) {
        if (!ignore)
          setErrorMessage(
            error instanceof Error ? error.message : "Terjadi kesalahan",
          );
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, []);

  function filterMerchants() {
    switch (statusFilter) {
      case "buka":
        return merchants.filter((m) => m.is_open);
      case "tutup":
        return merchants.filter((m) => !m.is_open);
      default:
        return merchants;
    }
  }

  async function handleCreateMerchant(data: CreateMerchantInput) {
    const newMerchant = await createMerchant(data);

    setMerchants((c) => [...c, newMerchant]);
  }

  async function handleDeleteMerchant(id: number) {
    try {
      await deleteMerchant(id);

      setMerchants((c) => c.filter((i) => i.id !== id));
    } catch (error) {}
  }

  if (isLoading) return <p className="loading-state">Sedang memuat data...</p>;
  if (errorMessage !== null) {
    return (
      <p role="alert" className="error-state">
        Gagal memuat produk: {errorMessage}
      </p>
    );
  }

  return (
    <main>
      <h1>Daftar Merchant</h1>
      <MerchantForm onSubmit={handleCreateMerchant} />
      <div>
        <button type="button" onClick={() => setStatusFilter("semua")}>
          Semua
        </button>
        <button onClick={() => setStatusFilter("buka")}>Buka</button>
        <button onClick={() => setStatusFilter("tutup")}>Tutup</button>
      </div>
      <MerchantList
        merchants={filterMerchants()}
        onDelete={handleDeleteMerchant}
      />
    </main>
  );
}
