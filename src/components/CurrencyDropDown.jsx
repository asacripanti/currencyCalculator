import { useState } from "react";
import React from "react";
import  currencyToCountry  from "../utils/currencyToCountry";

function CurrencyDropDown({currencies, selectedCurrency, onSelect ,isLoading, isError}) {
    const [isOpen, setIsOpen] = useState(false);
    const selectedCountry = currencyToCountry[selectedCurrency];

    const handleSelect = (code) => {
        onSelect(code);
        setIsOpen(false);
    };
    return(
        <div className="currencyDropdownShell">
            <button className="currencyDropdownButton" 
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                disabled={isLoading}
                >
                   {selectedCountry && (
                    <img
                        src={selectedCountry.flag}
                        alt=""
                        width="20"
                        height="15"
                        style={{ borderRadius: '2px', objectFit: 'cover', }}
                    />
                )}
                {isLoading
                    ? "Loading..."
                    : isError
                    ? "Error"
                    : selectedCurrency || "Select currency"}    

                    <svg className="dropdownChevron" width="10" height="6" viewBox="0 0 10 6" fill="none">
                        <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
            </button>
            {isOpen && currencies && (
                <ul className="currencyDropdownList">
                    {Object.entries(currencies).map(([code, name]) => {
                        const country = currencyToCountry[code];
                        return (
                            <li
                                key={code}
                                className="currencyDropdownItem"
                                onClick={() => handleSelect(code)}
                            >
                                {country && (
                                    <img
                                        src={country.flag}
                                        alt=""
                                        width="20"
                                        height="15"
                                        style={{ borderRadius: '2px', objectFit: 'cover', marginRight: '6px' }}
                                    />
                                )}
                                {code} — {name}
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    )
}

export default CurrencyDropDown;