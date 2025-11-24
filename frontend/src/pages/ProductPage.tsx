import {useNavigate, useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import type TestDTO from "../interfaces/TestDTO.ts";
import axios from "axios";

export default function ProductPage(){
    const {id} = useParams<{id:string}>();

    const [productData,setProductData] = useState<TestDTO>();

    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://localhost:8080/api/product/${id}`).then(res => setProductData(res.data));
    }, []);
    return(
        <>
            <h1>Product Page</h1>
            <h2>id:{productData?.id}  name:{productData?.name}</h2>
            <button onClick={() => navigate(-1)}>back</button>
        </>
    );
}