"use client";

import { useMaterialCalculator } from "@/hooks/useMaterialCalculator";
import { useThemePreferences } from "@/hooks/useThemePreferences";

export default function Home() {
  const { input, result, savedItems, listTotal, actions } = useMaterialCalculator();
  const {
    preset,
    base,
    accent,
    theme,
    presetOptions,
    baseOptions,
    accentOptions,
    actions: themeActions,
  } = useThemePreferences();

  return (
    <main
      className={`mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-6 p-6 transition-colors ${theme.bg} ${theme.text}`}
    >
      {/* Header with theme selector */}
      <div className={`${theme.headerBg} rounded-2xl border p-6 shadow-sm backdrop-blur-sm`}>
        <h1 className="mb-4 text-3xl font-bold">Material Cost Estimator</h1>

        {/* Theme Preset Selector */}
        <div className="mb-3">
          <label className={`mb-2 block text-xs font-bold uppercase tracking-wider ${theme.subText}`}>
            Theme Preset
          </label>
          <div className="flex flex-wrap gap-2">
            {Object.entries(presetOptions).map(([key, themeData]) => (
              <button
                key={key}
                onClick={() => themeActions.setPreset(key as typeof preset)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-all ${preset === key
                    ? `${theme.button} text-white shadow-sm`
                    : `${theme.subText} hover:bg-black/5 dark:hover:bg-white/5`
                  }`}
              >
                {themeData.name}
              </button>
            ))}
            <button
              onClick={() => themeActions.setPreset("custom")}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-all ${preset === "custom"
                  ? `${theme.button} text-white shadow-sm`
                  : `${theme.subText} hover:bg-black/5 dark:hover:bg-white/5`
                }`}
            >
              🎨 Custom
            </button>
          </div>
        </div>

        {/* Custom Theme Controls */}
        {preset === "custom" && (
          <div className={`${theme.highlight} rounded-xl border p-4`}>
            {/* Base Style Selector */}
            <div className="mb-3">
              <label className={`mb-2 block text-xs font-bold uppercase tracking-wider ${theme.subText}`}>
                Base Style
              </label>
              <div className="flex flex-wrap gap-2">
                {Object.entries(baseOptions).map(([key, baseData]) => (
                  <button
                    key={key}
                    onClick={() => themeActions.setBase(key as typeof base)}
                    className={`rounded-lg border px-3 py-1.5 text-sm transition-all ${base === key
                        ? `${theme.text} border-current bg-black/5 font-bold dark:bg-white/10`
                        : `${theme.subText} border-transparent hover:bg-black/5 dark:hover:bg-white/5`
                      }`}
                  >
                    {baseData.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Accent Color Selector */}
            <div>
              <label className={`mb-2 block text-xs font-bold uppercase tracking-wider ${theme.subText}`}>
                Accent Color
              </label>
              <div className="flex flex-wrap gap-2">
                {Object.entries(accentOptions).map(([key, accentData]) => (
                  <button
                    key={key}
                    onClick={() => themeActions.setAccent(key as typeof accent)}
                    title={accentData.name}
                    className={`h-8 w-8 rounded-full border-2 transition-all ${accent === key
                        ? "scale-110 border-slate-400 shadow-sm"
                        : "border-transparent hover:scale-110"
                      } ${accentData.button.split(" ")[0]}`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Calculator Inputs */}
      <div className={`${theme.headerBg} rounded-2xl border p-6 shadow-sm`}>
        <h2 className={`mb-4 text-lg font-bold ${theme.text}`}>Dimensions & Rate</h2>
        <div className="grid grid-cols-2 gap-3">
          <input
            className={`rounded-xl border p-3 font-medium focus:outline-none focus:ring-2 ${theme.input}`}
            type="number"
            value={input.height}
            onChange={(e) => actions.setHeight(Number(e.target.value))}
            placeholder="Height"
          />
          <input
            className={`rounded-xl border p-3 font-medium focus:outline-none focus:ring-2 ${theme.input}`}
            type="number"
            value={input.width}
            onChange={(e) => actions.setWidth(Number(e.target.value))}
            placeholder="Width"
          />
          <input
            className={`rounded-xl border p-3 font-medium focus:outline-none focus:ring-2 ${theme.input}`}
            type="number"
            value={input.quantity}
            onChange={(e) => actions.setQuantity(Number(e.target.value))}
            placeholder="Quantity"
          />
          <input
            className={`rounded-xl border p-3 font-medium focus:outline-none focus:ring-2 ${theme.input}`}
            type="number"
            value={input.pricePerSqFt}
            onChange={(e) => actions.setPricePerSqFt(Number(e.target.value))}
            placeholder="Price / sqft"
          />
          <input
            className={`rounded-xl border p-3 font-medium focus:outline-none focus:ring-2 ${theme.input}`}
            type="number"
            value={input.gstRate}
            onChange={(e) => actions.setGstRate(Number(e.target.value))}
            placeholder="GST %"
          />
        </div>
      </div>

      {/* Results Display */}
      <div className={`bg-gradient-to-br ${theme.gradient} relative overflow-hidden rounded-2xl p-6 text-white shadow-xl`}>
        <div className="relative z-10">
          <h3 className={`mb-2 text-xs font-bold uppercase tracking-widest ${theme.resultSubText}`}>
            Cost Breakdown
          </h3>
          <div className="mb-4">
            <span className={`text-5xl font-bold tracking-tight ${theme.resultText}`}>
              ${result.total.toFixed(2)}
            </span>
            <p className={`mt-1 text-sm ${theme.resultSubText}`}>Grand Total (Inc. GST)</p>
          </div>
          <div className={`space-y-2 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm`}>
            <div className="flex items-center justify-between text-sm">
              <span className={theme.resultSubText}>Area (sqft)</span>
              <span className={`font-semibold ${theme.resultText}`}>{result.areaSqFt.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className={theme.resultSubText}>Subtotal</span>
              <span className={`font-medium ${theme.resultText}`}>${result.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className={theme.resultSubText}>GST ({input.gstRate}%)</span>
              <span className={`font-medium ${theme.resultText}`}>${result.gstAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2">
        <button
          className={`${theme.button} rounded-xl px-4 py-2 font-medium text-white shadow-sm transition-all`}
          onClick={actions.saveCurrentItem}
        >
          Add Item
        </button>
        <button
          className={`${theme.subText} rounded-xl border px-4 py-2 font-medium transition-all hover:bg-black/5 dark:hover:bg-white/5`}
          onClick={actions.resetInputs}
        >
          Reset Inputs
        </button>
        <button
          className={`${theme.subText} rounded-xl border px-4 py-2 font-medium transition-all hover:text-red-600 hover:bg-red-50`}
          onClick={actions.clearHistory}
        >
          Clear History
        </button>
      </div>

      {/* Saved Items Summary */}
      {savedItems.length > 0 && (
        <div className={`${theme.headerBg} rounded-2xl border p-4 shadow-sm`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${theme.subText}`}>Saved Items: {savedItems.length}</p>
              <p className={`text-lg font-bold ${theme.text}`}>List Total: ${listTotal.toFixed(2)}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
