import React, { useEffect, useState } from 'react'

function Card() {


    const[cardData, setCardData]=useState({});

  useEffect(()=>{
    fetch("http://localhost:8080/api/card").then((res)=>res.json()).then((data)=>{
 
       console.log("Backend data:", data)
        setCardData(data)
    }).catch((err)=> err)

  },[])

  return (
    <div style={{ border: "1px solid #d41818ff", padding: "16px", width: "300px" }}>
        
        <h2>{cardData.Title}</h2>
        <h2>{cardData.Number}</h2>

    </div>
    
  )
}

export default Card