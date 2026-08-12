import aud from "../../assets/images/flags/au.webp";
import brl from "../../assets/images/flags/br.webp";
import cad from "../../assets/images/flags/ca.webp";
import chf from "../../assets/images/flags/ch.webp";
import cny from "../../assets/images/flags/cn.webp";
import czk from "../../assets/images/flags/cz.webp";
import dkk from "../../assets/images/flags/dk.webp";
import eur from "../../assets/images/flags/eu.webp";
import gbp from "../../assets/images/flags/gb.webp";
import hkd from "../../assets/images/flags/hk.webp";
import huf from "../../assets/images/flags/hu.webp";
import idr from "../../assets/images/flags/id.webp";
import inr from "../../assets/images/flags/in.webp";
import isk from "../../assets/images/flags/is.webp";
import jpy from "../../assets/images/flags/jp.webp";
import krw from "../../assets/images/flags/kr.webp";
import mxn from "../../assets/images/flags/mx.webp";
import myr from "../../assets/images/flags/my.webp";
import nok from "../../assets/images/flags/no.webp";
import nzd from "../../assets/images/flags/nz.webp";
import php from "../../assets/images/flags/ph.webp";
import pln from "../../assets/images/flags/pl.webp";
import ron from "../../assets/images/flags/ro.webp";
import sek from "../../assets/images/flags/se.webp";
import sgd from "../../assets/images/flags/sg.webp";
import thb from "../../assets/images/flags/th.webp";
import try_ from "../../assets/images/flags/tr.webp";
import usd from "../../assets/images/flags/us.webp";
import zar from "../../assets/images/flags/za.webp";
import israelFlag from "../../assets/images/flags/israelFlag.png"; 
const currencyToCountry = {
AUD: { countryCode: "au", flag: aud, name: "Australian Dollar" },
    BRL: { countryCode: "br", flag: brl, name: "Brazilian Real" },
    CAD: { countryCode: "ca", flag: cad, name: "Canadian Dollar" },
    CHF: { countryCode: "ch", flag: chf, name: "Swiss Franc" },
    CNY: { countryCode: "cn", flag: cny, name: "Chinese Yuan" },
    CZK: { countryCode: "cz", flag: czk, name: "Czech Koruna" },
    DKK: { countryCode: "dk", flag: dkk, name: "Danish Krone" },
    EUR: { countryCode: "eu", flag: eur, name: "Euro" },
    GBP: { countryCode: "gb", flag: gbp, name: "British Pound" },
    HKD: { countryCode: "hk", flag: hkd, name: "Hong Kong Dollar" },
    HUF: { countryCode: "hu", flag: huf, name: "Hungarian Forint" },
    IDR: { countryCode: "id", flag: idr, name: "Indonesian Rupiah" },
    ILS: { countryCode: "il", flag: israelFlag, name: "Israeli Shekel" },
    INR: { countryCode: "in", flag: inr, name: "Indian Rupee" },
    ISK: { countryCode: "is", flag: isk, name: "Icelandic Króna" },
    JPY: { countryCode: "jp", flag: jpy, name: "Japanese Yen" },
    KRW: { countryCode: "kr", flag: krw, name: "South Korean Won" },
    MXN: { countryCode: "mx", flag: mxn, name: "Mexican Peso" },
    MYR: { countryCode: "my", flag: myr, name: "Malaysian Ringgit" },
    NOK: { countryCode: "no", flag: nok, name: "Norwegian Krone" },
    NZD: { countryCode: "nz", flag: nzd, name: "New Zealand Dollar" },
    PHP: { countryCode: "ph", flag: php, name: "Philippine Peso" },
    PLN: { countryCode: "pl", flag: pln, name: "Polish Złoty" },
    RON: { countryCode: "ro", flag: ron, name: "Romanian Leu" },
    SEK: { countryCode: "se", flag: sek, name: "Swedish Krona" },
    SGD: { countryCode: "sg", flag: sgd, name: "Singapore Dollar" },
    THB: { countryCode: "th", flag: thb, name: "Thai Baht" },
    TRY: { countryCode: "tr", flag: try_, name: "Turkish Lira" },
    USD: { countryCode: "us", flag: usd, name: "US Dollar" },
    ZAR: { countryCode: "za", flag: zar, name: "South African Rand" },
};

export default currencyToCountry;