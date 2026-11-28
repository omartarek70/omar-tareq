"use client";
import { useState, FormEvent } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ToastProvider";
import { useSettings } from "@/context/SettingsContext";
import { RegisterData } from "@/types";
const API = "https://ecommerce.routemisr.com/api/v1";

export default function RegisterPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const { t, lang } = useSettings();
  const [form,setForm]=useState<RegisterData>({name:"",email:"",password:"",rePassword:"",phone:""});
  const [errors,setErrors]=useState<Partial<RegisterData>>({});
  const [loading,setLoading]=useState(false);
  const [showPass,setShowPass]=useState(false);

  function validate(){
    const e:Partial<RegisterData>={};
    if(!form.name||form.name.length<3) e.name=t("Min 3 characters");
    if(!form.email||!/\S+@\S+\.\S+/.test(form.email)) e.email=t("Valid email required");
    if(!form.password||form.password.length<6) e.password=t("Min 6 characters");
    if(form.password!==form.rePassword) e.rePassword=t("Passwords don't match");
    if(!form.phone||!/^01[0125][0-9]{8}$/.test(form.phone)) e.phone=t("Valid Egyptian phone required");
    setErrors(e); return !Object.keys(e).length;
  }

  async function handleSubmit(e:FormEvent){
    e.preventDefault(); if(!validate()) return;
    setLoading(true);
    try {
      const res=await fetch(`${API}/auth/signup`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
      const data=await res.json();
      if(data.message==="success"){showToast(t("Account created! Sign in now"));router.push("/login");}
      else showToast(data.errors?.msg||data.message||t("Registration failed"),"error");
    } catch {showToast(t("Network error"),"error");}
    finally{setLoading(false);}
  }

  const strength=[form.password.length>=6,/[A-Z]/.test(form.password),/[0-9]/.test(form.password),/[^a-zA-Z0-9]/.test(form.password)].filter(Boolean).length;
  const strengthColors=["","#ef4444","#f59e0b","#c9a227","#5a1224"];

  return (
    <>
      <style>{`
        .auth-wrap{min-height:100vh;display:grid;grid-template-columns:1fr 1fr;}
        .auth-left{background:linear-gradient(160deg,#6e1a2f,#26060f);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:60px;position:relative;overflow:hidden;}
        .auth-left-blob{position:absolute;border-radius:50%;opacity:0.12;animation:borderDance 10s ease-in-out infinite;}
        .auth-brand{font-family:var(--font-display);font-size:3rem;font-weight:700;color:#fff;font-style:italic;margin-bottom:12px;}
        .auth-brand-sub{color:rgba(255,255,255,0.65);font-size:1rem;max-width:320px;text-align:center;line-height:1.7;font-weight:500;}
        .auth-steps{display:flex;flex-direction:column;gap:16px;margin-top:40px;width:100%;max-width:280px;}
        .auth-step{display:flex;align-items:center;gap:14px;color:#fff;font-size:0.88rem;font-weight:600;}
        .step-num{width:30px;height:30px;background:rgba(255,255,255,0.2);border:1px solid rgba(201,169,110,.5);border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:var(--font-display);font-weight:700;flex-shrink:0;color:#f3e6c8;}
        .auth-right{background:var(--bg2);display:flex;align-items:center;justify-content:center;padding:50px 40px;}
        .auth-form-box{width:100%;max-width:430px;animation:fadeUp 0.5s ease both;}
        .auth-title{font-family:var(--font-display);font-size:2.2rem;font-weight:700;color:var(--text);margin-bottom:6px;font-style:italic;}
        .auth-sub{color:var(--muted);font-size:0.9rem;font-weight:500;margin-bottom:30px;}
        .fields-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
        .field-full{grid-column:1/-1;}
        .field-lbl{display:block;font-size:0.83rem;font-weight:700;color:var(--text2);margin-bottom:6px;}
        .pass-wrap{position:relative;}
        .pass-wrap .input-base{padding-right:46px;}
        .eye-btn{position:absolute;right:14px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--muted);cursor:pointer;font-size:0.95rem;padding:4px;transition:color 0.2s;display:flex;}
        .eye-btn:hover{color:var(--g600);}
        .strength-bar{display:flex;gap:4px;margin-top:8px;}
        .s-seg{flex:1;height:3px;border-radius:2px;background:var(--border);transition:background 0.3s;}
        .auth-terms{text-align:center;color:var(--muted);font-size:0.76rem;margin-top:14px;line-height:1.6;}
        .auth-terms a{color:var(--g600);text-decoration:none;font-weight:700;}
        .auth-switch{text-align:center;margin-top:18px;color:var(--muted);font-size:0.88rem;font-weight:500;}
        .auth-switch a{color:var(--g600);font-weight:700;text-decoration:none;}
        @media(max-width:768px){.auth-wrap{grid-template-columns:1fr;}.auth-left{display:none;}.fields-grid{grid-template-columns:1fr;}.auth-right{padding:40px 20px;}}
      `}</style>

      <div className="auth-wrap">
        <div className="auth-left">
          <div className="auth-left-blob" style={{width:380,height:380,background:"rgba(255,255,255,0.1)",top:-80,right:-80}}/>
          <div className="auth-left-blob" style={{width:220,height:220,background:"rgba(255,255,255,0.08)",bottom:-40,left:-50,animationDelay:"4s"}}/>
          <div className="auth-brand">FreshCart</div>
          <p className="auth-brand-sub">{t("Join thousands of happy shoppers getting their favorites delivered daily.")}</p>
          <div className="auth-steps">
            {["Create your account","Browse products","Get it delivered fast"].map((s,n)=>(
              <div className="auth-step" key={s}><span className="step-num">{n+1}</span>{t(s)}</div>
            ))}
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-form-box">
            <h1 className="auth-title">{t("Create account")}</h1>
            <p className="auth-sub">{t("Start your shopping journey today")}</p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="fields-grid">
                <div className="field-full">
                  <label className="field-lbl">{t("Full Name")}</label>
                  <input className={`input-base ${errors.name?"error":""}`} type="text" placeholder={lang==="ar"?"أحمد محمد":"Ahmed Mohamed"} value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/>
                  {errors.name&&<div className="field-error">{errors.name}</div>}
                </div>
                <div className="field-full">
                  <label className="field-lbl">{t("Email")}</label>
                  <input dir="ltr" className={`input-base ${errors.email?"error":""}`} type="email" placeholder="you@example.com" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))}/>
                  {errors.email&&<div className="field-error">{errors.email}</div>}
                </div>
                <div className="field-full">
                  <label className="field-lbl">{t("Phone Number")}</label>
                  <input dir="ltr" className={`input-base ${errors.phone?"error":""}`} type="tel" placeholder="01012345678" value={form.phone} onChange={e=>setForm(f=>({...f,phone:e.target.value}))}/>
                  {errors.phone&&<div className="field-error">{errors.phone}</div>}
                </div>
                <div>
                  <label className="field-lbl">{t("Password")}</label>
                  <div className="pass-wrap">
                    <input className={`input-base ${errors.password?"error":""}`} type={showPass?"text":"password"} placeholder={t("Min 6 chars")} value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))}/>
                    <button type="button" className="eye-btn" onClick={()=>setShowPass(s=>!s)} aria-label="show password">{showPass?<EyeOff size={16}/>:<Eye size={16}/>}</button>
                  </div>
                  {form.password&&<div className="strength-bar">{[1,2,3,4].map(i=><div key={i} className="s-seg" style={{background:i<=strength?strengthColors[strength]:undefined}}/>)}</div>}
                  {errors.password&&<div className="field-error">{errors.password}</div>}
                </div>
                <div>
                  <label className="field-lbl">{t("Confirm Password")}</label>
                  <input className={`input-base ${errors.rePassword?"error":""}`} type="password" placeholder={t("Repeat")} value={form.rePassword} onChange={e=>setForm(f=>({...f,rePassword:e.target.value}))}/>
                  {errors.rePassword&&<div className="field-error">{errors.rePassword}</div>}
                </div>
              </div>
              <button type="submit" className="btn-primary" disabled={loading} style={{marginTop:20,width:"100%"}}>
                {loading?<><span className="spinner-white"/>{t("Creating…")}</>:<>{t("Create Account →")}</>}
              </button>
            </form>

            <p className="auth-terms">{t("By signing up you agree to our")} <a href="#">{t("Terms")}</a> {t("and")} <a href="#">{t("Privacy")}</a></p>
            <div className="auth-switch">{t("Already have an account?")} <Link href="/login">{t("Sign in →")}</Link></div>
          </div>
        </div>
      </div>
    </>
  );
}
