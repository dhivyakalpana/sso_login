import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

const Dashboard = () => {
    const { user , logout } = useContext (AuthContext);

    return (
        <div className = "flex flex-col items-center justify-center h-screen">
            { user ? (
                <>
                <h1 className = "text-2xl mb-4">Welcome , { user.name }</h1>
                <img src = { user.avatar} alt = "profile" className = "w-20 h-20 rounded-full mb-4" />
                <button onClick = { logout} className = "bg-blue-500 text-white px=4 py-2 rounded">
                    LogOut
                </button>
                </>
            ) : (
                <p>Please log in</p>
            )}

        </div>
    )

};
export default Dashboard;