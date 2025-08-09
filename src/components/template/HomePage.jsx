import React, { useEffect, useState } from "react";
import TableCoin from "../modules/TableCoin";
// import "../../styles.css";
import { getCoinList } from "../../services/cryptoApi";
import Pagination from "../modules/Pagination";
import Search from "../modules/Search";
import Chart from "../modules/chart";
function HomePage() {
  const [coins, SetCoins] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  //for pagination
  const [page, setPage] = useState(1);
  //for Search => VsCurrency
  const [currency, setCurrency] = useState("usd");
  // for chart ...
  const [chart, setChart] = useState(null);

  useEffect(() => {
    // fetch(getCoinList())
    //   .then((res) => res.json())
    //   .then((json) => SetCoins(json));
    const getData = async () => {
      setIsLoading(true);

      const res = await fetch(getCoinList(page, currency));
      const json = await res.json();
      SetCoins(json);
      setIsLoading(false);
    };
    getData();
  }, [page, currency]);
  return (
    <>
      <Search currency={currency} setCurrency={setCurrency} />
      <div className="">
        <TableCoin coins={coins} isLoading={isLoading} currency={currency} setChart={setChart} />
      </div>
      <Pagination page={page} setPage={setPage} />
      {!!chart && (<Chart chart={chart} setChart={setChart} />)}
    </>
  );
}

export default HomePage;
// CG-uTBuFwVVMLjDJU5HViTW1RvC key
// https://api.coingecko.com/api/v3/coins/markets?x_cg_demo_api_key=CG-uTBuFwVVMLjDJU5HViTW1RvC
// https://pro-api.coingecko.com/api/v3/coins/markets?x_cg_demo_api_key=CG-uTBuFwVVMLjDJU5HViTW1RvC
// https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin
