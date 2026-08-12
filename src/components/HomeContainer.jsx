import React from "react";
import ConversionSection from "./ConversionSection";
import HistorySection from "./HistorySection";
import {useState, useEffect} from "react";

function HomeContainer() {
    const [sendCurrency, setSendCurrency] = useState("USD");
    const [receiveCurrency, setReceiveCurrency] = useState("EUR");
    const [sendAmount, setSendAmount] = useState("");
    
    const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

    useEffect(() => {
      localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);

    const toggleFavorite = (pair) => {
      setFavorites((prev) => {
        const exists = prev.some(
         (fav) => fav.base === pair.base && fav.target === pair.target
      );
      return exists
        ? prev.filter((fav) => !(fav.base === pair.base && fav.target === pair.target))
        : [...prev, pair];
    });
  };

  // --- Conversion log ---
    const [log, setLog] = useState(() => {
        const saved = localStorage.getItem("conversionLog");
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem("conversionLog", JSON.stringify(log));
    }, [log]);

    const addLogEntry = ({ base, target, sendAmount, receiveAmount }) => {
        const entry = {
            id: crypto.randomUUID(),
            base,
            target,
            sendAmount,
            receiveAmount,
            timestamp: Date.now(),
        };
        setLog((prev) => [entry, ...prev]); // newest first
    };

    const deleteLogEntry = (id) => {
        setLog((prev) => prev.filter((entry) => entry.id !== id));
    };

    const clearLog = () => {
        setLog([]);
    };


    return(
        <div className="homeContainer">
            <ConversionSection
                sendCurrency={sendCurrency}
                onSendCurrencyChange={setSendCurrency}
                receiveCurrency={receiveCurrency}
                onReceiveCurrencyChange={setReceiveCurrency}
                sendAmount={sendAmount}
                onSendAmountChange={setSendAmount}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
                onLogConversion={addLogEntry}
            />
            <HistorySection
                sendCurrency={sendCurrency}
                receiveCurrency={receiveCurrency}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
                sendAmount={sendAmount}
                log={log}
                onDeleteLogEntry={deleteLogEntry}
                onClearLog={clearLog}
            />
        </div>
  );
        
}

export default HomeContainer;
