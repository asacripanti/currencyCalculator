import React from "react";

function ExchangeChip({ pair, rate, change, trend }) {
    return(
        <div className={`exchangeChip ${trend}`}>
            <span className="exchangePair">{pair}</span>
            <span className="exchangeRate">{rate}</span>
            <span className={`exchangeChange ${trend}`}>{change}</span>
        </div>
    )
}

export default ExchangeChip;
