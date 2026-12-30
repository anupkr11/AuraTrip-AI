import React from "react";
import { options } from "../money";
export function Currency({ currency, onCurrency, disabled }) {
  return (
    <label className="currency">
      Currency
      <select
        disabled={disabled}
        value={currency}
        onChange={(e) => onCurrency(e.target.value)}
      >
        {Object.entries(options).map(([code, symbol]) => (
          <option key={code} value={code}>
            {code === symbol ? code : symbol + " " + code}
          </option>
        ))}
      </select>
    </label>
  );
}
