import { useState } from "react";
import countryList from "./countrycodes";
import "./home.css";

function Converter() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("US");
  const [fromCurr, setFromCurr] = useState("USD");
  const [to, setTo] = useState("PK");
  const [toCurr, setToCurr] = useState("PKR");
  const [totalAmount, setTotalAmount] = useState(0);

  async function submit(evt) {
    evt.preventDefault();
    let fromUrl = fromCurr.toLowerCase();
    let toUrl = toCurr.toLowerCase();
    console.log(fromUrl);
    console.log(toUrl);
    const url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromUrl}.json`;
    let api = await fetch(url);
    let res = await api.json();
    let rate = res[fromUrl][toUrl];
    setTotalAmount(amount * rate);
  }

  return (
    <>
      <div className="container flex items-center justify-center flex-col max-w-md h-80 my-8">
        <h2 className="text-2xl font-bold">Currency Converter</h2>
        <form action="" onSubmit={submit} className="">
          <div>
            <p>Enter Amount</p>
            <input
              type="number"
              value={amount}
              onChange={(event) => {
                setAmount(event.target.value);
              }}
            />
          </div>
          <div className="flex justify-between items-center">
            <div className="flex flex-col py-7">
              <p className="font-bold">From</p>
              <span className="flex select">
                <img
                  src={`https://flagsapi.com/${from}/flat/64.png`}
                  alt={`${from} Flag`}
                />
                <select
                  name="from"
                  id="from"
                  value={from}
                  onChange={(event) => {
                    const selectedCountryCode = event.target.value;
                    setFrom(selectedCountryCode);
                    setFromCurr(
                      Object.keys(countryList).find(
                        (key) => countryList[key] === selectedCountryCode
                      )
                    );
                  }}
                >
                  {Object.keys(countryList).map((key) => {
                    return (
                      <option value={countryList[key]} key={key}>
                        {key}
                      </option>
                    );
                  })}
                </select>
              </span>
            </div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"
              />
            </svg>

            <div className="flex flex-col py-7">
              <p className="font-bold">To</p>
              <span className="flex select">
                <img
                  src={`https://flagsapi.com/${to}/flat/64.png`}
                  alt={`${to} Flag`}
                />
                <select
                  name="to"
                  id="to"
                  value={to}
                  onChange={(event) => {
                    const selectedCountryCode = event.target.value;
                    setTo(selectedCountryCode);
                    setToCurr(
                      Object.keys(countryList).find(
                        (key) => countryList[key] === selectedCountryCode
                      )
                    );
                  }}
                >
                  {Object.keys(countryList).map((key) => {
                    return (
                      <option value={countryList[key]} key={key}>
                        {key}
                      </option>
                    );
                  })}
                </select>
              </span>
            </div>
          </div>
          {/* <p>1USD = 280PKR</p> */}
          <div>
            {amount}
            {fromCurr} = {totalAmount}
            {toCurr}
          </div>
          <button type="submit">Convert</button>
        </form>
      </div>
    </>
  );
}

export default Converter;
