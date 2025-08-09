import React from "react";
import "../../styles.css";
import carUp from "../../assets/chart-up.svg";
import carDown from "../../assets/chart-down.svg";
import { ClipLoader } from "react-spinners";
import {marketChart} from "../../services/cryptoApi"
// import Styles from "./TableCoin.module.css";

function TableCoin({ coins, isLoading, currency, setChart }) {
  return (
    <div className=" flex justify-center m-[50px_0px_100px] min-h-[1000px] ">
      {isLoading ? (
        <div className="flex justify-center items-center">
          <ClipLoader color="#3874ff" size={400} />
        </div>
      ) : (
        <table className=" w-full border-collapse  md:max-w-full sm:max-w-[600px] md:overflow-y-scroll">
          <thead className=" border-b-2 border-white mb-[100px]">
            <tr className="">
              <th className=" size-[1.5rem] text-left py-2.5 px-2.5 ">coin</th>
              <th className=" size-[1.5rem] text-left py-2.5 px-2.5 ">name</th>
              <th className=" size-[1.5rem] text-left py-2.5 px-2.5 ">price</th>
              <th className=" size-[1.5rem] text-left py-2.5 px-2.5 ">24th</th>
              <th className=" size-[1.5rem] text-left py-2.5 px-2.5 ">
                total Volume
              </th>
              <th className=" size-[1.5rem] text-left py-2.5 px-2.5 "></th>
            </tr>
          </thead>
          <tbody>
            {coins.map((coin) => (
              <TableRow
                coin={coin}
                currency={currency}
                key={coin.id}
                setChart={setChart}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TableCoin;

const TableRow = ({
  currency,
  setChart,
  coin
}) => {

  const {
    id,
    image,
    name,
    symbol,
    current_price,
    total_volume,
    price_change_percentage_24h: price_change,
  } =coin;
  const showHandler = async() => {
    try {
      const res= await fetch(marketChart(id));
      const json=await res.json();
      setChart({...json,coin})
    } catch (error) {
      setChart(null);
    }
    
  };
  return (
    <tr className=" font-semibold  h-20  border-b-1  border-[#22262e] size-6 ">
      <td className="px-2.5">
        <div className="flex items-center cursor-pointer" onClick={showHandler}>
          <img className=" w-5 h-5 cursor-pointer     " src={image} alt="" />
          <span className=" font-semibold size-6 text-[#9da6b7]   pl-4">
            {symbol.toUpperCase()}{""}
          </span>
        </div>
      </td>
      <td className="px-2.5">{name}</td>
      <td className="px-2.5">
        {" "}
        {currency == "usd" ? "$" : currency == "jpy" ? "¥" : "€"}{" "}
        {current_price.toLocaleString("en-US")}
      </td>
      <td
        className={
          price_change > 0 ? "text-[#57bc7c]" : "text-[#d33636] px-2.5"
        }>
        {typeof price_change === "number"
          ? `${price_change.toFixed(2)}%`
          : "N/A"}
      </td>
      <td className="px-2.5"> {total_volume.toLocaleString()}</td>
      <td>
        <img src={price_change > 0 ? carUp : carDown} alt={name} />
      </td>
    </tr>
  );
};

