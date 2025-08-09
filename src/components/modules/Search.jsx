import React, {  useEffect, useState } from "react";
import { searchCoin } from "../../services/cryptoApi";
import { ClipLoader } from "react-spinners";

function Search({ currency, setCurrency }) {
  const [text, setText] = useState("");
  const [coins, setCoins] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    const SearchData = async () => {
      try {
        setCoins([]);
        if (!text) {
    setIsLoading(false);
            return};
        const res = await fetch(searchCoin(text), {
          signal: controller.signal,
        });
        const json = await res.json();

        setIsLoading(false);

        if (json.coins) setCoins(json.coins);
      } catch (error) {
        if (error.name !== "AbortError") {
          alert(error.massage);
        }
      }
    };
    setIsLoading(true);
    SearchData();

    return () => controller.abort();
  }, [text]);

  return (
      <div className=" mt-[50px]  relative ">
        <input
          onChange={(e) => setText(e.target.value)}
          value={text}
          className=" border-2 border-none rounded-sm w-[300px] h-[50px] p-2.5  size-4  bg-[#23242e]"
          type="text"
          placeholder="Search : "
        />
        <select className=" cursor-pointer focus:outline-0  w-20 h-10 bg-[#23242e] !ml-4" value={currency} onChange={(e) => setCurrency(e.target.value)}>
          <option value="usd">USD</option>
          <option value="eur">EUR</option>
          <option value="jpy">JPY</option>
        </select>
        {(coins.length || isLoading) &&(
                  <div className=" absolute text-center top-15 w-[300px] h-[400px] rounded-sm overflow-y-scroll border-2 border-[#22262e] bg-[#18181c] p-5">
                  <ul>
                  {isLoading && <ClipLoader color="#3874ff" size={50} />}

                  {coins.map((coin) => (
                    <li  key={coin.id} className="flex gap-1.5  p-1.5 mb-4 border-b-2 border-[#22262e]">
                      <img className="mr-[10px] w-6 h-6" src={coin.thumb} alt={coin.name} />
                      <p>{coin.name}</p>
                    </li>
                  ))}
                </ul>
                  </div>
        )}

      </div>

  );
}

export default Search;

{/* <div className=" absolute text-center top-15 w-[300px] h-[400px] rounded-sm overflow-y-scroll border-2 border-[#22262e] bg-[#18181c] p-5">
<ul>
{isLoading && <ClipLoader color="#3874ff" size={50} />}

{coins.map((coin) => (
  <li  key={coin.id} className="flex gap-1.5  p-1.5 mb-4 border-b-2 border-[#22262e]">
    <img className="mr-[10px] w-6 h-6" src={coin.thumb} alt={coin.name} />
    <p>{coin.name}</p>
  </li>
))}
</ul>
</div> */}