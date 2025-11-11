import { useContext } from "react"
import { AuthContext } from "./context/AuthContext"
import { Link } from "react-router-dom"

const Navbar = () => {
    const { user } = useContext (AuthContext);

    return (
        <nav className = "p-4 shadow-md flex justify-between items-center">
            <Link to = "/" className = "font-bold text-xl">
            OAuth App
            </Link>
            { user && <span className = "text-gray-700">Hi, { user.name }</span>}

        </nav>
    )
}

export default Navbar;