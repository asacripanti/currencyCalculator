import React from "react";
import conversionImg from "../../assets/images/icon-exchange-vertical.svg";

// function ConversionButton() {
//     return (
//         <div>
//             <button className="conversionButton">
//                 <img src={conversionImg} alt="Conversion Icon" className="conversionIcon" style={{ transform: "rotate(90deg)" }} />
//             </button>
//         </div>
//     )
// }

function ConversionButton({ onClick }) {
    return (
        <div>
            <button
                type="button"
                className="conversionButton"
                onClick={onClick}
                aria-label="Swap currencies"
            >
                <img
                    src={conversionImg}
                    alt=""
                    className="conversionIcon"
                    style={{ transform: "rotate(90deg)" }}
                />
            </button>
        </div>
    )
}

export default ConversionButton;