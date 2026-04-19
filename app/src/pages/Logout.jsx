import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Cookie from '../utils/cookie';


export default function Logout(){
    const navigate = useNavigate();
    useEffect(()=>{
        Cookie.delete("token");
        navigate("/");
    });
    
    return(
        <></>
    );
}