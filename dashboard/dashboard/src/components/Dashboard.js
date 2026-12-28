import React, { useState, useEffect} from "react";
import axios from "axios";
import { Route, Routes } from "react-router-dom";
import WatchList from "./WatchList";
import Summary from "./Summary";
import Orders from "./Orders";
import Holdings from "./Holdings";
import Positions from "./Positions";
import Funds from "./Funds";
import { GeneralContextProvider } from "./GeneralContext";

const Dashboard = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const verifyUser = async () => {
      try{
        const {data} = await axios.get('http://localhost:3002/auth/verify', {
          withCredentials: true,
        });
        if(data.status){
        setIsAuthenticated(true);
         } else{ 
            window.location.href = "http://localhost:3000/login";
        }
      } catch (error) {
        window.location.href = "http://localhost:3000/login";
      }
    };
    verifyUser();
  }, []);

  if (!isAuthenticated) {
    return <div>Loading...</div>;
  }

  return (
    <div className="dashboard-container">
      <GeneralContextProvider>
      <div className="watchlist-container">
        <WatchList />
        </div>
        </GeneralContextProvider>
      <div className="content">
        <Routes>
          <Route exact path="/" element={<Summary />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/holdings" element={<Holdings />} />
          <Route path="/positions" element={<Positions />} />
          <Route path="/funds" element={<Funds />} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;