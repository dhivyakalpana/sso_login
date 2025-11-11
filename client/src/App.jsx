import { BrowserRouter as Router , Routes , Route  } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { NavLink} from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Callback from "./pages/Callback";

function App() {
    return (
        <AuthProvider>
            <Router>
                <Navbar/>
                <Routes>
                    <Route path = "/" element = { <Login/>} />
                    <Route path = "/dashboard" element = { <Dashbaord/>} />
                    <Route path = "/auth/callback" element = {<Callback/>} />

                </Routes>
            </Router>
        </AuthProvider>
    )
}
export default App;
