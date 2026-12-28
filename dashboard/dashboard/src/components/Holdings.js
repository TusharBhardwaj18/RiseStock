import React , {useState, useEffect} from 'react'
// import { holdings } from '../Data/Data'
import  axios  from 'axios';
import { VerticalGraph } from './VerticalGraph';

const Holdings = () => {

  const [allHoldings, setAllHoldings] = useState([]);

  useEffect(() => {
  axios
   .get('http://localhost:3002/allHoldings', {
    withCredentials: true
  })
  .then((res) => {
    console.log(res.data);
   setAllHoldings(res.data);
  })
  .catch((err) => {
    console.error("Error fetching holdings:", err);
  });
 }, []);

 const labels= allHoldings.map((subArray) => subArray['name']);

 const data = {
  labels,
  datasets: [
    {
      label: 'Stock Price',
      data: allHoldings.map((stock) => stock.price ),
      backgroundColor: 'rgba(255, 99, 132, 0.5)',
    },
  ],
 };

  return (
    <>
    <div className='holdings-container' />
    <h3 className='title'> Holdings ({allHoldings.length}) </h3>
    <div className='order-table'>
      <table style={{width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed', display: 'table'}}>
         <colgroup >
         <col style={{ textAlign: 'left'}} />
                <col style={{ width: '20%' }} />
                <col style={{ width: '8%' }} />
                <col style={{ width: '12%' }} />
                <col style={{ width: '12%' }} />
                <col style={{ width: '12%' }} />
                <col style={{ width: '12%' }} />
                <col style={{ width: '12%' }} />
                <col style={{ width: '12%' }} />
                </colgroup>
        <thread style={{ display: 'table-header-group'}}>
        <tr>
          <th style={{ width: '20%', textAlign: 'left'}}>Instrument</th>
          <th style={{ width: '20%', textAlign: 'right'}}>Qty.</th>
          <th style={{ width: '20%', textAlign: 'right'}}>Avg. cost</th>
          <th style={{ width: '20%', textAlign: 'right'}}>LTP</th>
          <th style={{ width: '20%', textAlign: 'right'}}>Cur. val</th>
          <th style={{ width: '20%', textAlign: 'right'}}>P&L</th>
          <th style={{ width: '20%', textAlign: 'right'}}>Net chg.</th>
          <th style={{ width: '20%', textAlign: 'right'}}>Day chg.</th>
        </tr>
        </thread>
        <tbody>
        {allHoldings.map((stock, index)=>{
          const curValue = stock.price * stock.qty;
          const isProfit = curValue - stock.avg*stock.qty >= 0.0;
          const  profClass = isProfit ? "profit" : "loss";
          const dayClass = stock.isLoss ? "loss" : "profit";

          return(
            <tr key={index} >
          <td style={{ textAlign: 'left'}}>{stock.name}</td>
          <td style={{ textAlign: 'right'}}> {stock.qty || stock.name}</td>
          <td style={{ textAlign: 'right'}}>{Number(stock.avg).toFixed(2)}</td>
          <td style={{ textAlign: 'right'}}>{Number(stock.price).toFixed(2)}</td>
          <td style={{ textAlign: 'right'}}>{Number(curValue).toFixed(2)}</td>
          <td className={profClass} style={{ textAlign: 'right'}}>{(curValue - stock.avg * stock.qty).toFixed(2)}</td>
          <td className={profClass} style={{ textAlign: 'right'}}>{stock.net}</td>
          <td className={dayClass} style={{ textAlign: 'right'}}>{stock.day}</td>
        </tr>
          );
        })}
        </tbody>
      </table>
    </div>
    <div className='row mt-4 stats-row'>
      <div className='col'>
        <h5 className='text-warning'>29,875.<span>55</span>
        </h5>
        <p>Total investment</p>
      </div>
      <div className='col'>
        <h5 className='text-warning'>
          31,428.<span>95</span>
        </h5>
        <p>Current value</p>
      </div>
      <div className='col'>
        <h5 className='profit'>1,553.40 <span>(+5.20%)</span>
        </h5>
        <p>P&L</p>
      </div>
    </div>
    <VerticalGraph data={data} />
    </>
    
  )
}

export default Holdings