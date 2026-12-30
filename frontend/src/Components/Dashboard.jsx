import { useEffect, useState } from "react";

function Dashboard(){

    const access= localStorage.getItem('access');
    
    const [add, setAdd]= useState(false);

    const[title, setTitle]= useState('');
    const[desc, setDesc]= useState('');
    const[salary, setSalary]= useState('');
    const[date, setDate]= useState('');
    const[note, setNote]= useState('');
    const[status, setStatus]= useState('Applied');
    const [edit, setEdit]= useState(null);

    const[submit, setSubmit]= useState([]);

    useEffect(()=>{
        const loadJob= async()=>{
        try{
             const res= await fetch('http://127.0.0.1:8000/jobItems/', {
                headers: {
                    'Content-Type':'application/json', 
                    'Authorization': `Bearer ${access}`
                    },
                })
                if(!res.ok) throw new Error('Failed load')

                const data= await res.json()
                setSubmit(data)
        }
        catch (err) {
            console.error(err);
        }
        };
        loadJob();
    },[])

    const handleSubmit= async(e)=>{
        e.preventDefault();
        const data={title, desc, salary, date, note, status}

        const url= edit
                ? `http://127.0.0.1:8000/jobItems/job/${edit}/`
                : 'http://127.0.0.1:8000/jobItems/';

        try{
            const res= await fetch(url, {
                method: edit ? 'PATCH': 'POST',
                headers: {
                    'Content-Type':'application/json', 
                    'Authorization': `Bearer ${access}`
                },
                body: JSON.stringify({title: title, desc: desc, salary:salary, date:date, note:note, status:status})
            })
            if(!res.ok) throw new Error('Failed operation')
            
            const data= await res.json()

            setSubmit((prev)=> edit 
                    ? prev.map((item)=>(item.id===data.id? data: item))
                    : [...prev, data])

            setTitle('');
            setDesc('');
            setSalary('');
            setDate('');
            setNote('');
            setStatus('Applied');

            setAdd(false);
            setEdit(null);

        }
        catch(err){
            console.error(err)
        }

    }

    const handleDelete=async (id)=>{
        try{
            const res= await fetch(`http://127.0.0.1:8000/jobItems/job/${id}/`,{
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${access}`
                }

            })
            if(!res.ok) throw new Error('Failed to Delete')

            setSubmit((prev)=>prev.filter(item=> item.id!==id))
        }
        catch(e){
            console.error(e)
        }
    }

    const handleEdit= (index)=>{
        setEdit(index.id);
        setTitle(index.title);
        setDesc(index.desc);
        setSalary(index.salary);
        setDate(index.date);
        setNote(index.note);
        setStatus(index.status);
        setAdd(true);
    }

    return (
        <>
            <h1> Welcome Back </h1>

            <button onClick={()=>setAdd(true)}>Add</button>

            {add && (
                <>
                    <form onSubmit={handleSubmit}>
                        <label>Job tilte</label>
                        <input value={title} onChange={(e)=>setTitle(e.target.value)} />

                        <label>Job desc</label>
                        <input value={desc} onChange={(e)=>setDesc(e.target.value)} />

                        <label>Salary</label>
                        <input value={salary} onChange={(e)=>setSalary(e.target.value)} />

                        <label>Deadline</label>
                        <input type="date" value={date} onChange={(e)=>setDate(e.target.value)} />

                        <label>Add note</label>
                        <input value={note} onChange={(e)=>setNote(e.target.value)} />

                        <label>Select Status</label>
                        <select value={status} onChange={(e)=>setStatus(e.target.value)}>
                            <option value='Applied'>Applied</option>
                            <option value='On Progress'>On Progress</option>
                            <option value='Accepted'>Accepted</option>
                            <option value='Rejected'>Rejected</option>
                        </select>

                        <button>Submit</button>

                    </form>
                </>
                
            )}


            <table>
                <thead>
                    <tr>
                        <td>Job Title</td>
                        <td>Description</td>
                        <td>Salary</td>
                        <td>Deadline</td>
                        <td>Note</td>
                        <td>Status</td>
                        <td>Actions</td>
                    </tr>
                </thead>

                <tbody>
                    {submit.map((s)=>
                            <tr key={s.id}>
                                <td>{s.title}</td>
                                <td>{s.desc}</td>
                                <td>{s.salary}</td>
                                <td>{s.date}</td>
                                <td>{s.note}</td>
                                <td>{s.status}</td>
                                <td><button onClick={()=>handleEdit(s)}>Edit</button><button onClick={()=>handleDelete(s.id)}>Delete</button></td>
                            </tr>
                    )}
                </tbody>
            </table>
        </>
    )
}
export default Dashboard;