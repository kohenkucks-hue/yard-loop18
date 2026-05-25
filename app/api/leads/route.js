export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
const DEFAULT_PASSWORD = 'Kohenmichael2!'
function getPassword(){ return process.env.ADMIN_PASSWORD || DEFAULT_PASSWORD }
function hasBlob(){ return !!process.env.BLOB_READ_WRITE_TOKEN }
const LEADS_KEY = 'yard-loop-leads.json'

async function readLeads(){
  try {
    const { list, download } = await import('@vercel/blob')
    const { blobs } = await list({ prefix: LEADS_KEY })
    if(!blobs.length) return []
    const res = await download(blobs[0].url)
    return await res.json()
  } catch { return [] }
}

async function writeLeads(leads){
  const { put } = await import('@vercel/blob')
  const blob = new Blob([JSON.stringify(leads)], { type: 'application/json' })
  await put(LEADS_KEY, blob, { access: 'private', addRandomSuffix: false, allowOverwrite: true })
}

export async function GET(req){
  const pass = req.headers.get('x-admin-password')
  if(pass !== getPassword()) return NextResponse.json({ error:'Wrong password.' },{ status:401 })
  if(!hasBlob()) return NextResponse.json({ leads:[], note:'Vercel Blob not connected.' })
  const leads = await readLeads()
  return NextResponse.json({ leads })
}

export async function DELETE(req){
  const pass = req.headers.get('x-admin-password')
  if(pass !== getPassword()) return NextResponse.json({ error:'Wrong password.' },{ status:401 })
  const { id } = await req.json()
  const leads = await readLeads()
  await writeLeads(leads.filter(l => l.id !== id))
  return NextResponse.json({ ok:true })
}
