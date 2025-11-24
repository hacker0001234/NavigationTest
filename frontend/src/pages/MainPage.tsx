import {useState} from "react";
import axios from "axios";

export default function MainPage(){
    const [data,setData] = useState("");

    const addItem = () =>{
        axios.post("http://localhost:8080/api/test",{data:data});
        setData("");
    }

    return(
        <div>
            <h1>Main Page</h1>
            <input value={data} type={"text"} onChange={(e) => setData(e.target.value)}/>
            <p>{data}</p>
            <button onClick={addItem}>add</button>
            <button onClick={() => window.location.href="/get"}>next</button>
        </div>
    )
}