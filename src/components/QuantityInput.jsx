import { useState } from 'react'

export function QuantityInput({ id, itemName, value, onChange, min = 1 }) {
  const [draft, setDraft] = useState(null)

  function handleChange(event) {
    const raw = event.target.value
    if (raw === '') {
      setDraft('')
      return
    }
    const parsed = Number(raw)
    if (!Number.isInteger(parsed) || parsed < min) return
    setDraft(null)
    onChange(parsed)
  }

  return (
    <div className="quantity">
      <label className="quantity__label" htmlFor={id}>
        Quantity<span className="visually-hidden"> for {itemName}</span>
      </label>
      <div className="quantity__controls">
        <button
          type="button"
          className="quantity__step"
          onClick={() => onChange(value - 1)}
          disabled={value <= min}
          aria-label={`Decrease quantity for ${itemName}`}
        >
          &minus;
        </button>
        <input
          id={id}
          className="quantity__input"
          type="number"
          inputMode="numeric"
          autoComplete="off"
          min={min}
          step="1"
          value={draft ?? String(value)}
          onChange={handleChange}
          onBlur={() => setDraft(null)}
        />
        <button
          type="button"
          className="quantity__step"
          onClick={() => onChange(value + 1)}
          aria-label={`Increase quantity for ${itemName}`}
        >
          +
        </button>
      </div>
    </div>
  )
}
