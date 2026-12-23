import { useState, type ChangeEvent, type FormEvent } from "react";
import type { CreateMerchantInput, MerchantTier } from "../types/merchant";

interface FormValues {
  name: string;
  city: string;
  tier: MerchantTier;
  rating: string;
  is_open: boolean;
  min_order: string;
  promo_text: string;
}

const emptyValues: FormValues = {
  name: "",
  city: "",
  tier: "reguler",
  rating: "4.5",
  is_open: true,
  min_order: "0",
  promo_text: "",
};

function toInput(values: FormValues): CreateMerchantInput {
  const promoText = values.promo_text.trim();

  return {
    name: values.name.trim(),
    city: values.city.trim(),
    tier: values.tier,
    rating: Number(values.rating),
    is_open: values.is_open,
    min_order: Number(values.min_order),
    ...(promoText !== "" ? { promo_text: promoText } : {}),
  };
}

interface MerchantFormProps {
  onSubmit: (input: CreateMerchantInput) => Promise<void>;
}

export default function MerchantForm({ onSubmit }: MerchantFormProps) {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target;

    if (event.target instanceof HTMLInputElement && event.target.type === "checkbox") {
      const { checked } = event.target;
      setValues((current) => ({ ...current, [name]: checked }));
      return;
    }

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
          : "Terjadi kendala saat menyimpan merchant",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2>Tambah Merchant Baru</h2>

      <div className="form-row">
        <label className="form-field">
          Nama Merchant
          <input
            type="text"
            name="name"
            value={values.name}
            onChange={handleChange}
            placeholder="Contoh: Warung Pak Budi"
            required
          />
        </label>

        <label className="form-field">
          Kota
          <input
            type="text"
            name="city"
            value={values.city}
            onChange={handleChange}
            placeholder="Contoh: Bandung"
            required
          />
        </label>
      </div>

      <div className="form-row">
        <label className="form-field">
          Tier Merchant
          <select name="tier" value={values.tier} onChange={handleChange}>
            <option value="reguler">Reguler</option>
            <option value="unggulan">Unggulan</option>
            <option value="verified">Verified</option>
          </select>
        </label>

        <label className="form-field">
          Rating (0 - 5)
          <input
            type="number"
            name="rating"
            min="0"
            max="5"
            step="0.1"
            value={values.rating}
            onChange={handleChange}
            required
          />
        </label>

        <label className="form-field">
          Minimal Order (Rp)
          <input
            type="number"
            name="min_order"
            min="0"
            value={values.min_order}
            onChange={handleChange}
            placeholder="0"
            required
          />
        </label>
      </div>

      <label className="form-field">
        Teks Promo (Opsional)
        <input
          type="text"
          name="promo_text"
          value={values.promo_text}
          onChange={handleChange}
          placeholder="Contoh: Gratis Ongkir min. Rp50.000"
        />
      </label>

      <label className="form-checkbox">
        <input
          type="checkbox"
          name="is_open"
          checked={values.is_open}
          onChange={handleChange}
        />
        <span>Merchant sedang buka</span>
      </label>

      {errorMessage !== null && (
        <p role="alert" className="form-error">
          {errorMessage}
        </p>
      )}

      <button type="submit" disabled={isSubmitting} className="btn-primary">
        {isSubmitting ? "Menyimpan ke Server..." : "Simpan Merchant"}
      </button>
    </form>
  );
}
