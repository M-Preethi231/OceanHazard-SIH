'use client'
import { useEffect, useState } from 'react'
import { db } from '../lib/firebase'
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore'

export default function LiveReports(){
  const [reports, setReports] = useState([])
  useEffect(()=>{
    const q = query(collection(db,'reports'), orderBy('createdAt','desc'))
    const unsub = onSnapshot(q, snap=>{
      setReports(snap.docs.map(d=>({id:d.id,...d.data()})))
    })
    return ()=>unsub()
  },[])

  return (
    <div className="space-y-2 mt-2">
      {reports.length===0 && <div className="text-sm text-gray-500">No reports yet</div>}
      {reports.map((r:any)=> (
        <div key={r.id} className="p-3 border rounded">
          <div className="flex justify-between items-start">
            <strong>{(r.text||'Untitled').slice(0,80)}</strong>
            <span className="text-xs px-2 py-1 bg-yellow-100 rounded">{r.status||'pending'}</span>
          </div>
          <p className="text-sm text-gray-600 mt-1">{r.image ? <img src={r.image} style={{width:120}}/> : null}</p>
        </div>
      ))}
    </div>
  )
}
