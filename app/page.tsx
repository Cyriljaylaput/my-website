"use client";
import Image from "next/image";
import { useState } from "react";

export default function SquarespaceLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div style={{ 
      fontFamily: "Inter, sans-serif", 
      padding: "20px 40px", 
      minHeight: "100vh", 
      display: "flex", 
      flexDirection: "column",
      backgroundColor: "white"
    }}>
      {/* 1. Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
        <Image src="/squarespace-logo.png" alt="Squarespace" width={40} height={40} style={{ objectFit: "contain" }} />
        <div style={{ fontSize: "11px", letterSpacing: "1px", cursor: "pointer", fontWeight: "600" }}>CREATE ACCOUNT</div>
      </div>

      {/* 2. Main Container */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
        <h1 style={{ fontSize: "22px", marginBottom: "40px", fontWeight: "600" }}>Log into Squarespace</h1>

        {/* Responsive Wrapper: Changes from Row to Column on small screens */}
        <div className="login-container" style={{ 
          display: "flex", 
          flexWrap: "wrap", // Allows items to drop to the next line
          justifyContent: "center",
          gap: "40px", 
          maxWidth: "900px",
          width: "100%"
        }}>
          
          {/* Left Side: Form */}
          <div style={{ width: "100%", maxWidth: "320px" }}>
            <div style={{ marginBottom: "25px" }}>
              <label style={{ display: "block", fontSize: "10px", fontWeight: "bold", marginBottom: "8px", color: "#666" }}>EMAIL ADDRESS</label>
              <input type="email" style={{ width: "100%", paddingBottom: "10px", border: "none", borderBottom: "1px solid #ccc", outline: "none" }} value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div style={{ marginBottom: "35px" }}>
              <label style={{ display: "block", fontSize: "10px", fontWeight: "bold", marginBottom: "8px", color: "#666" }}>PASSWORD</label>
              <input type="password" style={{ width: "100%", paddingBottom: "10px", border: "none", borderBottom: "1px solid #ccc", outline: "none" }} value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <button style={{ width: "100%", padding: "16px", backgroundColor: "#1a1a1a", border: "none", color: "white", fontWeight: "bold", cursor: "pointer" }}>LOG IN</button>
          </div>

          {/* 3. Divider (Responsive) */}
          <div className="divider" style={{ display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <span style={{ backgroundColor: "white", padding: "10px", fontSize: "10px", color: "#999", fontWeight: "bold", zIndex: 1 }}>OR</span>
          </div>

          {/* Right Side: Socials */}
          <div style={{ width: "100%", maxWidth: "320px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <SocialButton iconPath="/gmail-logo.png" text="Continue with Google" />
            <SocialButton iconPath="/apple-logo.png" text="Continue with Apple" />
            <SocialButton iconPath="/facebook-logo.png" text="Continue with Facebook" />
          </div>
        </div>

        <div style={{ marginTop: "45px", fontSize: "13px", fontWeight: "bold", cursor: "pointer" }}>CAN'T LOG IN?</div>
      </div>

      {/* Responsive Styles */}
      <style jsx>{`
        .login-container { flex-direction: row; }
        .divider { width: 1px; border-left: 1px solid #eee; }
        
        @media (max-width: 768px) {
          .login-container { flex-direction: column; align-items: center; gap: 20px; }
          .divider { width: 100%; border-left: none; border-top: 1px solid #eee; height: 1px; margin: 10px 0; }
          .divider span { top: -11px; position: absolute; }
        }
      `}</style>
    </div>
  );
}

function SocialButton({ iconPath, text }: { iconPath: string, text: string }) {
  return (
    <button style={{ display: "flex", alignItems: "center", padding: "14px", border: "1px solid #000", backgroundColor: "white", cursor: "pointer", width: "100%" }}>
      <div style={{ width: "24px", height: "24px", marginRight: "12px", display: "flex", alignItems: "center" }}>
        <Image src={iconPath} alt={text} width={20} height={20} style={{ objectFit: "contain" }} />
      </div>
      <span style={{ flex: 1, fontSize: "13px", fontWeight: "600", textAlign: "left" }}>{text}</span>
    </button>
  );
}