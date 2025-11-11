import { useEffect , useContext } from "react"
import { useNavigate } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"
import api from "../api/axios"

const Callback = () => {
    const navigate = useNavigate();
    const { setUser } = useContext (AuthContext);

    useEffect (() => {
        const getUser = async () => {
            try {
                const res = await api.get ("/auth/user");
                setUser (res.data);
                navigate("/dashboard");
            }
            catch(err){
                navigate ("/");
            }
            
        }
        getUser();
    }, [navigate , setUser]);

    return (<p>Loading...</p>)
    
};

export default Callback;