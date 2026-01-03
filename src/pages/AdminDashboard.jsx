import { useEffect, useState } from "react";
import RestaurantCard from "../components/RestaurantCard";

export default function AdminDashboard() {
  const [data,setData] = useState([]);
  const [form,setForm] = useState({
    restaurantName:"",
    address:"",
    type:"Rajasthani",
    parkingLot:"true",
    image:"https://coding-platform.s3.amazonaws.com/dev/lms/tickets/7524df6e-46fa-4506-8766-eca8da47c2f1/2izhqnTaNLdenHYF.jpeg"
  });

  useEffect(()=>{
    const stored = JSON.parse(localStorage.getItem("evalData")) || [];
    setData(stored);
  },[]);

  const handleAdd = ()=>{
    if(!form.restaurantName || !form.address) return alert("Fill all fields");

    const newData = {
      ...form,
      parkingLot: form.parkingLot === "true",
      restaurantID: Date.now()
    };

    const updated = [...data,newData];
    localStorage.setItem("evalData",JSON.stringify(updated));
    setData(updated);
    alert("Restaurant Added");
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <input placeholder="Name" onChange={e=>setForm({...form,restaurantName:e.target.value})}/>
      <input placeholder="Address" onChange={e=>setForm({...form,address:e.target.value})}/>
      <button onClick={handleAdd}>Add</button>

      {data.map(r=><RestaurantCard key={r.restaurantID} data={r} />)}
    </div>
  );
}
