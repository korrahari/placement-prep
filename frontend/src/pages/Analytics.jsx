import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function Analytics(){
  const [data,setData]=useState(null)
  useEffect(()=>{const token=localStorage.getItem('token'); axios.get('/api/analytics/progress',{ headers:{ Authorization:`Bearer ${token}` } }).then(r=>setData(r.data)).catch(()=>{} )},[])
  return (
    <div>
      <h1 className="text-2xl mb-4">Progress Analytics</h1>
      {data ? <pre className="bg-slate-800 p-4 rounded">{JSON.stringify(data,null,2)}</pre> : <p>Loading...</p>}
    </div>
  )
}
