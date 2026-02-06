"use client";

import { useMaterialCalculator } from "@/hooks/useMaterialCalculator";

export default function Home() {
  const { input, result, savedItems, listTotal, actions } = useMaterialCalculator();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-4 p-6">
      <h1 className="text-2xl font-semibold">Material Calculator (Hook Check)</h1>

      <div className="grid grid-cols-2 gap-3">
        <input
          className="rounded border p-2"
          type="number"
          value={input.height}
          onChange={(e) => actions.setHeight(Number(e.target.value))}
          placeholder="Height"
        />
        <input
          className="rounded border p-2"
          type="number"
          value={input.width}
          onChange={(e) => actions.setWidth(Number(e.target.value))}
          placeholder="Width"
        />
        <input
          className="rounded border p-2"
          type="number"
          value={input.quantity}
          onChange={(e) => actions.setQuantity(Number(e.target.value))}
          placeholder="Quantity"
        />
        <input
          className="rounded border p-2"
          type="number"
          value={input.pricePerSqFt}
          onChange={(e) => actions.setPricePerSqFt(Number(e.target.value))}
          placeholder="Price / sqft"
        />
        <input
          className="rounded border p-2"
          type="number"
          value={input.gstRate}
          onChange={(e) => actions.setGstRate(Number(e.target.value))}
          placeholder="GST %"
        />
      </div>

      <div className="rounded border p-3">
        <p>Area (sqft): {result.areaSqFt.toFixed(2)}</p>
        <p>Subtotal: {result.subtotal.toFixed(2)}</p>
        <p>GST: {result.gstAmount.toFixed(2)}</p>
        <p className="font-bold">Total: {result.total.toFixed(2)}</p>
      </div>

      <div className="flex gap-2">
        <button className="rounded border px-3 py-1" onClick={actions.saveCurrentItem}>
          Add Item
        </button>
        <button className="rounded border px-3 py-1" onClick={actions.resetInputs}>
          Reset Inputs
        </button>
        <button className="rounded border px-3 py-1" onClick={actions.clearHistory}>
          Clear History
        </button>
      </div>

      <p>Saved items: {savedItems.length}</p>
      <p>Saved total: {listTotal.toFixed(2)}</p>
    </main>
  );
}
