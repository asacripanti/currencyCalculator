import React from "react";
import deleteIcon from "../../assets/images/icon-delete.svg";

function formatRelativeTime(timestamp) {
    const diffMs = Date.now() - timestamp;
    const diffMin = Math.floor(diffMs / 60000);

    if (diffMin < 1) return "now";
    if (diffMin < 60) return `${diffMin}M`;

    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}H`;

    const date = new Date(timestamp);
    return `${date.getDate()} ${date.toLocaleString("default", { month: "short" })}`;
}

function formatAmount(value) {
    const num = parseFloat(value);
    return num.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
}

function ConversionLogRow({ entry, onDelete }){
    return(
        <div className="conversionLogRow">
            <div>
                <span className="conversionTime">{formatRelativeTime(entry.timestamp)}</span>
                <span className="conversionPair">{entry.base} → {entry.target}</span>
            </div>
            <div className="conversionAmountShell">
                <span className="conversionSendAmount">{formatAmount(entry.sendAmount)}</span>
                <span className="conversionReceiveAmount">{formatAmount(entry.receiveAmount)}</span>
                <button className = "conversionDeleteButton" type="button" onClick={() => onDelete(entry.id)} aria-label="Delete entry">
                    <img src={deleteIcon} alt="" />
                </button>
            </div>
        </div>
    )
};

export default ConversionLogRow;