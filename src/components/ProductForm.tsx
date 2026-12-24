import { useState, type ChangeEvent, type FormEvent } from "react";
import type { CreateProductInput, ProductStatus } from "../types/product";

interface FormValues {
  name: string;
  description: string;
  sku: string;
  price: string;
  stock: string;
  status: ProductStatus;
  merchant_name: string;
}

const emptyValues: FormValues = {
  name: "",
  description: "",
  sku: "",
  price: "",
  stock: "",
  status: "active",
  merchant_name: "",
};

function toInput(values: FormValues) {
  return {
    name: values.name.trim(),
    description: values.description.trim(),
    sku: values.sku.trim(),
    // TODO 1: Konversikan price dan stock dari string ke number
    price: Number(values.price),
    stock: Number(values.stock),
    status: values.status,
    category_id: 1, // Kategori sementara diisi 1 (Kuliner), akan dinamis di Bulan 3
    merchant_name: values.merchant_name.trim(),
  };
}

interface ProductFormProps {
  onSubmit: (input: CreateProductInput) => Promise<void>;
}

export default function ProductForm({ onSubmit }: ProductFormProps) {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function handleChange(
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      await onSubmit(toInput(values));
      setValues(emptyValues);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Terjadi kendala saat menyimpan",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2>Tambah Produk Baru</h2>

      <label className="form-field">
        Nama Produk
        <input
          type="text"
          name="name"
          value={values.name}
          onChange={handleChange}
          placeholder="Contoh: Kopi Arabika Gayo"
          required
        />
      </label>

      <label className="form-field">
        Deskripsi
        <textarea
          name="description"
          value={values.description}
          onChange={handleChange}
          placeholder="Tuliskan deskripsi singkat produk..."
        />
      </label>

      <label className="form-field">
        SKU
        <input
          name="sku"
          value={values.sku}
          onChange={handleChange}
          placeholder="Contoh: KOP-001"
          required
        />
      </label>

      <div className="form-row">
        <label className="form-field">
          Harga (Rp)
          <input
            name="price"
            type="number"
            min="0"
            value={values.price}
            onChange={handleChange}
            placeholder="50000"
            required
          />
        </label>

        <label className="form-field">
          Stok
          <input
            name="stock"
            type="number"
            min="0"
            value={values.stock}
            onChange={handleChange}
            placeholder="10"
            required
          />
        </label>
      </div>

      <div className="form-row">
        <label className="form-field">
          Status Publikasi
          <select name="status" value={values.status} onChange={handleChange}>
            <option value="active">Aktif (Tersedia)</option>
            <option value="draft">Draft (Disimpan Sementara)</option>
          </select>
        </label>

        <label className="form-field">
          Nama UMKM
          <input
            name="merchant_name"
            value={values.merchant_name}
            onChange={handleChange}
            placeholder="Contoh: Kedai Kopi Nusantara"
            required
          />
        </label>
      </div>

      {errorMessage !== null && (
        <p role="alert" className="form-error">
          {errorMessage}
        </p>
      )}

      <button type="submit" disabled={isSubmitting} className="btn-primary">
        {isSubmitting ? "Menyimpan ke Server..." : "Simpan Produk"}
      </button>
    </form>
  );
}
