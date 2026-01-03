import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function RestaurantCard({ data }) {
  const { role } = useContext(AuthContext);
  const nav = useNavigate();

  const deleteItem = ()=>{
    if(!confirm("Delete?")) return;
    const list = JSON.parse(localStorage.getItem("evalData"));
    const updated = list.filter(r=>r.restaurantID!==data.restaurantID);
    localStorage.setItem("evalData",JSON.stringify(updated));
    window.location.reload();
  };

  return (
    <div>
      <img src={data.image} width="150"/>
      <h3>{data.restaurantName}</h3>
      <p>{data.address}</p>
      <p>{data.type}</p>

      {role==="admin" && (
        <>
          <button onClick={()=>nav(`/admin/restaurants/update?id=${data.restaurantID}`)}>Update</button>
          <button onClick={deleteItem}>Delete</button>
        </>
      )}
    </div>
  );
}
