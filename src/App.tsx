import "./App.css";


// Сортировка по значениям внутри столбца
// Поиск по значению в ячейке 


// interface IData {
//   csupply: string;
//   id: string;
//   market_cap_usd: string;
//   msupply: string | null;
//   name: string;
//   nameid: string;
//   percent_change_1h: string;
//   percent_change_7d: string;
//   percent_change_24h: string;
//   price_btc: string;
//   price_usd: string;
//   rank: number;
//   symbol: string;
//   tsupply: string;
//   volume24: number;
//   volume24a: number;
// }

function App() {
  // const API = "https://api.coinlore.net/api/tickers/";

  return (
    <>
      <div className="container">
        <h1>Table</h1>
        {/* <table>
          <thead>
            <tr>
              <th onClick={() => ()}>id</th>
              <th onClick={() => ()}>symbol</th>
              <th onClick={() => ()}>name</th>
              <th onClick={() => ()}>nameid</th>
              <th onClick={() => ()}>rank</th>
              <th onClick={() => ()}>price_usd</th>
              <th onClick={() =>()}>
                percent_change_24h
              </th>
              <th onClick={() => ()}>
                percent_change_1h
              </th>
              <th onClick={() => ()}>
                percent_change_7d
              </th>
              <th onClick={() => ()}>price_btc</th>
              <th onClick={() => ()}>
                market_cap_usd
              </th>
              <th onClick={() => ()}>volume24</th>
              <th onClick={() => ()}>volume24a</th>
              <th onClick={() => ()}>csupply</th>
              <th onClick={() => ()}>tsupply</th>
              <th onClick={() => ()}>msupply</th>
            </tr>
            <tr>
              <th>
                <input
                  value={}
                  onChange={(e) => ()}
                  placeholder="id"
                />
              </th>
              <th>
                <input
                  value={}
                  onChange={(e) => ()}
                  placeholder="symbol"
                />
              </th>
              <th>
                <input
                  value={}
                  onChange={(e) => ()}
                  placeholder="name"
                />
              </th>
              <th>
                <input
                  value={}
                  onChange={(e) => ()}
                  placeholder="nameid"
                />
              </th>
              <th>
                <input
                  value={}
                  onChange={(e) => ()}
                  placeholder="rank"
                />
              </th>
              <th>
                <input
                  value={}
                  onChange={(e) => ()}
                  placeholder="price_usd"
                />
              </th>
              <th>
                <input
                  value={}
                  onChange={(e) =>()}
                  placeholder="percent_change_24h"
                />
              </th>
              <th>
                <input
                  value={}
                  onChange={(e) => ()}
                  placeholder="percent_change_1h"
                />
              </th>
              <th>
                <input
                  value={}
                  onChange={(e) => ()}
                  placeholder="percent_change_7d"
                />
              </th>
              <th>
                <input
                  value={}
                  onChange={(e) => ()}
                  placeholder="price_btc"
                />
              </th>
              <th>
                <input
                  value={}
                  onChange={(e) => ()}
                  placeholder="market_cap_usd"
                />
              </th>
              <th>
                <input
                  value={}
                  onChange={(e) => ()}
                  placeholder="volume24"
                />
              </th>
              <th>
                <input
                  value={}
                  onChange={(e) => ()}
                  placeholder="volume24a"
                />
              </th>
              <th>
                <input
                  value={}
                  onChange={(e) => ()}
                  placeholder="csupply"
                />
              </th>
              <th>
                <input
                  value={}
                  onChange={(e) => ()}
                  placeholder="tsupply"
                />
              </th>
              <th>
                <input
                  value={}
                  onChange={(e) => ()}
                  placeholder="msupply"
                />
              </th>
            </tr>
          </thead>
          <tbody>
            {data
              ? data.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.symbol}</td>
                    <td>{item.name}</td>
                    <td>{item.nameid}</td>
                    <td>{item.rank}</td>
                    <td>{item.price_usd}</td>
                    <td>{item.percent_change_24h}</td>
                    <td>{item.percent_change_1h}</td>
                    <td>{item.percent_change_7d}</td>
                    <td>{item.price_btc}</td>
                    <td>{item.market_cap_usd}</td>
                    <td>{item.volume24}</td>
                    <td>{item.volume24a}</td>
                    <td>{item.csupply}</td>
                    <td>{item.tsupply}</td>
                    <td>{item.msupply}</td>
                  </tr>
                ))
              : null}
          </tbody>
        </table> */}
      </div>
    </>
  );
}

export default App;
