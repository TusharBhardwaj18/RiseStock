import React, { useState, useContext } from 'react'
import { Tooltip, Grow} from '@mui/material';
import { watchlist } from '../Data/Data'
import { BarChartOutlined, KeyboardArrowDown, KeyboardArrowUp, MoreHoriz } from '@mui/icons-material';
import GeneralContext from './GeneralContext';
import { DoughnutChart } from './DoughnoutChart'

const labels = watchlist.map((subArray) => subArray['name']);
const Watchlist = () => {

  const data = {
    labels,
     datasets: [
      {
        label: "Price",
        data: watchlist.map((stock) => stock.price),
        backgroundColor: [
          "rgba(255, 99, 132, 0.7)",
          "rgba(54, 162, 235, 0.7)",
          "rgba(255, 206, 86, 0.7)",
          "rgba(75, 192, 192, 0.7)",
          "rgba(153, 102, 255, 0.7)",
          "rgba(255, 159, 64, 0.7)",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className='watchlist-container' style={{ width: '32vw',minWidth:'32vw',maxWidth:'32vw',borderRight:'1px solid #333', boxSizing: 'border-box'}}>
      <div className='search-container' style={{ position: 'relative', display: 'flex', alignItems: 'center', boxSizing: 'border-box', width: '100%', borderBottom: '1px solid #333'}}>
        <input type='text'
         name='search'
          id='search'
           placeholder='Search eg: infy, bse, nifty fut weekly, gold mcx' 
           className='search'
           style={{
            flex:'1',
            padding: '12px',
            background: 'transparent',
            border: 'none',
            fontSize: '13px',
            color: '#fff',
            outline: 'none',
           }}
            />

          <span className='counts' style={{
            fontSize:'12px',
            color:'#777',
            marginLeft:'10px',
            whiteSpace:'nowrap'
          }}>{watchlist.length} / 50</span>
      </div>
      <ul className='watchlist-items'>
        {watchlist.map((stock, index) => {
          return(
            <WatchListItem key={index} stock={stock} />
          )
        })}
      </ul>
    
          <DoughnutChart data={data} />

    </div>
  )
}

export default Watchlist

const WatchListItem = ({ stock }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const handleMouseEnter = (e) => {
    setShowTooltip(true);
  }
  const handleMouseLeave = (e) => {
    setShowTooltip(false);
  }
  return (
    <li className='watchlist-item' onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
     <div className='item'>
      <p className={stock.isDown ? 'down' : 'up'}>{stock.name}</p>
      <div className='itemInfo'>
        <span className='percent'>{stock.percent}</span>
        {stock.isDown ? (
          <KeyboardArrowDown className='down' />
        ) : (
          <KeyboardArrowUp className='up' />
        )}
        <span className='price'>{stock.price}</span>
      </div>
     </div>
     {showTooltip && <WatchListActions uid={stock.name} />}
    </li>
  )
}

const WatchListActions = ({uid}) => {
  const { openBuyWindow } = useContext(GeneralContext);
  const handleBuyClick = () => {
    openBuyWindow(uid);
  };
  return(
    <span className='actions'>
      <span >
        <Tooltip
        title='Buy (B)' placement='top' arrow TransitionComponent={Grow}>
          <button className='buy ' onClick={handleBuyClick}>
            Buy
          </button>
        </Tooltip>
        <Tooltip
        title='Sell (S)' placement='top' arrow TransitionComponent={Grow}>
          <button className='sell'>Sell</button>
        </Tooltip>
        <Tooltip
        title='Analytics (A)' placement='top' arrow TransitionComponent={Grow}>
          <button className='action'>
          <BarChartOutlined className='icon' />
          </button>
        </Tooltip>
        <Tooltip
        title='More' placement='top' arrow TransitionComponent={Grow}>
          <button className='action'>
          <MoreHoriz className='icon' />
          </button>
        </Tooltip>
      </span>
    </span>
  )
}