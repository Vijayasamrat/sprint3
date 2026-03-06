// BookEasy.jsx — Full Booking App (Single File)
// Pages: Login → Register → Home → Cab / Restaurant / Hotel Booking → Admin Panel
// No router needed: internal state navigation

import { useState, useEffect, useCallback } from "react";

/* ═══════════════════════════════════════════════
   GLOBAL STYLES
═══════════════════════════════════════════════ */
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

:root{
  --bg:#08090d;
  --bg2:#0e1018;
  --card:#13151f;
  --card2:#191c28;
  --border:rgba(255,255,255,0.07);
  --border2:rgba(255,255,255,0.13);

  --blue:#5b8ff9;
  --blue-d:rgba(91,143,249,0.14);
  --teal:#38d9c0;
  --teal-d:rgba(56,217,192,0.13);
  --orange:#ff8c42;
  --orange-d:rgba(255,140,66,0.13);
  --red:#ff5c5c;
  --red-d:rgba(255,92,92,0.12);
  --green:#3ecf7a;
  --green-d:rgba(62,207,122,0.12);
  --yellow:#ffc14d;
  --yellow-d:rgba(255,193,77,0.12);
  --purple:#a78bfa;
  --purple-d:rgba(167,139,250,0.13);

  --text:#eef0f8;
  --text2:#8890aa;
  --text3:#454c64;
  --font:'DM Sans',sans-serif;
  --head:'Syne',sans-serif;
  --mono:'JetBrains Mono',monospace;
  --r:12px;
  --r2:18px;
}

body{font-family:var(--font);background:var(--bg);color:var(--text);min-height:100vh}
input,textarea,select{font-family:var(--font)}
a{color:inherit;text-decoration:none}

/* scrollbar */
::-webkit-scrollbar{width:5px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:var(--border2);border-radius:10px}

/* ── ANIMATIONS ── */
@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
@keyframes slideRight{from{transform:translateX(-24px);opacity:0}to{transform:translateX(0);opacity:1}}
@keyframes glow{0%,100%{box-shadow:0 0 20px rgba(91,143,249,.15)}50%{box-shadow:0 0 40px rgba(91,143,249,.3)}}

.anim-fadeUp{animation:fadeUp .4s ease both}
.anim-fadeIn{animation:fadeIn .35s ease both}

/* ── BUTTONS ── */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:10px 20px;border-radius:9px;font-size:13.5px;font-weight:600;font-family:var(--font);cursor:pointer;border:none;transition:all .18s;white-space:nowrap;letter-spacing:.01em}
.btn-primary{background:var(--blue);color:#fff}
.btn-primary:hover{background:#4a7de8;transform:translateY(-1px);box-shadow:0 6px 24px rgba(91,143,249,.35)}
.btn-teal{background:var(--teal);color:#06100e}
.btn-teal:hover{background:#2ec8b0;transform:translateY(-1px)}
.btn-ghost{background:transparent;color:var(--text2);border:1px solid var(--border2)}
.btn-ghost:hover{background:var(--card2);color:var(--text)}
.btn-red{background:var(--red-d);color:var(--red);border:1px solid rgba(255,92,92,.2)}
.btn-red:hover{background:var(--red);color:#fff}
.btn-sm{padding:6px 13px;font-size:12px;border-radius:7px}
.btn-lg{padding:13px 32px;font-size:15px;border-radius:11px}
.btn-block{width:100%;justify-content:center}
.btn:disabled{opacity:.45;cursor:not-allowed;transform:none!important}

/* ── FORM ELEMENTS ── */
.fgroup{display:flex;flex-direction:column;gap:6px;margin-bottom:18px}
.fgroup label{font-size:12px;font-weight:600;color:var(--text2);text-transform:uppercase;letter-spacing:.07em}
.finput{background:var(--card2);border:1.5px solid var(--border);border-radius:9px;padding:11px 14px;color:var(--text);font-size:14px;transition:border .18s,box-shadow .18s;outline:none;width:100%}
.finput:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(91,143,249,.12)}
.finput::placeholder{color:var(--text3)}
.frow{display:grid;grid-template-columns:1fr 1fr;gap:14px}

/* ── CARDS ── */
.card{background:var(--card);border:1px solid var(--border);border-radius:var(--r2)}
.card-hover{transition:all .22s;cursor:pointer}
.card-hover:hover{transform:translateY(-3px);box-shadow:0 16px 48px rgba(0,0,0,.5);border-color:var(--border2)}

/* ── BADGES ── */
.badge{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:20px;font-size:11px;font-weight:700;letter-spacing:.02em}
.badge-green{background:var(--green-d);color:var(--green)}
.badge-yellow{background:var(--yellow-d);color:var(--yellow)}
.badge-red{background:var(--red-d);color:var(--red)}
.badge-blue{background:var(--blue-d);color:var(--blue)}
.badge-orange{background:var(--orange-d);color:var(--orange)}
.badge-purple{background:var(--purple-d);color:var(--purple)}

/* ── MODAL ── */
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.75);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;z-index:1000;padding:20px;animation:fadeIn .2s ease}
.modal-box{background:var(--card);border:1px solid var(--border2);border-radius:20px;padding:30px;width:100%;max-width:520px;max-height:90vh;overflow-y:auto;animation:fadeUp .3s ease}
.modal-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:24px}
.modal-title{font-family:var(--head);font-size:20px;font-weight:700}
.modal-close{width:32px;height:32px;border-radius:50%;background:var(--card2);border:1px solid var(--border);color:var(--text2);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:16px;transition:all .15s}
.modal-close:hover{background:var(--red-d);color:var(--red)}

/* ── TOAST ── */
.toast-wrap{position:fixed;top:22px;right:22px;z-index:2000;display:flex;flex-direction:column;gap:10px}
.toast{background:var(--card2);border:1px solid var(--border2);border-radius:11px;padding:13px 18px;font-size:13.5px;font-weight:500;display:flex;align-items:center;gap:10px;min-width:260px;box-shadow:0 8px 32px rgba(0,0,0,.4);animation:slideRight .3s ease}
.toast-success{border-left:3px solid var(--green)}
.toast-error{border-left:3px solid var(--red)}
.toast-info{border-left:3px solid var(--blue)}

/* ── NAV ── */
.topnav{position:sticky;top:0;z-index:100;background:rgba(8,9,13,.88);backdrop-filter:blur(14px);border-bottom:1px solid var(--border);height:60px;display:flex;align-items:center;padding:0 28px;gap:16px}
.nav-logo{font-family:var(--head);font-size:20px;font-weight:800;color:var(--text);cursor:pointer;display:flex;align-items:center;gap:8px}
.nav-logo-dot{width:8px;height:8px;border-radius:50%;background:var(--teal)}
.nav-links{display:flex;gap:4px;margin-left:28px}
.nav-link{padding:7px 13px;border-radius:8px;font-size:13.5px;font-weight:500;color:var(--text2);cursor:pointer;transition:all .15s;border:none;background:transparent}
.nav-link:hover,.nav-link.active{background:var(--card2);color:var(--text)}
.nav-link.active{color:var(--blue);font-weight:600}
.nav-right{margin-left:auto;display:flex;align-items:center;gap:10px}
.nav-avatar{width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,var(--blue),var(--purple));display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;cursor:pointer}

/* ─────────────────────────────────────────────
   AUTH PAGES
───────────────────────────────────────────── */
.auth-wrap{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;position:relative;overflow:hidden}
.auth-bg{position:absolute;inset:0;z-index:0}
.auth-orb{position:absolute;border-radius:50%;filter:blur(80px);opacity:.18}
.auth-orb-1{width:500px;height:500px;background:var(--blue);top:-200px;left:-150px}
.auth-orb-2{width:400px;height:400px;background:var(--teal);bottom:-150px;right:-120px}
.auth-orb-3{width:300px;height:300px;background:var(--purple);top:50%;left:50%;transform:translate(-50%,-50%)}
.auth-card{position:relative;z-index:1;width:100%;max-width:440px;background:rgba(19,21,31,.92);border:1px solid var(--border2);border-radius:22px;padding:38px 36px;backdrop-filter:blur(20px);box-shadow:0 32px 80px rgba(0,0,0,.6)}
.auth-logo{font-family:var(--head);font-size:26px;font-weight:800;margin-bottom:4px;display:flex;align-items:center;gap:8px}
.auth-tagline{font-size:13px;color:var(--text2);margin-bottom:30px}
.auth-title{font-family:var(--head);font-size:22px;font-weight:700;margin-bottom:6px}
.auth-sub{font-size:13px;color:var(--text2);margin-bottom:28px}
.auth-divider{display:flex;align-items:center;gap:12px;margin:22px 0;color:var(--text3);font-size:12px}
.auth-divider::before,.auth-divider::after{content:'';flex:1;height:1px;background:var(--border)}
.auth-switch{text-align:center;font-size:13px;color:var(--text2);margin-top:22px}
.auth-switch span{color:var(--blue);cursor:pointer;font-weight:600}
.auth-switch span:hover{text-decoration:underline}
.social-btn{width:100%;display:flex;align-items:center;justify-content:center;gap:10px;padding:11px;border-radius:9px;background:var(--card2);border:1px solid var(--border2);color:var(--text);font-size:13.5px;font-weight:500;cursor:pointer;transition:all .18s;margin-bottom:8px}
.social-btn:hover{border-color:var(--border2);background:var(--bg2);transform:translateY(-1px)}

/* ─────────────────────────────────────────────
   HOME / HERO
───────────────────────────────────────────── */
.hero{padding:72px 28px 56px;text-align:center;max-width:780px;margin:0 auto}
.hero-tag{display:inline-flex;align-items:center;gap:7px;background:var(--teal-d);color:var(--teal);padding:5px 14px;border-radius:20px;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;margin-bottom:22px;border:1px solid rgba(56,217,192,.2)}
.hero-h1{font-family:var(--head);font-size:clamp(36px,6vw,64px);font-weight:800;line-height:1.1;margin-bottom:18px;letter-spacing:-.03em}
.hero-h1 .accent{background:linear-gradient(90deg,var(--blue),var(--teal));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.hero-p{font-size:17px;color:var(--text2);line-height:1.7;margin-bottom:36px;max-width:560px;margin-left:auto;margin-right:auto}
.hero-btns{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap}
.hero-stats{display:flex;justify-content:center;gap:40px;margin-top:52px;padding-top:36px;border-top:1px solid var(--border);flex-wrap:wrap}
.hstat-val{font-family:var(--head);font-size:28px;font-weight:800;color:var(--text)}
.hstat-lbl{font-size:12px;color:var(--text2);margin-top:3px}

/* SERVICE CARDS */
.services{padding:0 28px 72px;max-width:1100px;margin:0 auto}
.sec-title{font-family:var(--head);font-size:13px;font-weight:700;color:var(--text3);letter-spacing:.1em;text-transform:uppercase;margin-bottom:10px}
.sec-h2{font-family:var(--head);font-size:clamp(24px,4vw,36px);font-weight:800;margin-bottom:34px;letter-spacing:-.02em}
.service-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px}
.svc-card{padding:28px;border-radius:20px;position:relative;overflow:hidden;cursor:pointer}
.svc-icon{width:52px;height:52px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:22px;margin-bottom:18px}
.svc-name{font-family:var(--head);font-size:20px;font-weight:700;margin-bottom:8px}
.svc-desc{font-size:13.5px;color:var(--text2);line-height:1.6;margin-bottom:18px}
.svc-arrow{font-size:18px;transition:transform .2s}
.svc-card:hover .svc-arrow{transform:translateX(5px)}
.svc-pill{font-size:11px;font-weight:700;padding:3px 10px;border-radius:20px;display:inline-block;margin-bottom:14px}

/* QUICK SEARCH */
.qsearch{background:var(--card);border:1px solid var(--border2);border-radius:20px;padding:28px;margin:0 28px 56px;max-width:1044px;margin-left:auto;margin-right:auto}
.qs-tabs{display:flex;gap:6px;margin-bottom:22px;flex-wrap:wrap}
.qs-tab{padding:8px 16px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s;border:none;background:transparent;color:var(--text2);display:flex;align-items:center;gap:6px}
.qs-tab.on{background:var(--blue-d);color:var(--blue)}
.qs-form{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;align-items:end}

/* ─────────────────────────────────────────────
   BOOKING PAGES
───────────────────────────────────────────── */
.booking-wrap{max-width:900px;margin:0 auto;padding:36px 24px 72px}
.booking-hero{background:var(--card);border:1px solid var(--border);border-radius:22px;padding:32px;margin-bottom:28px;position:relative;overflow:hidden}
.booking-hero-bg{position:absolute;right:-40px;top:-40px;font-size:160px;opacity:.04;line-height:1}
.bh-tag{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin-bottom:8px}
.bh-title{font-family:var(--head);font-size:28px;font-weight:800;margin-bottom:6px;letter-spacing:-.02em}
.bh-sub{font-size:14px;color:var(--text2)}

.booking-form{background:var(--card);border:1px solid var(--border);border-radius:20px;padding:28px;margin-bottom:22px}
.bf-title{font-family:var(--head);font-size:16px;font-weight:700;margin-bottom:20px;display:flex;align-items:center;gap:8px}
.bf-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
@media(max-width:600px){.bf-grid{grid-template-columns:1fr}.frow{grid-template-columns:1fr}}

.result-card{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:20px;display:flex;align-items:center;gap:18px;margin-bottom:12px;transition:all .2s;cursor:pointer}
.result-card:hover{border-color:var(--blue);background:var(--card2);transform:translateX(3px)}
.rc-img{width:72px;height:72px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:28px;flex-shrink:0}
.rc-name{font-family:var(--head);font-size:16px;font-weight:700;margin-bottom:3px}
.rc-meta{font-size:12.5px;color:var(--text2);margin-bottom:7px}
.rc-tags{display:flex;gap:6px;flex-wrap:wrap}
.rc-price{margin-left:auto;text-align:right;flex-shrink:0}
.rc-price-val{font-family:var(--head);font-size:22px;font-weight:800;color:var(--blue)}
.rc-price-lbl{font-size:11px;color:var(--text2)}

/* ─────────────────────────────────────────────
   ADMIN PANEL (from your original code, enhanced)
───────────────────────────────────────────── */
.ap{display:flex;height:100vh;overflow:hidden}
.sb{width:228px;background:var(--bg2);border-right:1px solid var(--border);display:flex;flex-direction:column;transition:width .22s ease;flex-shrink:0;overflow:hidden}
.sb.col{width:62px}
.sb-logo{display:flex;align-items:center;gap:10px;padding:20px 16px 8px;cursor:pointer}
.sb-logo-ico{width:34px;height:34px;border-radius:9px;background:linear-gradient(135deg,var(--blue),var(--purple));display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0}
.sb-logo-txt{font-family:var(--head);font-size:17px;font-weight:800;white-space:nowrap}
.sb-tag{font-size:8px;font-weight:700;letter-spacing:2px;color:var(--orange);background:var(--orange-d);padding:3px 8px;border-radius:4px;margin:0 14px 14px;display:inline-block}
.sb-nav{flex:1;overflow-y:auto;padding:4px 8px}
.ni{display:flex;align-items:center;gap:11px;padding:10px;border-radius:8px;border:none;background:transparent;color:var(--text2);font-family:var(--font);font-size:13px;font-weight:500;cursor:pointer;transition:all .16s;width:100%;text-align:left;position:relative;white-space:nowrap}
.ni:hover{background:var(--card);color:var(--text)}
.ni.on{background:var(--blue-d);color:var(--blue);font-weight:700}
.ni.on::before{content:'';position:absolute;left:0;top:22%;bottom:22%;width:3px;background:var(--blue);border-radius:0 3px 3px 0}
.ni-ico{font-size:17px;flex-shrink:0;width:22px;text-align:center}
.ni-label{flex:1}
.ni-badge{background:var(--red);color:#fff;font-size:10px;font-weight:700;padding:1px 6px;border-radius:10px}
.ni-count{font-size:10px;color:var(--text3);font-family:var(--mono)}
.sb-div{height:1px;background:var(--border);margin:6px 10px}
.sb-sec{font-size:9px;font-weight:700;letter-spacing:2px;color:var(--text3);padding:10px 10px 4px;text-transform:uppercase}
.sb-foot{padding:12px 10px 16px;border-top:1px solid var(--border)}
.sb-user{display:flex;align-items:center;gap:10px;padding:8px 6px;border-radius:8px}
.ava{width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,var(--blue),var(--purple));display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;color:#fff;flex-shrink:0}
.ap-main{flex:1;display:flex;flex-direction:column;overflow:hidden;min-width:0}
.topbar-admin{display:flex;align-items:center;gap:14px;background:var(--bg2);border-bottom:1px solid var(--border);padding:0 24px;height:58px;flex-shrink:0}
.tog-btn{width:32px;height:32px;border-radius:7px;background:var(--card);border:1px solid var(--border);color:var(--text2);display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:12px;transition:all .15s;flex-shrink:0}
.tog-btn:hover{background:var(--card2);color:var(--text)}
.bc{display:flex;align-items:center;gap:7px;font-size:13px;color:var(--text2)}
.bc-cur{color:var(--text);font-weight:700}
.bc-sep{color:var(--text3)}
.t-search-admin{display:flex;align-items:center;gap:8px;background:var(--card);border:1px solid var(--border);border-radius:8px;padding:7px 14px;margin-left:auto}
.t-search-admin input{background:transparent;border:none;outline:none;color:var(--text);font-family:var(--font);font-size:13px;width:180px}
.t-search-admin input::placeholder{color:var(--text3)}
.content-admin{flex:1;overflow-y:auto;padding:28px;scrollbar-width:thin}

/* admin stats */
.sg{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:22px}
@media(max-width:900px){.sg{grid-template-columns:repeat(2,1fr)}}
.sc{background:var(--card);border:1px solid var(--border);border-radius:var(--r);padding:18px;display:flex;align-items:center;gap:14px;transition:all .2s}
.sc:hover{transform:translateY(-2px);box-shadow:0 8px 28px rgba(0,0,0,.4)}
.sc-ico{width:46px;height:46px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0}
.sc-val{font-size:24px;font-weight:800;font-family:var(--mono);line-height:1}
.sc-lbl{font-size:11.5px;color:var(--text2);margin-top:4px}
.sc-ch{font-size:11px;font-weight:700;margin-top:5px}

/* admin table */
.tw{background:var(--card);border:1px solid var(--border);border-radius:var(--r);overflow:hidden;margin-bottom:22px}
.th{display:flex;align-items:center;justify-content:space-between;padding:15px 18px;border-bottom:1px solid var(--border);flex-wrap:wrap;gap:10px}
table.t{width:100%;border-collapse:collapse}
.t th{text-align:left;font-size:10.5px;font-weight:700;color:var(--text3);text-transform:uppercase;letter-spacing:1px;padding:10px 14px;border-bottom:1px solid var(--border);background:rgba(255,255,255,.02)}
.t td{padding:13px 14px;font-size:13px;border-bottom:1px solid var(--border)}
.t tr:last-child td{border-bottom:none}
.t tr:hover td{background:rgba(255,255,255,.02)}
.ptitle{font-family:var(--head);font-size:21px;font-weight:800;margin-bottom:22px;display:flex;align-items:center;gap:10px}

/* ── FOOTER ── */
.footer{border-top:1px solid var(--border);padding:40px 28px;text-align:center;color:var(--text3);font-size:13px}
.footer strong{color:var(--text2)}
`;

/* ═══════════════════════════════════════════════
   MOCK DATA
═══════════════════════════════════════════════ */
const HOTELS = [
  { id:1, name:"The Grand Azure", location:"Mumbai, India", rating:4.8, price:4200, tags:["Pool","Spa","WiFi"], img:"🏨", category:"Luxury" },
  { id:2, name:"Comfort Inn Deluxe", location:"Delhi, India", rating:4.3, price:2100, tags:["WiFi","Breakfast"], img:"🏩", category:"Business" },
  { id:3, name:"Seaside Boutique", location:"Goa, India", rating:4.6, price:3400, tags:["Beachfront","Bar"], img:"🌴", category:"Resort" },
  { id:4, name:"Mountain Retreat", location:"Shimla, India", rating:4.5, price:2800, tags:["View","Fireplace"], img:"⛰️", category:"Nature" },
];
const RESTAURANTS = [
  { id:1, name:"Spice Garden", cuisine:"North Indian", location:"Mumbai", rating:4.7, price:800, tags:["Veg","AC"], img:"🍛", timing:"11 AM – 11 PM" },
  { id:2, name:"The Italian Corner", cuisine:"Italian", location:"Delhi", rating:4.5, price:1200, tags:["Wine","Pasta"], img:"🍝", timing:"12 PM – 10 PM" },
  { id:3, name:"Coastal Bites", cuisine:"Seafood", location:"Chennai", rating:4.4, price:950, tags:["Fresh","Outdoor"], img:"🦞", timing:"1 PM – 11 PM" },
  { id:4, name:"Dragon House", cuisine:"Chinese", location:"Bangalore", rating:4.3, price:700, tags:["Quick","Noodles"], img:"🥢", timing:"11 AM – 10 PM" },
];
const CABS = [
  { id:1, name:"Mini", desc:"Hatchback • 4 seats", rating:4.6, price:12, per:"km", img:"🚗", eta:"3 min", features:["AC","Music"] },
  { id:2, name:"Sedan", desc:"Comfortable • 4 seats", rating:4.7, price:16, per:"km", img:"🚙", eta:"5 min", features:["AC","USB","Water"] },
  { id:3, name:"SUV Prime", desc:"Spacious • 6 seats", rating:4.8, price:24, per:"km", img:"🚐", eta:"7 min", features:["AC","Luggage","WiFi"] },
  { id:4, name:"Auto", desc:"Rickshaw • 3 seats", rating:4.2, price:8, per:"km", img:"🛺", eta:"2 min", features:["Open","Fast"] },
];

/* ═══════════════════════════════════════════════
   UTILITY COMPONENTS
═══════════════════════════════════════════════ */
function Toast({ toasts, removeToast }) {
  return (
    <div className="toast-wrap">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`} onClick={() => removeToast(t.id)}>
          <span>{t.type === "success" ? "✅" : t.type === "error" ? "❌" : "ℹ️"}</span>
          <span>{t.msg}</span>
        </div>
      ))}
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <div className="modal-head">
          <div className="modal-title">{title}</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function StarRating({ val }) {
  return <span style={{ color:"#ffc14d", fontSize:12 }}>{"★".repeat(Math.floor(val))}{"☆".repeat(5 - Math.floor(val))} <span style={{ color:"var(--text2)" }}>{val}</span></span>;
}

/* ═══════════════════════════════════════════════
   AUTH: LOGIN
═══════════════════════════════════════════════ */
function LoginPage({ goTo, addToast, setUser }) {
  const [form, setForm] = useState({ email:"", password:"", remember:false });
  const [loading, setLoading] = useState(false);

  const handle = async () => {
    if (!form.email || !form.password) { addToast("Please fill all fields", "error"); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    const name = form.email.split("@")[0];
    setUser({ name, email: form.email, role: form.email.includes("admin") ? "admin" : "user" });
    addToast(`Welcome back, ${name}! 👋`, "success");
    goTo("home");
  };

  return (
    <div className="auth-wrap anim-fadeIn">
      <div className="auth-bg">
        <div className="auth-orb auth-orb-1" />
        <div className="auth-orb auth-orb-2" />
        <div className="auth-orb auth-orb-3" />
      </div>
      <div className="auth-card anim-fadeUp">
        <div className="auth-logo">
          <span>🌐</span> BookEasy
        </div>
        <div className="auth-tagline">Your all-in-one travel & dining platform</div>

        <div className="auth-title">Welcome back</div>
        <div className="auth-sub">Sign in to continue your journey</div>

        <button className="social-btn">
          <span>🔵</span> Continue with Google
        </button>
        <button className="social-btn">
          <span>🍎</span> Continue with Apple
        </button>

        <div className="auth-divider">or sign in with email</div>

        <div className="fgroup">
          <label>Email Address</label>
          <input className="finput" type="email" placeholder="you@example.com"
            value={form.email} onChange={e => setForm({...form, email:e.target.value})} />
        </div>
        <div className="fgroup">
          <label>Password</label>
          <input className="finput" type="password" placeholder="••••••••"
            value={form.password} onChange={e => setForm({...form, password:e.target.value})} />
        </div>

        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:22, fontSize:13 }}>
          <label style={{ display:"flex", alignItems:"center", gap:7, cursor:"pointer", color:"var(--text2)" }}>
            <input type="checkbox" checked={form.remember} onChange={e => setForm({...form, remember:e.target.checked})} />
            Remember me
          </label>
          <span style={{ color:"var(--blue)", cursor:"pointer" }}>Forgot password?</span>
        </div>

        <button className="btn btn-primary btn-lg btn-block" onClick={handle} disabled={loading}>
          {loading ? "Signing in…" : "Sign In →"}
        </button>

        <div style={{ marginTop:16, padding:12, background:"var(--card2)", borderRadius:9, fontSize:12, color:"var(--text2)", lineHeight:1.8 }}>
          💡 <strong style={{ color:"var(--text)" }}>Demo tip:</strong> Use any email to login as user.<br/>
          Use <code style={{ color:"var(--teal)" }}>admin@bookeasy.com</code> to access Admin Panel.
        </div>

        <div className="auth-switch">
          Don't have an account? <span onClick={() => goTo("register")}>Create one free</span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   AUTH: REGISTER
═══════════════════════════════════════════════ */
function RegisterPage({ goTo, addToast, setUser }) {
  const [form, setForm] = useState({ name:"", email:"", phone:"", password:"", confirm:"" });
  const [loading, setLoading] = useState(false);

  const handle = async () => {
    if (!form.name || !form.email || !form.password) { addToast("Fill all required fields", "error"); return; }
    if (form.password !== form.confirm) { addToast("Passwords don't match", "error"); return; }
    if (form.password.length < 6) { addToast("Password must be 6+ characters", "error"); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1100));
    setLoading(false);
    setUser({ name: form.name, email: form.email, role: "user" });
    addToast(`Account created! Welcome, ${form.name} 🎉`, "success");
    goTo("home");
  };

  return (
    <div className="auth-wrap anim-fadeIn">
      <div className="auth-bg">
        <div className="auth-orb auth-orb-1" />
        <div className="auth-orb auth-orb-2" />
        <div className="auth-orb auth-orb-3" />
      </div>
      <div className="auth-card anim-fadeUp" style={{ maxWidth:480 }}>
        <div className="auth-logo"><span>🌐</span> BookEasy</div>
        <div className="auth-tagline">Join millions booking smarter</div>

        <div className="auth-title">Create account</div>
        <div className="auth-sub">Free forever. No credit card required.</div>

        <div className="frow">
          <div className="fgroup">
            <label>Full Name *</label>
            <input className="finput" placeholder="Rahul Sharma"
              value={form.name} onChange={e => setForm({...form, name:e.target.value})} />
          </div>
          <div className="fgroup">
            <label>Phone</label>
            <input className="finput" placeholder="+91 98765 43210"
              value={form.phone} onChange={e => setForm({...form, phone:e.target.value})} />
          </div>
        </div>
        <div className="fgroup">
          <label>Email Address *</label>
          <input className="finput" type="email" placeholder="you@example.com"
            value={form.email} onChange={e => setForm({...form, email:e.target.value})} />
        </div>
        <div className="frow">
          <div className="fgroup">
            <label>Password *</label>
            <input className="finput" type="password" placeholder="Min 6 chars"
              value={form.password} onChange={e => setForm({...form, password:e.target.value})} />
          </div>
          <div className="fgroup">
            <label>Confirm Password *</label>
            <input className="finput" type="password" placeholder="Repeat password"
              value={form.confirm} onChange={e => setForm({...form, confirm:e.target.value})} />
          </div>
        </div>

        <div style={{ fontSize:12, color:"var(--text2)", marginBottom:20, lineHeight:1.7 }}>
          By creating an account you agree to our <span style={{ color:"var(--blue)", cursor:"pointer" }}>Terms</span> and <span style={{ color:"var(--blue)", cursor:"pointer" }}>Privacy Policy</span>.
        </div>

        <button className="btn btn-primary btn-lg btn-block" onClick={handle} disabled={loading}>
          {loading ? "Creating account…" : "Create Account 🎉"}
        </button>

        <div className="auth-switch">
          Already have an account? <span onClick={() => goTo("login")}>Sign in</span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   TOPNAV
═══════════════════════════════════════════════ */
function TopNav({ page, goTo, user, logout }) {
  const links = [
    { id:"home", label:"Home" },
    { id:"hotels", label:"🏨 Hotels" },
    { id:"restaurants", label:"🍽️ Restaurants" },
    { id:"cabs", label:"🚕 Cabs" },
  ];
  return (
    <nav className="topnav">
      <div className="nav-logo" onClick={() => goTo("home")}>
        <div className="nav-logo-dot" />
        BookEasy
      </div>
      <div className="nav-links">
        {links.map(l => (
          <button key={l.id} className={`nav-link${page===l.id?" active":""}`} onClick={() => goTo(l.id)}>
            {l.label}
          </button>
        ))}
      </div>
      <div className="nav-right">
        {user?.role === "admin" && (
          <button className="btn btn-sm" style={{ background:"var(--orange-d)", color:"var(--orange)", border:"1px solid rgba(255,140,66,.2)" }} onClick={() => goTo("admin")}>
            ⚙️ Admin
          </button>
        )}
        <div className="nav-avatar" title={user?.name}>
          {user?.name?.[0]?.toUpperCase() || "U"}
        </div>
        <button className="btn btn-ghost btn-sm" onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}

/* ═══════════════════════════════════════════════
   HOME PAGE
═══════════════════════════════════════════════ */
function HomePage({ goTo, user }) {
  const [activeTab, setActiveTab] = useState("hotel");

  const serviceCards = [
    { id:"hotels", icon:"🏨", name:"Hotel Booking", desc:"Discover handpicked hotels across India. Luxury, budget, or boutique — we've got you covered.", color:"var(--blue)", bg:"var(--blue-d)", pill:"4,200+ Hotels", pillColor:"var(--blue-d)", pillText:"var(--blue)" },
    { id:"restaurants", icon:"🍽️", name:"Restaurant Booking", desc:"Reserve tables at the finest restaurants. From local dhabas to fine dining — enjoy every meal.", color:"var(--orange)", bg:"var(--orange-d)", pill:"8,500+ Eateries", pillColor:"var(--orange-d)", pillText:"var(--orange)" },
    { id:"cabs", icon:"🚕", name:"Cab Booking", desc:"Safe, reliable rides at your fingertips. Airport transfers, outstation, or city commutes.", color:"var(--teal)", bg:"var(--teal-d)", pill:"24/7 Available", pillColor:"var(--teal-d)", pillText:"var(--teal)" },
  ];

  return (
    <div className="anim-fadeIn">
      {/* Hero */}
      <div className="hero">
        <div className="hero-tag">🚀 Now in 50+ cities across India</div>
        <h1 className="hero-h1">
          Book Everything<br/><span className="accent">In One Place</span>
        </h1>
        <p className="hero-p">
          Hotels, restaurants, cabs — all seamlessly connected on a single platform. Fast, reliable, and always at the best price.
        </p>
        <div className="hero-btns">
          <button className="btn btn-primary btn-lg" onClick={() => goTo("hotels")}>🏨 Find Hotels</button>
          <button className="btn btn-teal btn-lg" onClick={() => goTo("cabs")}>🚕 Book a Cab</button>
          <button className="btn btn-ghost btn-lg" onClick={() => goTo("restaurants")}>🍽️ Reserve Table</button>
        </div>
        <div className="hero-stats">
          {[["2M+","Happy Travellers"],["50+","Cities"],["99.2%","On-time Rate"],["4.8★","Avg Rating"]].map(([v,l]) => (
            <div key={l} style={{ textAlign:"center" }}>
              <div className="hstat-val">{v}</div>
              <div className="hstat-lbl">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Search */}
      <div className="qsearch">
        <div className="qs-tabs">
          {[["hotel","🏨","Hotels"],["restaurant","🍽️","Restaurants"],["cab","🚕","Cabs"]].map(([id,ic,lb]) => (
            <button key={id} className={`qs-tab${activeTab===id?" on":""}`} onClick={() => setActiveTab(id)}>
              {ic} {lb}
            </button>
          ))}
        </div>
        {activeTab === "hotel" && (
          <div className="qs-form">
            <div className="fgroup" style={{ marginBottom:0 }}>
              <label>Destination</label>
              <input className="finput" placeholder="City, hotel or area" />
            </div>
            <div className="fgroup" style={{ marginBottom:0 }}>
              <label>Check-in</label>
              <input className="finput" type="date" />
            </div>
            <div className="fgroup" style={{ marginBottom:0 }}>
              <label>Check-out</label>
              <input className="finput" type="date" />
            </div>
            <div className="fgroup" style={{ marginBottom:0 }}>
              <label>Guests</label>
              <input className="finput" type="number" min="1" defaultValue="2" />
            </div>
            <button className="btn btn-primary" style={{ alignSelf:"flex-end", height:44 }} onClick={() => goTo("hotels")}>Search</button>
          </div>
        )}
        {activeTab === "restaurant" && (
          <div className="qs-form">
            <div className="fgroup" style={{ marginBottom:0 }}>
              <label>City</label>
              <input className="finput" placeholder="Mumbai, Delhi..." />
            </div>
            <div className="fgroup" style={{ marginBottom:0 }}>
              <label>Cuisine</label>
              <select className="finput">
                {["Any","Indian","Italian","Chinese","Seafood","Fast Food"].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="fgroup" style={{ marginBottom:0 }}>
              <label>Date & Time</label>
              <input className="finput" type="datetime-local" />
            </div>
            <div className="fgroup" style={{ marginBottom:0 }}>
              <label>Guests</label>
              <input className="finput" type="number" min="1" defaultValue="2" />
            </div>
            <button className="btn btn-primary" style={{ alignSelf:"flex-end", height:44 }} onClick={() => goTo("restaurants")}>Search</button>
          </div>
        )}
        {activeTab === "cab" && (
          <div className="qs-form">
            <div className="fgroup" style={{ marginBottom:0 }}>
              <label>Pickup Location</label>
              <input className="finput" placeholder="Enter pickup address" />
            </div>
            <div className="fgroup" style={{ marginBottom:0 }}>
              <label>Drop Location</label>
              <input className="finput" placeholder="Enter destination" />
            </div>
            <div className="fgroup" style={{ marginBottom:0 }}>
              <label>Date & Time</label>
              <input className="finput" type="datetime-local" />
            </div>
            <button className="btn btn-primary" style={{ alignSelf:"flex-end", height:44 }} onClick={() => goTo("cabs")}>Find Cabs</button>
          </div>
        )}
      </div>

      {/* Services */}
      <div className="services">
        <div className="sec-title">Explore</div>
        <h2 className="sec-h2">Everything you need to travel</h2>
        <div className="service-grid">
          {serviceCards.map(s => (
            <div key={s.id} className="svc-card card card-hover" style={{ borderColor: `rgba(${s.id==="hotels"?"91,143,249":s.id==="restaurants"?"255,140,66":"56,217,192"},.2)` }} onClick={() => goTo(s.id)}>
              <div className="svc-icon" style={{ background: s.bg }}>
                {s.icon}
              </div>
              <div className="svc-pill" style={{ background:s.pillColor, color:s.pillText }}>{s.pill}</div>
              <div className="svc-name">{s.name}</div>
              <div className="svc-desc">{s.desc}</div>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                <span style={{ fontSize:13, color:"var(--text2)" }}>Explore now</span>
                <span className="svc-arrow" style={{ color:s.color }}>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   HOTEL BOOKING PAGE
═══════════════════════════════════════════════ */
function HotelsPage({ addToast }) {
  const [search, setSearch] = useState({ city:"", checkin:"", checkout:"", guests:2 });
  const [modal, setModal] = useState(null);
  const [bookForm, setBookForm] = useState({ name:"", phone:"", rooms:1 });

  const book = () => {
    if (!bookForm.name || !bookForm.phone) { addToast("Enter name and phone", "error"); return; }
    addToast(`Hotel booked! Confirmation sent 🏨`, "success");
    setModal(null);
  };

  return (
    <div className="booking-wrap anim-fadeUp">
      <div className="booking-hero">
        <div className="booking-hero-bg">🏨</div>
        <div className="bh-tag" style={{ color:"var(--blue)" }}>🏨 Hotel Booking</div>
        <div className="bh-title">Find Your Perfect Stay</div>
        <div className="bh-sub">4,200+ hotels across 50+ cities in India</div>
      </div>

      <div className="booking-form">
        <div className="bf-title">🔍 Search Hotels</div>
        <div className="bf-grid">
          <div className="fgroup" style={{ marginBottom:0 }}>
            <label>Destination City</label>
            <input className="finput" placeholder="Mumbai, Goa, Delhi..." value={search.city} onChange={e => setSearch({...search, city:e.target.value})} />
          </div>
          <div className="fgroup" style={{ marginBottom:0 }}>
            <label>Number of Guests</label>
            <input className="finput" type="number" min="1" value={search.guests} onChange={e => setSearch({...search, guests:e.target.value})} />
          </div>
          <div className="fgroup" style={{ marginBottom:0 }}>
            <label>Check-in Date</label>
            <input className="finput" type="date" value={search.checkin} onChange={e => setSearch({...search, checkin:e.target.value})} />
          </div>
          <div className="fgroup" style={{ marginBottom:0 }}>
            <label>Check-out Date</label>
            <input className="finput" type="date" value={search.checkout} onChange={e => setSearch({...search, checkout:e.target.value})} />
          </div>
        </div>
      </div>

      <div style={{ marginBottom:14, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ fontFamily:"var(--head)", fontWeight:700, fontSize:16 }}>Available Hotels <span style={{ color:"var(--text2)", fontSize:13 }}>({HOTELS.length} results)</span></div>
        <select className="finput" style={{ width:"auto", fontSize:12, padding:"6px 12px" }}>
          <option>Sort: Price Low to High</option>
          <option>Sort: Rating</option>
          <option>Sort: Price High to Low</option>
        </select>
      </div>

      {HOTELS.map(h => (
        <div key={h.id} className="result-card">
          <div className="rc-img" style={{ background:"var(--blue-d)" }}>{h.img}</div>
          <div style={{ flex:1 }}>
            <div className="rc-name">{h.name}</div>
            <div className="rc-meta">📍 {h.location}</div>
            <div style={{ marginBottom:7 }}><StarRating val={h.rating} /></div>
            <div className="rc-tags">
              <span className="badge badge-blue">{h.category}</span>
              {h.tags.map(t => <span key={t} className="badge" style={{ background:"rgba(255,255,255,.05)", color:"var(--text2)" }}>{t}</span>)}
            </div>
          </div>
          <div className="rc-price">
            <div className="rc-price-val">₹{h.price.toLocaleString()}</div>
            <div className="rc-price-lbl">per night</div>
            <button className="btn btn-primary btn-sm" style={{ marginTop:10 }} onClick={() => setModal(h)}>Book Now</button>
          </div>
        </div>
      ))}

      {modal && (
        <Modal title={`Book — ${modal.name}`} onClose={() => setModal(null)}>
          <div style={{ marginBottom:18, padding:14, background:"var(--card2)", borderRadius:10, display:"flex", alignItems:"center", gap:14 }}>
            <div style={{ fontSize:36 }}>{modal.img}</div>
            <div>
              <div style={{ fontWeight:700 }}>{modal.name}</div>
              <div style={{ fontSize:13, color:"var(--text2)" }}>📍 {modal.location}</div>
              <div style={{ fontSize:15, fontWeight:700, color:"var(--blue)", marginTop:4 }}>₹{modal.price.toLocaleString()} / night</div>
            </div>
          </div>
          <div className="fgroup"><label>Your Name *</label><input className="finput" placeholder="Full name" value={bookForm.name} onChange={e => setBookForm({...bookForm, name:e.target.value})} /></div>
          <div className="fgroup"><label>Phone *</label><input className="finput" placeholder="+91 98765 43210" value={bookForm.phone} onChange={e => setBookForm({...bookForm, phone:e.target.value})} /></div>
          <div className="frow">
            <div className="fgroup"><label>Check-in</label><input className="finput" type="date" /></div>
            <div className="fgroup"><label>Check-out</label><input className="finput" type="date" /></div>
          </div>
          <div className="fgroup"><label>Rooms</label><input className="finput" type="number" min="1" value={bookForm.rooms} onChange={e => setBookForm({...bookForm, rooms:e.target.value})} /></div>
          <button className="btn btn-primary btn-lg btn-block" onClick={book}>✅ Confirm Booking</button>
        </Modal>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   RESTAURANT BOOKING PAGE
═══════════════════════════════════════════════ */
function RestaurantsPage({ addToast }) {
  const [modal, setModal] = useState(null);
  const [bookForm, setBookForm] = useState({ name:"", phone:"", guests:2, time:"" });

  const book = () => {
    if (!bookForm.name || !bookForm.phone || !bookForm.time) { addToast("Fill all required fields", "error"); return; }
    addToast(`Table reserved at ${modal.name}! 🍽️`, "success");
    setModal(null);
  };

  return (
    <div className="booking-wrap anim-fadeUp">
      <div className="booking-hero">
        <div className="booking-hero-bg">🍽️</div>
        <div className="bh-tag" style={{ color:"var(--orange)" }}>🍽️ Restaurant Booking</div>
        <div className="bh-title">Reserve Your Table</div>
        <div className="bh-sub">8,500+ restaurants across India</div>
      </div>

      <div className="booking-form">
        <div className="bf-title">🔍 Find Restaurants</div>
        <div className="bf-grid">
          <div className="fgroup" style={{ marginBottom:0 }}>
            <label>City</label>
            <input className="finput" placeholder="Mumbai, Delhi, Bangalore..." />
          </div>
          <div className="fgroup" style={{ marginBottom:0 }}>
            <label>Cuisine Type</label>
            <select className="finput">
              {["All Cuisines","North Indian","South Indian","Chinese","Italian","Seafood","Continental"].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="fgroup" style={{ marginBottom:0 }}>
            <label>Date</label>
            <input className="finput" type="date" />
          </div>
          <div className="fgroup" style={{ marginBottom:0 }}>
            <label>Guests</label>
            <input className="finput" type="number" min="1" defaultValue="2" />
          </div>
        </div>
      </div>

      <div style={{ marginBottom:14, fontFamily:"var(--head)", fontWeight:700, fontSize:16 }}>
        Top Restaurants <span style={{ color:"var(--text2)", fontSize:13 }}>({RESTAURANTS.length} results)</span>
      </div>

      {RESTAURANTS.map(r => (
        <div key={r.id} className="result-card">
          <div className="rc-img" style={{ background:"var(--orange-d)" }}>{r.img}</div>
          <div style={{ flex:1 }}>
            <div className="rc-name">{r.name}</div>
            <div className="rc-meta">🍴 {r.cuisine} • 📍 {r.location}</div>
            <div style={{ marginBottom:7 }}><StarRating val={r.rating} /></div>
            <div style={{ fontSize:12, color:"var(--text2)", marginBottom:7 }}>🕐 {r.timing}</div>
            <div className="rc-tags">
              {r.tags.map(t => <span key={t} className="badge" style={{ background:"rgba(255,255,255,.05)", color:"var(--text2)" }}>{t}</span>)}
            </div>
          </div>
          <div className="rc-price">
            <div className="rc-price-val" style={{ color:"var(--orange)" }}>₹{r.price}</div>
            <div className="rc-price-lbl">for two</div>
            <button className="btn btn-sm" style={{ marginTop:10, background:"var(--orange-d)", color:"var(--orange)", border:"1px solid rgba(255,140,66,.2)" }} onClick={() => setModal(r)}>Reserve</button>
          </div>
        </div>
      ))}

      {modal && (
        <Modal title={`Reserve at ${modal.name}`} onClose={() => setModal(null)}>
          <div style={{ marginBottom:18, padding:14, background:"var(--card2)", borderRadius:10, display:"flex", gap:14, alignItems:"center" }}>
            <div style={{ fontSize:36 }}>{modal.img}</div>
            <div>
              <div style={{ fontWeight:700 }}>{modal.name}</div>
              <div style={{ fontSize:13, color:"var(--text2)" }}>🍴 {modal.cuisine} • 📍 {modal.location}</div>
              <div style={{ fontSize:14, fontWeight:700, color:"var(--orange)", marginTop:4 }}>₹{modal.price} for two</div>
            </div>
          </div>
          <div className="fgroup"><label>Your Name *</label><input className="finput" placeholder="Full name" value={bookForm.name} onChange={e => setBookForm({...bookForm, name:e.target.value})} /></div>
          <div className="fgroup"><label>Phone *</label><input className="finput" placeholder="+91 98765 43210" value={bookForm.phone} onChange={e => setBookForm({...bookForm, phone:e.target.value})} /></div>
          <div className="frow">
            <div className="fgroup"><label>Date & Time *</label><input className="finput" type="datetime-local" value={bookForm.time} onChange={e => setBookForm({...bookForm, time:e.target.value})} /></div>
            <div className="fgroup"><label>Guests</label><input className="finput" type="number" min="1" value={bookForm.guests} onChange={e => setBookForm({...bookForm, guests:e.target.value})} /></div>
          </div>
          <div className="fgroup"><label>Special Requests</label><textarea className="finput" rows={3} placeholder="Vegetarian, anniversary setup, high chair..." style={{ resize:"vertical" }} /></div>
          <button className="btn btn-lg btn-block" style={{ background:"var(--orange)", color:"#fff" }} onClick={book}>✅ Confirm Reservation</button>
        </Modal>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   CAB BOOKING PAGE
═══════════════════════════════════════════════ */
function CabsPage({ addToast }) {
  const [form, setForm] = useState({ pickup:"", drop:"", date:"", passengers:1 });
  const [searched, setSearched] = useState(false);
  const [modal, setModal] = useState(null);
  const [bookForm, setBookForm] = useState({ name:"", phone:"" });

  const search = () => {
    if (!form.pickup || !form.drop) { addToast("Enter pickup and drop locations", "error"); return; }
    setSearched(true);
  };

  const book = () => {
    if (!bookForm.name || !bookForm.phone) { addToast("Enter your details", "error"); return; }
    addToast(`Cab booked! Driver en route 🚕`, "success");
    setModal(null);
  };

  return (
    <div className="booking-wrap anim-fadeUp">
      <div className="booking-hero">
        <div className="booking-hero-bg">🚕</div>
        <div className="bh-tag" style={{ color:"var(--teal)" }}>🚕 Cab Booking</div>
        <div className="bh-title">Ride Anywhere, Anytime</div>
        <div className="bh-sub">Fast, safe and reliable rides — available 24/7</div>
      </div>

      <div className="booking-form">
        <div className="bf-title">📍 Where are you going?</div>
        <div className="bf-grid">
          <div className="fgroup" style={{ marginBottom:0 }}>
            <label>Pickup Location *</label>
            <input className="finput" placeholder="Enter pickup address" value={form.pickup} onChange={e => setForm({...form, pickup:e.target.value})} />
          </div>
          <div className="fgroup" style={{ marginBottom:0 }}>
            <label>Drop Location *</label>
            <input className="finput" placeholder="Enter destination" value={form.drop} onChange={e => setForm({...form, drop:e.target.value})} />
          </div>
          <div className="fgroup" style={{ marginBottom:0 }}>
            <label>Date & Time</label>
            <input className="finput" type="datetime-local" value={form.date} onChange={e => setForm({...form, date:e.target.value})} />
          </div>
          <div className="fgroup" style={{ marginBottom:0 }}>
            <label>Passengers</label>
            <input className="finput" type="number" min="1" max="6" value={form.passengers} onChange={e => setForm({...form, passengers:e.target.value})} />
          </div>
        </div>
        <button className="btn btn-teal" style={{ marginTop:18 }} onClick={search}>🔍 Find Available Cabs</button>
      </div>

      {searched && (
        <div className="anim-fadeUp">
          <div style={{ marginBottom:14, fontFamily:"var(--head)", fontWeight:700, fontSize:16 }}>
            Available Rides <span style={{ fontSize:13, color:"var(--text2)" }}>for {form.pickup} → {form.drop}</span>
          </div>
          {CABS.map(c => (
            <div key={c.id} className="result-card">
              <div className="rc-img" style={{ background:"var(--teal-d)", fontSize:36 }}>{c.img}</div>
              <div style={{ flex:1 }}>
                <div className="rc-name">{c.name}</div>
                <div className="rc-meta">{c.desc}</div>
                <div style={{ marginBottom:7 }}><StarRating val={c.rating} /></div>
                <div style={{ fontSize:12, color:"var(--teal)" }}>⚡ ETA: {c.eta}</div>
                <div className="rc-tags" style={{ marginTop:7 }}>
                  {c.features.map(f => <span key={f} className="badge" style={{ background:"rgba(255,255,255,.05)", color:"var(--text2)" }}>{f}</span>)}
                </div>
              </div>
              <div className="rc-price">
                <div className="rc-price-val" style={{ color:"var(--teal)" }}>₹{c.price}</div>
                <div className="rc-price-lbl">per km</div>
                <div style={{ fontSize:11, color:"var(--text2)", marginTop:3 }}>Est. ₹{c.price * 8}–{c.price * 15}</div>
                <button className="btn btn-sm" style={{ marginTop:10, background:"var(--teal-d)", color:"var(--teal)", border:"1px solid rgba(56,217,192,.2)" }} onClick={() => setModal(c)}>Book Ride</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {!searched && (
        <div style={{ textAlign:"center", padding:"48px 0", color:"var(--text3)" }}>
          <div style={{ fontSize:64, marginBottom:16 }}>🗺️</div>
          <div style={{ fontSize:15, fontWeight:600 }}>Enter your route above to see available cabs</div>
        </div>
      )}

      {modal && (
        <Modal title={`Book ${modal.name}`} onClose={() => setModal(null)}>
          <div style={{ marginBottom:18, padding:14, background:"var(--card2)", borderRadius:10, display:"flex", gap:14, alignItems:"center" }}>
            <div style={{ fontSize:36 }}>{modal.img}</div>
            <div>
              <div style={{ fontWeight:700 }}>{modal.name} — {modal.desc}</div>
              <div style={{ fontSize:13, color:"var(--teal)", marginTop:4 }}>₹{modal.price}/km • ETA {modal.eta}</div>
            </div>
          </div>
          <div style={{ padding:12, background:"var(--card2)", borderRadius:9, fontSize:13, color:"var(--text2)", marginBottom:18, lineHeight:1.8 }}>
            📍 <strong style={{ color:"var(--text)" }}>From:</strong> {form.pickup}<br/>
            🎯 <strong style={{ color:"var(--text)" }}>To:</strong> {form.drop}
          </div>
          <div className="fgroup"><label>Passenger Name *</label><input className="finput" placeholder="Full name" value={bookForm.name} onChange={e => setBookForm({...bookForm, name:e.target.value})} /></div>
          <div className="fgroup"><label>Phone Number *</label><input className="finput" placeholder="+91 98765 43210" value={bookForm.phone} onChange={e => setBookForm({...bookForm, phone:e.target.value})} /></div>
          <div className="fgroup"><label>Payment Mode</label>
            <select className="finput">
              <option>💵 Cash</option>
              <option>📱 UPI / GPay</option>
              <option>💳 Credit / Debit Card</option>
            </select>
          </div>
          <button className="btn btn-teal btn-lg btn-block" onClick={book}>✅ Confirm Ride</button>
        </Modal>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   ADMIN PANEL (enhanced from your original)
═══════════════════════════════════════════════ */
const MOCK_BOOKINGS = [
  { id:1, guest:"Rahul Sharma", type:"Hotel", item:"The Grand Azure", status:"Confirmed", amount:"₹12,600", date:"2024-03-01" },
  { id:2, guest:"Priya Mehta", type:"Restaurant", item:"Spice Garden", status:"Pending", amount:"₹800", date:"2024-03-02" },
  { id:3, guest:"Amit Kumar", type:"Cab", item:"Sedan", status:"Confirmed", amount:"₹480", date:"2024-03-02" },
  { id:4, guest:"Sneha Patel", type:"Hotel", item:"Seaside Boutique", status:"Cancelled", amount:"₹6,800", date:"2024-03-03" },
  { id:5, guest:"Raj Nair", type:"Restaurant", item:"Coastal Bites", status:"Confirmed", amount:"₹1,900", date:"2024-03-03" },
];
const MOCK_USERS = [
  { id:1, name:"Rahul Sharma", email:"rahul@example.com", role:"user", status:"Active", joined:"Jan 2024" },
  { id:2, name:"Priya Mehta", email:"priya@example.com", role:"user", status:"Active", joined:"Feb 2024" },
  { id:3, name:"Amit Kumar", email:"amit@example.com", role:"user", status:"Inactive", joined:"Feb 2024" },
  { id:4, name:"Admin User", email:"admin@bookeasy.com", role:"admin", status:"Active", joined:"Jan 2024" },
];

function AdminDashboard() {
  const stats = [
    { label:"Total Bookings", val:1284, ico:"📋", color:"var(--blue)", bg:"var(--blue-d)", change:"+12%" },
    { label:"Hotel Bookings", val:486, ico:"🏨", color:"var(--purple)", bg:"var(--purple-d)", change:"+8%" },
    { label:"Restaurant Res.", val:392, ico:"🍽️", color:"var(--orange)", bg:"var(--orange-d)", change:"+21%" },
    { label:"Cab Bookings", val:406, ico:"🚕", color:"var(--teal)", bg:"var(--teal-d)", change:"+5%" },
  ];
  return (
    <div>
      <div className="ptitle">📊 Dashboard <span style={{ fontSize:13, color:"var(--text2)", fontFamily:"var(--font)", fontWeight:400 }}>Overview</span></div>
      <div className="sg">
        {stats.map(s => (
          <div key={s.label} className="sc">
            <div className="sc-ico" style={{ background:s.bg }}>{s.ico}</div>
            <div>
              <div className="sc-val" style={{ color:s.color }}>{s.val.toLocaleString()}</div>
              <div className="sc-lbl">{s.label}</div>
              <div className="sc-ch" style={{ color:"var(--green)" }}>{s.change} this month</div>
            </div>
          </div>
        ))}
      </div>

      <div className="tw">
        <div className="th">
          <div style={{ fontWeight:700, fontSize:14 }}>Recent Bookings</div>
          <span className="badge badge-blue">Live</span>
        </div>
        <table className="t">
          <thead>
            <tr>
              {["#","Guest","Type","Item","Status","Amount","Date"].map(h => <th key={h}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {MOCK_BOOKINGS.map(b => (
              <tr key={b.id}>
                <td style={{ color:"var(--text3)", fontFamily:"var(--mono)" }}>#{b.id}</td>
                <td style={{ fontWeight:600 }}>{b.guest}</td>
                <td>{b.type}</td>
                <td>{b.item}</td>
                <td><span className={`badge badge-${b.status==="Confirmed"?"green":b.status==="Pending"?"yellow":"red"}`}>{b.status}</span></td>
                <td style={{ fontFamily:"var(--mono)", color:"var(--blue)" }}>{b.amount}</td>
                <td style={{ color:"var(--text2)", fontSize:12 }}>{b.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminUsers({ addToast }) {
  return (
    <div>
      <div className="ptitle">👥 Users</div>
      <div className="tw">
        <div className="th">
          <div style={{ fontWeight:700, fontSize:14 }}>All Users</div>
          <button className="btn btn-primary btn-sm" onClick={() => addToast("Add user modal (connect to backend)", "info")}>+ Add User</button>
        </div>
        <table className="t">
          <thead>
            <tr>{["#","Name","Email","Role","Status","Joined","Actions"].map(h => <th key={h}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {MOCK_USERS.map(u => (
              <tr key={u.id}>
                <td style={{ color:"var(--text3)", fontFamily:"var(--mono)" }}>#{u.id}</td>
                <td style={{ fontWeight:600 }}>{u.name}</td>
                <td style={{ color:"var(--text2)", fontSize:12 }}>{u.email}</td>
                <td><span className={`badge badge-${u.role==="admin"?"blue":"purple"}`}>{u.role}</span></td>
                <td><span className={`badge badge-${u.status==="Active"?"green":"yellow"}`}>{u.status}</span></td>
                <td style={{ color:"var(--text2)", fontSize:12 }}>{u.joined}</td>
                <td>
                  <div style={{ display:"flex", gap:6 }}>
                    <button className="btn btn-sm btn-ghost" onClick={() => addToast(`Editing ${u.name}`, "info")}>✏️</button>
                    <button className="btn btn-sm btn-red" onClick={() => addToast(`Deleted ${u.name}`, "error")}>🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminBookingsTable({ addToast }) {
  return (
    <div>
      <div className="ptitle">📋 All Bookings</div>
      <div className="tw">
        <div className="th">
          <div style={{ fontWeight:700, fontSize:14 }}>Booking Records</div>
          <button className="btn btn-primary btn-sm" onClick={() => addToast("Export CSV (connect to backend)", "info")}>⬇️ Export</button>
        </div>
        <table className="t">
          <thead>
            <tr>{["#","Guest","Type","Item","Status","Amount","Date","Actions"].map(h => <th key={h}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {MOCK_BOOKINGS.map(b => (
              <tr key={b.id}>
                <td style={{ color:"var(--text3)", fontFamily:"var(--mono)" }}>#{b.id}</td>
                <td style={{ fontWeight:600 }}>{b.guest}</td>
                <td>{b.type}</td>
                <td>{b.item}</td>
                <td><span className={`badge badge-${b.status==="Confirmed"?"green":b.status==="Pending"?"yellow":"red"}`}>{b.status}</span></td>
                <td style={{ fontFamily:"var(--mono)", color:"var(--blue)" }}>{b.amount}</td>
                <td style={{ color:"var(--text2)", fontSize:12 }}>{b.date}</td>
                <td>
                  <div style={{ display:"flex", gap:6 }}>
                    <button className="btn btn-sm btn-ghost" onClick={() => addToast("Edit booking", "info")}>✏️</button>
                    <button className="btn btn-sm btn-red" onClick={() => addToast("Booking deleted", "error")}>🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminSettings({ addToast }) {
  const [saved, setSaved] = useState(false);
  return (
    <div>
      <div className="ptitle">⚙️ Settings</div>
      <div className="card" style={{ padding:24, marginBottom:18 }}>
        <div style={{ fontWeight:700, fontSize:14, marginBottom:16 }}>API Configuration</div>
        <div className="fgroup"><label>Base API URL</label><input className="finput" defaultValue="http://localhost:8080" /></div>
        <div className="fgroup"><label>Hotel Endpoint</label><input className="finput" defaultValue="/hotel/all" /></div>
        <div className="fgroup"><label>Booking Endpoint</label><input className="finput" defaultValue="/booking/all" /></div>
        <div className="fgroup"><label>Restaurant Endpoint</label><input className="finput" defaultValue="/restaurant/all" /></div>
        <div className="fgroup"><label>Cab Endpoint</label><input className="finput" defaultValue="/cab/all" /></div>
      </div>
      <div className="card" style={{ padding:24, marginBottom:18 }}>
        <div style={{ fontWeight:700, fontSize:14, marginBottom:4, color:"var(--red)" }}>⚠️ Danger Zone</div>
        <p style={{ fontSize:12, color:"var(--text2)", marginBottom:14 }}>Irreversible actions. Use with extreme caution.</p>
        {["Clear All Bookings","Delete All Users","Reset Settings"].map(l => (
          <div key={l} style={{ padding:"10px 0", borderBottom:"1px solid var(--border)" }}>
            <div style={{ fontSize:13, fontWeight:700, marginBottom:8 }}>🗑️ {l}</div>
            <button className="btn btn-red btn-sm" onClick={() => addToast(`${l} — requires backend confirmation`, "error")}>Execute</button>
          </div>
        ))}
      </div>
      <div style={{ display:"flex", justifyContent:"flex-end", gap:10 }}>
        <button className="btn btn-ghost">Discard</button>
        <button className="btn btn-primary" onClick={() => { setSaved(true); addToast("Settings saved!", "success"); setTimeout(()=>setSaved(false),2500); }}>
          {saved ? "✅ Saved!" : "💾 Save Settings"}
        </button>
      </div>
    </div>
  );
}

function AdminPanel({ goTo, addToast }) {
  const [page, setPage] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);

  const NAV = [
    { id:"dashboard", icon:"📊", label:"Dashboard" },
    { divider:true },
    { section:"BOOKINGS" },
    { id:"bookings", icon:"📋", label:"All Bookings" },
    { id:"hotels-a", icon:"🏨", label:"Hotel Bookings" },
    { id:"restaurants-a", icon:"🍽️", label:"Restaurant Bookings" },
    { id:"cabs-a", icon:"🚕", label:"Cab Bookings" },
    { divider:true },
    { section:"SYSTEM" },
    { id:"users", icon:"👥", label:"Users" },
    { id:"settings", icon:"⚙️", label:"Settings" },
  ];

  const cur = NAV.find(n => n.id === page);
  const renderAdminPage = () => {
    if (page === "dashboard") return <AdminDashboard />;
    if (page === "users") return <AdminUsers addToast={addToast} />;
    if (page === "settings") return <AdminSettings addToast={addToast} />;
    if (["bookings","hotels-a","restaurants-a","cabs-a"].includes(page)) return <AdminBookingsTable addToast={addToast} />;
    return null;
  };

  return (
    <div className="ap">
      <aside className={`sb${collapsed?" col":""}`}>
        <div className="sb-logo" onClick={() => goTo("home")}>
          <div className="sb-logo-ico">🌐</div>
          {!collapsed && <span className="sb-logo-txt">BookEasy</span>}
        </div>
        {!collapsed && <div className="sb-tag">ADMIN PANEL</div>}
        <nav className="sb-nav">
          {NAV.map((item, i) => {
            if (item.divider) return <div key={i} className="sb-div" />;
            if (item.section) return !collapsed ? <div key={i} className="sb-sec">{item.section}</div> : null;
            if (!item.id) return null;
            return (
              <button key={item.id} className={`ni${page===item.id?" on":""}`} onClick={() => setPage(item.id)} title={collapsed ? item.label : ""}>
                <span className="ni-ico">{item.icon}</span>
                {!collapsed && <span className="ni-label">{item.label}</span>}
              </button>
            );
          })}
        </nav>
        <div className="sb-foot">
          <div className="sb-user">
            <div className="ava">A</div>
            {!collapsed && <div><div style={{ fontSize:13, fontWeight:700 }}>Admin</div><div style={{ fontSize:11, color:"var(--text2)" }}>Super Admin</div></div>}
          </div>
          {!collapsed && (
            <button className="btn btn-red btn-sm" style={{ width:"100%", marginTop:8 }} onClick={() => goTo("home")}>🚪 Exit Admin</button>
          )}
        </div>
      </aside>

      <div className="ap-main">
        <header className="topbar-admin">
          <button className="tog-btn" onClick={() => setCollapsed(!collapsed)}>{collapsed ? "▶" : "◀"}</button>
          <div className="bc">
            <span>Admin</span><span className="bc-sep">›</span>
            <span className="bc-cur">{cur?.icon} {cur?.label}</span>
          </div>
          <div className="t-search-admin">
            <span>🔍</span>
            <input placeholder="Search..." />
          </div>
          <div style={{ width:34, height:34, borderRadius:8, background:"var(--card)", border:"1px solid var(--border)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>🔔</div>
          <div className="ava" style={{ width:34, height:34, cursor:"pointer", fontSize:13 }}>A</div>
        </header>
        <main key={page} className="content-admin anim-fadeUp">
          {renderAdminPage()}
        </main>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   ROOT APP
═══════════════════════════════════════════════ */
export default function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((msg, type = "info") => {
    const id = Date.now();
    setToasts(p => [...p, { id, msg, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3500);
  }, []);

  const removeToast = useCallback((id) => setToasts(p => p.filter(t => t.id !== id)), []);

  const goTo = useCallback((p) => setPage(p), []);

  const logout = () => {
    setUser(null);
    setPage("login");
    addToast("Logged out successfully", "info");
  };

  const isAuth = !!user;
  const isAdmin = page === "admin";
  const isAuthPage = ["login","register"].includes(page);

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <Toast toasts={toasts} removeToast={removeToast} />

      {isAdmin ? (
        <AdminPanel goTo={goTo} addToast={addToast} />
      ) : (
        <>
          {!isAuthPage && isAuth && <TopNav page={page} goTo={goTo} user={user} logout={logout} />}
          {page === "login"       && <LoginPage goTo={goTo} addToast={addToast} setUser={setUser} />}
          {page === "register"    && <RegisterPage goTo={goTo} addToast={addToast} setUser={setUser} />}
          {page === "home"        && isAuth && <HomePage goTo={goTo} user={user} />}
          {page === "hotels"      && isAuth && <HotelsPage addToast={addToast} />}
          {page === "restaurants" && isAuth && <RestaurantsPage addToast={addToast} />}
          {page === "cabs"        && isAuth && <CabsPage addToast={addToast} />}
          {!isAuth && !isAuthPage && <LoginPage goTo={goTo} addToast={addToast} setUser={setUser} />}
          {isAuth && !isAuthPage && (
            <footer className="footer">
              © 2024 <strong>BookEasy</strong> — Hotels · Restaurants · Cabs · All in one place
            </footer>
          )}
        </>
      )}
    </>
  );
}
