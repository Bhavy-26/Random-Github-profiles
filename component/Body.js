import React , {useState,useEffect, use} from "react";
import ReactDOM from "react-dom/client"

function Body(){

    const[Profile,setProfile]=useState([]);
    const[num,setNum]=useState("");
    

    async function getProfile(num){
        const ran=Math.floor(1+Math.random()*100)
        const response= await fetch(`https://api.github.com/users?since=${ran}&per_page=${num}`);
        const data=await response.json();
        setProfile(data);
    }

    useEffect(()=>{
        getProfile(5);
    },[])



    return(
        <>
            <div className="searching">
            <input type="text" placeholder="Enter Number of profiles " value={num} onChange={(e)=>{setNum(e.target.value)}}></input>  
            <button onClick={()=>getProfile(Number(num))}>Submit</button>
            </div>
            

            <div className="profiles">
                {
                    Profile.map((value)=>{

                        return(
                        
                            <div key={value.id} className="cards">
                                <img src={value.avatar_url}></img>
                                <h2>{value.login}</h2>
                                <a href={value.html_url} target="_blank">View Profile</a>
                            </div>
                            
                        )
                    })
                }
            </div>
        
        </>

    )
}


export default Body