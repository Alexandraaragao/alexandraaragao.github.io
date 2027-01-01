(() => {
 const id=window.ACADEMIC_GA_MEASUREMENT_ID;
 if(!/^G-[A-Z0-9]+$/.test(id||"")) return;
 const key="aa-analytics-consent",en=document.documentElement.lang==="en";
 const get=()=>{try{return localStorage.getItem(key)}catch{return null}};
 let started=false;
 function start(){if(started)return;started=true;window["ga-disable-"+id]=false;
   window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};
   gtag("consent","default",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
   gtag("js",new Date());gtag("config",id,{allow_google_signals:false,allow_ad_personalization_signals:false});
   const sc=document.createElement("script");sc.async=true;sc.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(id);document.head.append(sc)
 }
 function choose(v){try{localStorage.setItem(key,v)}catch{};if(v==="yes"){window["ga-disable-"+id]=false;if(started&&window.gtag){gtag("consent","update",{analytics_storage:"granted"})}else start()}else{window["ga-disable-"+id]=true;if(window.gtag)gtag("consent","update",{analytics_storage:"denied"});for(const cookie of document.cookie.split(";")){let name=cookie.split("=")[0].trim();if(/^_ga($|_)/.test(name)){for(const domain of ["",location.hostname,"."+location.hostname,".alexandraaragao.online"]){document.cookie=name+"=; Max-Age=0; path=/"+(domain?"; domain="+domain:"")}}}}const x=document.getElementById("cookie-banner");if(x)x.remove()}
 function show(){if(document.getElementById("cookie-banner"))return;const x=document.createElement("section");x.id="cookie-banner";x.setAttribute("aria-label",en?"Analytics cookies":"Cookies analíticos");x.style.cssText="position:fixed;bottom:15px;left:15px;right:15px;max-width:720px;margin:auto;z-index:200;background:#fbfdfb;border:1px solid #ccd9cf;border-radius:18px;padding:20px;box-shadow:0 10px 35px #233a3025;font:15px/1.5 system-ui;color:#172e29";x.innerHTML="<strong>"+(en?"Website statistics":"Estatísticas do site")+"</strong><p style='margin:7px 0 13px'>"+(en?"With the visitor’s consent, analytics cookies provide usage statistics to help improve this website.":"Mediante consentimento, os cookies analíticos permitem compreender as visitas e melhorar o site.")+" <a href='"+(en?"/en/privacy/":"/privacidade/")+"'>"+(en?"Privacy":"Privacidade")+"</a>.</p><div style='display:flex;gap:12px;flex-wrap:wrap'><button id='aa-reject' style='padding:10px 17px;border:1px solid #315747;background:#fff;border-radius:10px;color:#315747'>"+(en?"Reject":"Rejeitar")+"</button><button id='aa-accept' style='padding:10px 17px;border:1px solid #315747;background:#fff;border-radius:10px;color:#315747'>"+(en?"Accept":"Aceitar")+"</button></div>";document.body.append(x);document.getElementById("aa-reject").onclick=()=>choose("no");document.getElementById("aa-accept").onclick=()=>choose("yes")}
 const btn=document.getElementById("cookie-settings");if(btn){btn.hidden=false;btn.onclick=show}
 if(get()==="yes")start();else if(get()!=="no")show()
})();