import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function Notifications(){
  const [list,setList]=useState([])
  useEffect(()=>{const token=localStorage.getItem('token'); axios.get('/api/notifications',{ headers:{ Authorization:`Bearer ${token}` } }).then(r=>setList(r.data)).catch(()=>{})},[])
  return (
    <div>
      <h1 className="text-2xl mb-4">Notifications</h1>
      <ul>{list.map(n=> <li key={n.id} className="p-2 bg-slate-800 mb-2">{n.title||JSON.stringify(n)}</li>)}</ul>
    </div>
  )
}
