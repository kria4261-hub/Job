import { useState } from "react";
import {useNavigate, Link} from "react-router-dom"

function Login(){

    const [uname, setUname]= useState('');
    const [pwd, setPwd]= useState('');
    const [msg, setMsg]= useState('');
    const navigate= useNavigate();

    const handleLogin=async (e)=>{
        e.preventDefault();
        try{
            const res= await fetch('http://127.0.0.1:8000/login/',{
                method: 'POST',
                headers: {'Content-Type':'application/json'},
                body: JSON.stringify({username: uname, password: pwd})
            })
            if(!res.ok) throw new Error('Login Failed')

            const data= await res.json()
            localStorage.setItem('access',data.access)
            localStorage.setItem('refresh',data.refresh)
            navigate('/', {replace:true})
        }
        catch
        {
            setMsg('Invalid Credentials')
        }
    }
    return(
        <>
            <h1>Login</h1>
            <form onSubmit={handleLogin}>
                <label>Username</label>
                <input value={uname} onChange={(e)=>setUname(e.target.value)} />
                <label>Password</label>
                <input type="password" value={pwd} onChange={(e)=>setPwd(e.target.value)} />
                <button>Submit</button>
                {msg && <p>{msg}</p>}
            </form>
            <p>New Here ? <Link to='/register'>Register</Link></p>
        </>
    )
}
export default Login;