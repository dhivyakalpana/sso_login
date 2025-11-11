import React from "react"

const Login = () => {
    const handleLogin = (provider) => {
        window.location.href = `http://localhost:5000/api/auth/${provider}`;

    }

    return (
        <div className = "flex flex-col items-center justify-center h-screen">
            <h1 className = "text-3xl font-bold mb-6">Login with OAuth 2.0</h1>
            <button onClick = { () => handleLogin ("google")} className = "bg-red-500 text-white px-4 py-2 rounded mb-3">
             Login With Google               
            </button>

            <button onClick = { () => handleLogin ("github")} className = "bg-gray-800 text-white px-4 py-2 rounded">Login with Github</button>


        </div>
    )
}

export default Login;