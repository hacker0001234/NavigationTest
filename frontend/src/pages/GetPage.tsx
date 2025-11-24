import {useEffect, useState} from "react";
import type TestDTO from "../interfaces/TestDTO.ts";
import axios from "axios";
import "./get.css"

export default function GetPage(){
    const [data,setData] = useState<TestDTO[]>([]);
    const [page,setPage] = useState<number>(1);

    useEffect(() => {
        axios.get(`http://localhost:8080/api/get/${page}`).then(res => setData(res.data));
        setPage(2);
    }, []);

    const nextPage = () => {
        axios.get(`http://localhost:8080/api/get/${page}`).then(res => setData(prevState => [...prevState,...res.data]))
        setPage(prevPage => prevPage + 1);
    }
    return(
        <div>
            <h1>Get Page</h1>
            <div>
                {data.map((item)=>(
                <p className={"item"} key={item.id} onClick={() => window.location.href=`/product/${item.id}`}>{item.id}   {item.name}</p>))}
            </div>
            {data.length/(page -1) === 30 && <button onClick={nextPage}>next page</button>}
        </div>
    )
}