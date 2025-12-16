import React, { useEffect, useState } from "react";
const FetchApi = () =>{
    const [data, setData] = useState([]);
    
    const getData = async ()=> {
        try{
            const response = await fetch("https://jsonplaceholder.typicode.com/posts");
            const result = await response.json()
            console.log(result);
            setData(result);       
         }
        catch(err){
           console.log(err);
        }
    }

    useEffect(()=>{
        getData()
    },[]);
    return(
        <div className="card">
            {data ? 
            data.map((curVal)=>{
                console.log(curVal);
                return <div>
                    <h3>{curVal.title}</h3>
                    <p>{curVal.body}</p>
                </div>
            }) 
            : <p>Data Not Found</p>}
        </div>
    );
}

export default FetchApi;