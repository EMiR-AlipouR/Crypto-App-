//EMiR-Web.ir || EMiR-Alipour


const BASE_URL="https://api.coingecko.com/api/v3";
const API_KEY=import.meta.env.VITE_API_KEY; //coinGecko Api-Key 
//@V GitHub

const getCoinList=(page,currency)=>{

    return `${BASE_URL}/coins/markets?vs_currency=${currency}&ids=bitcoin&category=layer-1&per_page=20&page=${page}&price_change_percentage=1h&x_cg_demo_api_key=${API_KEY}`

}

const searchCoin=(query)=>{
     return `${BASE_URL}/search?query=${query}&x_cg_demo_api_key=${API_KEY}`;

}

 const marketChart=(coin)=>{
    return `${BASE_URL}/coins/${coin}/market_chart?vs_currency=usd&days=7`;
 }
export{getCoinList , searchCoin , marketChart}