import React from "react";
import ConversionDiv from "./ConversionDiv";
import ConversionButton from "./ConversionButton";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

function ConversionSection({
  sendCurrency,
  onSendCurrencyChange,
  receiveCurrency,
  onReceiveCurrencyChange,
  sendAmount,
  onSendAmountChange,
  favorites,
  onToggleFavorite,
  onLogConversion
}) {
    // const [sendCurrency, setSendCurrency] = useState("USD");
    // const [receiveCurrency, setReceiveCurrency] = useState("EUR");
    // const [sendAmount, setSendAmount] = useState("");

        // Fetch the conversion rate whenever send or receive currency changes
    const { data: rateData, isLoading: isRateLoading } = useQuery({
        queryKey: ["rate", sendCurrency, receiveCurrency],
        queryFn: () =>
            fetch(`https://api.frankfurter.dev/v1/latest?base=${sendCurrency}&symbols=${receiveCurrency}`)
                .then((res) => res.json()),
        enabled: !!sendCurrency && !!receiveCurrency && sendCurrency !== receiveCurrency,
    });

    const rate = sendCurrency === receiveCurrency ? 1 : rateData?.rates?.[receiveCurrency];

    const receiveAmount = 
      sendAmount && rate 
          ? (parseFloat(sendAmount) * rate).toFixed(2) 
          : "";

    const isFavorited = favorites.some(
      (fav) => fav.base === sendCurrency && fav.target === receiveCurrency
    );     

    const handleSwap = () => {
    onSendCurrencyChange(receiveCurrency);
    onReceiveCurrencyChange(sendCurrency);
    onSendAmountChange(receiveAmount); // carry the converted value over as the new "send" amount
    };

    const handleLogConversion = () => {
      if(!sendAmount || !receiveAmount) return; // Don't log if amounts are empty
      onLogConversion({
        base: sendCurrency,
        target: receiveCurrency,
        sendAmount,
        receiveAmount
      });
    }

  return (
    <section className="conversionSection">
        <div className="sectionLabel">
          <h2 className="conversionHeader">CHECK THE RATE</h2>
        </div>
        <div className="conversionShell">
          <div className="conversionDivsShell">
            <ConversionDiv 
              label="SEND " 
              currency={sendCurrency}
              onCurrencyChange={onSendCurrencyChange}
              amount={sendAmount}
              onAmountChange={onSendAmountChange}
              editable={true}     
            />
          <ConversionButton onClick={handleSwap} />
          <ConversionDiv
            label="RECEIVE"
            currency={receiveCurrency}
            onCurrencyChange={onReceiveCurrencyChange}
            amount={receiveAmount}
            editable={false}
          />
          </div>
          <div className="conversionRateShell">
            <span className="conversionRateLabel">1 {sendCurrency} = {rate?.toFixed(4)} {receiveCurrency}</span>
            <div className="conversionRateButtonsShell">
              <button
                className="favoritedButton"
                onClick={() => onToggleFavorite({ base: sendCurrency, target: receiveCurrency })}
                aria-pressed={isFavorited}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style={{ marginRight: "6px" }}>
                  <path
                    d="M8 1.5l2.1 4.25 4.7.68-3.4 3.32.8 4.7L8 12.7 3.8 14.45l.8-4.7-3.4-3.32 4.7-.68L8 1.5z"
                    fill={isFavorited ? "#000" : "none"}
                    stroke="#000"
                  />
                </svg>
                {isFavorited ? "FAVORITED" : "FAVORITE"}
              </button>
              <button className="logConversionButton" onClick={handleLogConversion}>
                LOG CONVERSION
              </button>
            </div>
          </div>    
        </div>
    
    </section>
  );
}

export default ConversionSection;
