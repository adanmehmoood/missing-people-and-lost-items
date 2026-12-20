'use client';
import {useState,type FormEvent} from 'react';
import Link from 'next/link';
import {browserSupabase} from '@/lib/supabase/browser';
export function LoginForm({connected,initialSignup=false,staff=false,staffDestination='/admin/home'}:{connected:boolean;initialSignup?:boolean;staff?:boolean;staffDestination?:'/admin/home'|'/admin/collections'}){
 const [busy,setBusy]=useState(false),[message,setMessage]=useState('');const signup=initialSignup;
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(!connected)return;setBusy(true);setMessage('');
  const form=new FormData(e.currentTarget),email=String(form.get('email')).trim(),password=String(form.get('password'));
  try{
   const db=browserSupabase();
   const {data,error}=signup?await db.auth.signUp({email,password}):await db.auth.signInWithPassword({email,password});
   if(error){setMessage(error.code==='invalid_credentials'?'Email or password is incorrect. Use the account you registered with, or choose “Forgot your password?”.':error.code==='email_not_confirmed'?'Sign-in is not active for this account yet. Please contact FindBack support.':error.message);return;}
   if(data.session){
    if(staff){const {data:staffRole,error:roleError}=await db.rpc('my_role');if(roleError){setMessage('Your password was accepted, but staff permissions could not be checked. Please retry.');return;}const allowed=staffDestination==='/admin/collections'?['owner','admin']:['owner','admin','moderator'];if(!allowed.includes(staffRole)){setMessage(staffDestination==='/admin/collections'?'Collection network requires an owner or admin account. Use your superadmin email and password.':'Your password was accepted, but staff access is not activated for this account. Contact a FindBack owner.');return;}}
    location.assign(staff?staffDestination:'/user');return;
   }
   // Never treat a signup response without a real session as successful sign-in.
   setMessage('Sign-in is not active for this account yet. Please contact FindBack support.');
  }catch{setMessage('Authentication could not be reached. Please retry.');}finally{setBusy(false)}
 }
 return <form className="panel form-stack" onSubmit={submit}><div className="eyebrow">EMAIL & PASSWORD</div><h2>{staff?'Staff sign in':signup?'Create your user account.':'User sign in'}</h2>{!connected&&<div className="notice">Account actions are disabled in this preview. Real signup and staff sign-in require the configured live runtime.</div>}<label>Email<input name="email" type="email" required autoComplete="email" maxLength={254}/></label><label>Password<input name="password" type="password" minLength={signup?12:1} required autoComplete={signup?'new-password':'current-password'}/>{signup&&<small>At least 12 characters.</small>}</label>{message&&<div className="notice" role="status">{message}</div>}<button className="button dark" disabled={busy||!connected}>{busy?'Please wait…':signup?'Create account':'Sign in'} ↗</button>{!staff&&<Link className="plain-link" href={signup?'/login':'/signup'}>{signup?'Already have an account? Sign in':'New here? Create an account'}</Link>}<Link className="plain-link" href="/reset-password">Forgot your password?</Link><p className="fine">{staff?'Use your registered account password. Staff access is activated separately by an owner.':'Staff accounts are invite-only. Signup never grants staff access.'}</p></form>
}
