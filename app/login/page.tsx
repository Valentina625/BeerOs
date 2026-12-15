'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
export default function LoginPage() {
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [error,setError]=useState(''); const [busy,setBusy]=useState(false); const router=useRouter()
  async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setError('');const supabase=createClient();const {error}=await supabase.auth.signInWithPassword({email,password});setBusy(false);if(error){setError('No se pudo iniciar sesión. Revisá el correo y la contraseña.');return}router.replace('/dashboard');router.refresh()}
  return <main className="login-wrap"><form className="login-card" onSubmit={submit}><div className="brand-mark">🍺</div><div className="eyebrow">BEER PARA VIVIR</div><h1>BEER OS</h1><p className="muted">Sistema integral de gestión</p><label>Correo electrónico<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="tu correo" /></label><label>Contraseña<input type="password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Tu contraseña" /></label>{error&&<p className="error">{error}</p>}<button disabled={busy}>{busy?'Ingresando…':'Ingresar'}</button><small>Acceso privado · Administradora</small></form></main>
}
