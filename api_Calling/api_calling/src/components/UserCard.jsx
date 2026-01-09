import React from "react";
import Icons from "./Icons";
import { useState } from "react";

export const UserCard = ({data}) => {
  console.log(data);
  
  const [Info , setInfo] = useState("Hy there ....");

  const handleClick = (type)=>{
    switch (type) {
      case "person":
        setInfo(`NAME : ${data.name.first} ${data.name.last}`);
        break;
      
      case "call":
        setInfo(`NUMBER : ${data.cell}`);
        break;
      
      case "lock":
        setInfo(`EMAIL : ${data.email} `);
        break;
      
      case "calendar_month":
        setInfo(`BIRTH-DATE : ${data.registered.date}`);
        break;
      
      default:
        setInfo("Hy there ....");
        break;
      
    }
  }
  return (
    <div className="user-wrapper">
      <div className="user-profile-container">
        <img src={data.picture.thumbnail} alt="No image" />
        <p>ADDRESS:{data.location.city}</p>
        <h3> {Info}</h3>
      </div>

      <div className="Info-icons">
        <Icons onClick={()=>{handleClick("person")}}  value="person"/>
        <Icons onClick={()=>{handleClick("call")}}  value="call"/>
        <Icons onClick={()=>{handleClick("lock")}}  value="lock"/>
        <Icons  onClick={()=>{handleClick("calendar_month")}} value="calendar_month"/>
        
      </div>
    </div>
  );
};
