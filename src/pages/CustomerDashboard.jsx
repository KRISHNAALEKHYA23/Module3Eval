import { useEffect, useState } from "react";
import RestaurantCard from "../components/RestaurantCard";

export default function CustomerDashboard(){
  const [data,setData]=useState([]);

  useEffect(()=>{
    setData(JSON.parse(localStorage.getItem("evalData"))||[]);
  },[]);

  return (
    <div>
      <h2>Customer Dashboard</h2>
      {data.map(r=><RestaurantCard key={r.restaurantID} data={r} />)}
    </div>
  );
}
