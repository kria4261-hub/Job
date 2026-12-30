import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register()
{
    const [uname, setUname]= useState('')
    const [email, setEmail]= useState('')
    const [pwd, setPwd]= useState('')
    const [cpwd, setCpwd]= useState('')
    const [msg, setMsg]= useState('')

    const navigate= useNavigate()

    const handleRegister= async (e)=>{
        e.preventDefault();

        if(pwd !== cpwd){
            setMsg('password didnot match')
            return
        }

        try{
            const res= await fetch('http://127.0.0.1:8000/register/', {
                method:'POST',
                headers: {'Content-Type':'application/json'},
                body: JSON.stringify({username: uname, email: email, password: pwd, password1:cpwd})
            })

            if(!res.ok) throw new Error('Failed')
            navigate('/login')
        }
        catch(e){
            console.log(e)
            setMsg('Couldnot reach Server')
        }
    }

    return(
        <>
            <h1>Register</h1>
            <form onSubmit={handleRegister}>
                <label>Email</label>
                <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
                <label>Username</label>
                <input value={uname} onChange={(e)=>setUname(e.target.value)} required />
                <label>Set Password</label>
                <input type="password" value={pwd} onChange={(e)=>setPwd(e.target.value)} required />
                <label>Confirm Password</label>
                <input type="password" value={cpwd} onChange={(e)=>setCpwd(e.target.value)} required />
                <button>Submit</button>
            </form>
            {msg && <p>{msg}</p>}

            <p>Already have an account? ? <Link to='/login'>Login</Link></p>
        </>
    )
}

export default Register;