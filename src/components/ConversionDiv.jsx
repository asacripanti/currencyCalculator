import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import currencyToCountry from "../utils/currencyToCountry";
import CurrencyDropDown from "./CurrencyDropDown";

function ConversionDiv({ label, currency, onCurrencyChange, amount, onAmountChange, editable }) {
    const { data: currencies, isLoading, isError } = useQuery({
        queryKey: ["currencies"],
        queryFn: () =>
            fetch("https://api.frankfurter.dev/v1/currencies")
                .then((res) => res.json())
    });
     const handleAmountChange = (e) => {
        const cleaned = e.target.value.replace(/[^0-9.]/g, "");
        onAmountChange(cleaned);
    };
      const formattedAmount = amount === "" 
        ? "" 
        : amount.toString().endsWith(".")
            ? Number(amount).toLocaleString("en-US") + "."
            : Number(amount).toLocaleString("en-US", { maximumFractionDigits: 2 });
    
    return (
        <div className="conversionDivContainer shadow-sm">
            <div className="ConversionDivSectionLabelShell">
               <h3 className="ConversionDivSectionLabel">{label}</h3> 
            </div>
            <div className="conversionDivShell">
                <input
                    className="conversionAmtInput"
                    type="text"
                    inputMode="decimal"
                    placeholder="0"
                    value={formattedAmount}
                    onChange={editable ? handleAmountChange : undefined}
                    readOnly={!editable}
                />
                
                <CurrencyDropDown
                    currencies={currencies}
                    selectedCurrency={currency}
                    onSelect={onCurrencyChange}
                    isLoading={isLoading}
                    isError={isError}
                />
            </div>
        </div>
    )
}

export default ConversionDiv;