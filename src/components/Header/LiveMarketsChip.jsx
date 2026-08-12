import React from "react";
import circle from "../../../assets/images/icon-circle.svg";

function LiveMarketsChip () {
    return(
        <div className="liveMarketsChip">
            <img src={circle} alt="Live Markets" />
            <span className="liveMarketsText">LIVE MARKETS</span>
        </div>
    )
}

export default LiveMarketsChip;
