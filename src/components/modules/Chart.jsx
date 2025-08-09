import React, { useState } from "react";
import { convertData } from "../../assets/helpers/converData";
import { ResponsiveContainer } from "recharts";
import { CartesianGrid } from "recharts";
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend } from "recharts";
function Chart({ chart, setChart }) {


  const [type, setType] = useState("prices");

  const typeHandler=(e)=>{
    setType(e.target.value)
  }

  convertData(chart, type);
  // console.log(chart)
  return (
    <div className=" fixed backdrop-blur-xs top-0 left-0 w-full h-full">
      <span
        className=" bg-red-500 p-1 rounded-md cursor-pointer    flex justify-center items-center  !mt-4 !ml-4  size-8 text-lg  w-8 h-8"
        onClick={() => setChart(null)}>
        X
      </span>

      {/* chart */}
      <div className="w-[800px]  p-5 !mt-10  bg-[#18181ce6] border-2 border-[#404042] rounded-2xl  !m-auto">
        <div className="flex items-center !mt-0 !mx-2.5 !mb-7">
          <img className="w-10 h-10 !mr-5" src={chart.coin.image} alt="" />
          <p className=" text-2xl font-bold">{chart.coin.name}</p>
        </div>
        {/* graph */}
        <div className="w-[760px] h-[400px]">
          <ChartComponent data={convertData(chart, type)} type={type} />
        </div>
      {/* types */}
      <div onClick={typeHandler}  className="!mt-7">
        <button value="prices"  className={`  ${type==="prices" ? "text-white bg-[#3874ff]" : "text-[#3874ff] bg-[#18181cdb] "}  !my-5 !mx-2.5  border border-[#3874ff] size-4 py-1.5 px-2.5 rounded-sm cursor-pointer w-auto h-auto`}>Prices</button>
        <button value="market_caps"  className={` ${type==="market_caps" ? "text-white bg-[#3874ff]" : "text-[#3874ff] bg-[#18181cdb]" } my-5 !mx-2.5  border border-[#3874ff] text-[#3874ff] size-4 py-1.5 px-2.5 rounded-sm cursor-pointer   w-auto h-auto`}>Market caps</button>
        <button value="total_volumes"  className={` ${type==="total_volumes" ? "text-white bg-[#3874ff]" : "text-[#3874ff] bg-[#18181cdb]" } !my-5 !mx-2.5  border border-[#3874ff] text-[#3874ff] size-4 py-1.5 px-2.5 rounded-sm cursor-pointer  w-auto h-auto`} >Total Volume</button>
      </div>
      {/* details */}
      <div className="flex justify-between w-[70%] !mt-7 !mx-4 !mb-0">
        <div className="flex size-4">
          <p className=" !mr-1.5 text-[#3874ff] font-bold ">Prices:</p>
          <span>${chart.coin.current_price}</span>
        </div>
        <div className="flex size-5">
          <p className=" !mr-1.5 text-[#3874ff] font-bold">ATH:</p>
          <span>${chart.coin.ath}</span>
        </div>
        <div className="flex size-5 ">
          <p className=" !mr-1.5 text-[#3874ff] font-bold">market_cap:</p>
          <span>{chart.coin.market_cap}</span>
        </div>
      </div>
      </div>

    </div>
  );
}

export default Chart;

const ChartComponent = ({ data, type }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} width={400} height={800}>
        <Line
          type="monotone"
          dataKey={type}
          stroke="#8884d8"
          strokeWidth="2px"
        />
        <CartesianGrid stroke="#404042" />
        <YAxis dataKey={type} domain={["auto", "auto"]} />
        <XAxis dataKey="data" hide />
        <Legend />
        <Tooltip />
      </LineChart>
    </ResponsiveContainer>
  );
};



