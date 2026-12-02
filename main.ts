import{readFileSync as RF,writeFileSync as WF,mkdirSync as MK,readdirSync as RD}from"node:fs";
const E=e=>({e}),I=v=>v&&typeof v=="object";
let C,Mm,Y;
const IN=process.env.MAKEFUN_INPUT_DIR??"/input",OU=process.env.MAKEFUN_OUTPUT_DIR??"/output";
const RS=(c,r)=>String.fromCharCode(65+c)+(r+1);
function T(s){let t=[],i=0;const re=/\s+|"(?:[^"]|"")*"|\$?[A-Za-z]+\$?\d*|\d+(?:\.\d+)?|<>|<=|>=|[=<>+\-*/^%(),:&]/y;
while(i<s.length){re.lastIndex=i;let m=re.exec(s);if(!m)break;let x=m[0];i+=x.length;
if(/^\s/.test(x))continue;
if(x[0]=='"'){let v="";for(let j=1;j<x.length-1;j++){if(x[j]=='"'&&x[j+1]=='"'){v+='"';j++;}else v+=x[j];}t.push(["s",v]);}
else if(/^\d/.test(x))t.push(["n",+x]);
else if(/^[A-Za-z$]/.test(x)){let y=x.replace(/\$/g,""),q=y.match(/^([A-Za-z])(\d+)$/);if(q)t.push(["r",q[1].toUpperCase().charCodeAt(0)-65,+q[2]-1]);else t.push(["i",y.toUpperCase()]);}
else t.push(["o",x]);}
return t;}
function P(t){let p=0;const k=()=>t[p],n=()=>t[p++];
function pr(){let a=k();
if(!a)return["e","#VALUE!"];
if(a[0]=="n"){n();return["n",a[1]];}
if(a[0]=="s"){n();return["s",a[1]];}
if(a[0]=="r"){n();let x=["r",a[1],a[2]];
if(k()&&k()[0]=="o"&&k()[1]==":"){n();let b=k();if(b&&b[0]=="r"){n();return["R",x[1],x[2],b[1],b[2]];}}
return x;}
if(a[0]=="i"){n();
if(a[1]=="TRUE")return["b",true];
if(a[1]=="FALSE")return["b",false];
if(k()&&k()[0]=="o"&&k()[1]=="("){n();let A=[];
if(!(k()&&k()[0]=="o"&&k()[1]==")")){for(;;){A.push(cm());if(k()&&k()[0]=="o"&&k()[1]==","){n();continue;}break;}}
if(k()&&k()[0]=="o"&&k()[1]==")")n();
return["c",a[1],A];}
return["w",a[1]];}
if(a[0]=="o"&&a[1]=="("){n();let e=cm();if(k()&&k()[0]=="o"&&k()[1]==")")n();return e;}
return["e","#VALUE!"];}
function sg(){let a=k();if(a&&a[0]=="o"&&(a[1]=="-"||a[1]=="+")){n();return["u",a[1],sg()];}return pr();}
function pc(){let x=sg();while(k()&&k()[0]=="o"&&k()[1]=="%"){n();x=["p",x];}return x;}
function pw(){let x=pc();while(k()&&k()[0]=="o"&&k()[1]=="^"){n();x=["o","^",x,pc()];}return x;}
function ml(){let x=pw();while(k()&&k()[0]=="o"&&(k()[1]=="*"||k()[1]=="/")){let o=n()[1];x=["o",o,x,pw()];}return x;}
function ad(){let x=ml();while(k()&&k()[0]=="o"&&(k()[1]=="+"||k()[1]=="-")){let o=n()[1];x=["o",o,x,ml()];}return x;}
function ct(){let x=ad();while(k()&&k()[0]=="o"&&k()[1]=="&"){n();x=["o","&",x,ad()];}return x;}
function cm(){let x=ct();while(k()&&k()[0]=="o"&&["=","<>","<",">","<=",">="].includes(k()[1])){let o=n()[1];x=["o",o,x,ct()];}return x;}
return cm();}
function num(v){if(typeof v=="number")return v;if(v===null)return 0;if(typeof v=="boolean")return v?1:0;if(I(v))return v;
let t=v.trim(),p=false;if(t.endsWith("%")){p=true;t=t.slice(0,-1);}
if(!/^[+-]?(\d+\.\d+|\d+|\.\d+)([eE][+-]?\d+)?$/.test(t))return E("#VALUE!");let x=+t;return p?x/100:x;}
function txt(v){if(typeof v=="string")return v;if(v===null)return"";if(typeof v=="boolean")return v?"TRUE":"FALSE";if(I(v))return v;return String(Number(v.toPrecision(15)));}
function boo(v){if(typeof v=="boolean")return v;if(typeof v=="number")return v!==0;if(v===null)return false;if(I(v))return v;
let t=v.toLowerCase();if(t=="true")return true;if(t=="false")return false;return E("#VALUE!");}
function itg(v){v=num(v);return I(v)?v:Math.trunc(v);}
function rk(v){return typeof v=="number"?0:typeof v=="string"?1:2;}
function cmp(a,b){if(a===null&&b===null)return 0;
if(a===null)a=typeof b=="number"?0:typeof b=="string"?"":false;
if(b===null)b=typeof a=="number"?0:typeof a=="string"?"":false;
let x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;
if(x==0)return a<b?-1:a>b?1:0;
if(x==1){let s=a.toLowerCase(),t=b.toLowerCase();return s<t?-1:s>t?1:0;}
return a===b?0:a?1:-1;}
function dfc(y,m,d){let q=m<=2?y-1:y,e=Math.floor(q/400),o=q-e*400;
let g=Math.floor((153*(m+(m>2?-3:9))+2)/5)+d-1;
let f=o*365+Math.floor(o/4)-Math.floor(o/100)+g;return e*146097+f-719468;}
function dS(y,m,d){let t=y*12+m-1,n=Math.floor(t/12),o=t-n*12+1;return dfc(n,o,1)+25569+d-1;}
function civ(z){z+=719468;let e=Math.floor(z/146097),o=z-e*146097;
let q=Math.floor((o-Math.floor(o/1460)+Math.floor(o/36524)-Math.floor(o/146096))/365);
let y=q+e*400,g=o-(365*q+Math.floor(q/4)-Math.floor(q/100));
let mp=Math.floor((5*g+2)/153),d=g-Math.floor((153*mp+2)/5)+1,m=mp<10?mp+3:mp-9;
return[y+(m<=2?1:0),m,d];}
function cO(n){if(n[0]=="r")return[[n[1],n[2]]];
let a=Math.min(n[1],n[3]),b=Math.max(n[1],n[3]),c=Math.min(n[2],n[4]),d=Math.max(n[2],n[4]),o=[];
for(let r=c;r<=d;r++)for(let q=a;q<=b;q++)o.push([q,r]);return o;}
function dO(n){return n[0]=="r"?[1,1]:[Math.abs(n[3]-n[1])+1,Math.abs(n[4]-n[2])+1];}
function vC(c,r){return val(RS(c,r));}
function val(r){let c=C.get(r);if(!c)return null;if(!c.a)return c.v;
if(Mm.has(r))return Mm.get(r);
if(Y.has(r)){let e=E("#CIRC!");Mm.set(r,e);return e;}
let v=ev(c.a);Mm.set(r,v);return v;}
function ev(n){let t=n[0];
if(t=="n"||t=="s"||t=="b")return n[1];
if(t=="r")return val(RS(n[1],n[2]));
if(t=="R"||t=="w"||t=="e")return E(t=="R"?"#VALUE!":t=="w"?"#NAME?":n[1]);
if(t=="u"){let x=ev(n[2]);if(I(x))return x;if(n[1]=="+")return x;x=num(x);if(I(x))return x;let r=-x;return r===0?0:r;}
if(t=="p"){let x=ev(n[1]);if(I(x))return x;x=num(x);if(I(x))return x;return x/100;}
if(t=="o"){let o=n[1],l=ev(n[2]);if(I(l))return l;let r=ev(n[3]);if(I(r))return r;
if(o=="&")return txt(l)+txt(r);
if(o=="="||o=="<>"||o=="<"||o==">"||o=="<="||o==">="){let c=cmp(l,r);
return o=="="?c==0:o=="<>"?c!=0:o=="<"?c<0:o==">"?c>0:o=="<="?c<=0:c>=0;}
l=num(l);if(I(l))return l;r=num(r);if(I(r))return r;let v;
if(o=="+")v=l+r;else if(o=="-")v=l-r;else if(o=="*")v=l*r;
else if(o=="/"){if(r==0)return E("#DIV/0!");v=l/r;}
else{if(l==0&&r==0)return E("#NUM!");if(l==0&&r<0)return E("#DIV/0!");v=Math.pow(l,r);}
if(!isFinite(v))return E("#NUM!");return v;}
return cl(n);}
function lk(v,L,ty){let b=-1;
for(let i=0;i<L.length;i++){let x=vC(L[i][0],L[i][1]);
if(x===null||I(x))continue;if(rk(x)!==rk(v))continue;let c=cmp(x,v);
if(ty==0){if(c==0)return i;}
else if(ty==1){if(c<=0)b=i;else break;}
else{if(c>=0)b=i;else break;}}
return b;}
function cl(n){let f=n[1],A=n[2];
if(f=="SUM"||f=="AVERAGE"||f=="MIN"||f=="MAX"){if(!A.length)return E("#VALUE!");let s=[];
for(let a of A){if(a[0]=="r"||a[0]=="R"){for(let q of cO(a)){let v=vC(q[0],q[1]);if(I(v))return v;if(typeof v=="number")s.push(v);}}
else{let v=ev(a);if(I(v))return v;v=num(v);if(I(v))return v;s.push(v);}}
if(f=="SUM"){let t=0;for(let x of s){t+=x;if(!isFinite(t))return E("#NUM!");}return t;}
if(f=="AVERAGE"){if(!s.length)return E("#DIV/0!");let t=0;for(let x of s){t+=x;if(!isFinite(t))return E("#NUM!");}return t/s.length;}
return s.length?(f=="MIN"?Math.min(...s):Math.max(...s)):0;}
if(f=="COUNT"){if(!A.length)return E("#VALUE!");let c=0;
for(let a of A){if(a[0]=="r"||a[0]=="R"){for(let q of cO(a))if(typeof vC(q[0],q[1])=="number")c++;}
else{let v=ev(a);if(I(v))continue;
if(typeof v=="number")c++;else if(typeof v=="boolean")c++;else if(typeof v=="string"&&!I(num(v)))c++;}}
return c;}
if(f=="IF"){if(A.length<2||A.length>3)return E("#VALUE!");
let c=ev(A[0]);if(I(c))return c;c=boo(c);if(I(c))return c;
return c?ev(A[1]):A.length==3?ev(A[2]):false;}
if(f=="VLOOKUP"){if(A.length<3||A.length>4)return E("#VALUE!");
let v=ev(A[0]);if(I(v))return v;if(v===null)return E("#N/A");
if(A[1][0]!="r"&&A[1][0]!="R")return E("#VALUE!");
let col=ev(A[2]);if(I(col))return col;col=itg(col);if(I(col))return col;
let ap=true;if(A.length==4){ap=ev(A[3]);if(I(ap))return ap;ap=boo(ap);if(I(ap))return ap;}
if(col<1)return E("#VALUE!");let w=dO(A[1])[0];if(col>w)return E("#REF!");
let c1,r1;if(A[1][0]=="r"){c1=A[1][1];r1=A[1][2];}else{c1=Math.min(A[1][1],A[1][3]);r1=Math.min(A[1][2],A[1][4]);}
let h=dO(A[1])[1],L=[];for(let r=r1;r<r1+h;r++)L.push([c1,r]);
let p=lk(v,L,ap?1:0);if(p<0)return E("#N/A");
return vC(c1+col-1,r1+p);}
if(f=="INDEX"){if(A.length<2||A.length>3)return E("#VALUE!");
if(A[0][0]!="r"&&A[0][0]!="R")return E("#VALUE!");
let wh=dO(A[0]),w=wh[0],h=wh[1],c1,r1;
if(A[0][0]=="r"){c1=A[0][1];r1=A[0][2];}else{c1=Math.min(A[0][1],A[0][3]);r1=Math.min(A[0][2],A[0][4]);}
let row,col;
if(A.length==2){let a=ev(A[1]);if(I(a))return a;a=itg(a);if(I(a))return a;
if(h==1&&w>1){row=1;col=a;}else{row=a;col=1;}}
else{let a=ev(A[1]);if(I(a))return a;a=itg(a);if(I(a))return a;
let b=ev(A[2]);if(I(b))return b;b=itg(b);if(I(b))return b;row=a;col=b;}
if(row<1||col<1)return E("#VALUE!");if(row>h||col>w)return E("#REF!");
return vC(c1+col-1,r1+row-1);}
if(f=="MATCH"){if(A.length<2||A.length>3)return E("#VALUE!");
let v=ev(A[0]);if(I(v))return v;if(v===null)return E("#N/A");
if(A[1][0]!="r"&&A[1][0]!="R")return E("#VALUE!");
let ty=1;if(A.length==3){ty=ev(A[2]);if(I(ty))return ty;ty=itg(ty);if(I(ty))return ty;ty=ty>0?1:ty<0?-1:0;}
let wh=dO(A[1]);if(wh[0]>1&&wh[1]>1)return E("#N/A");
let p=lk(v,cO(A[1]),ty);if(p<0)return E("#N/A");return p+1;}
if(f=="CONCAT"){if(!A.length)return E("#VALUE!");let o="";
for(let a of A){if(a[0]=="r"||a[0]=="R"){for(let q of cO(a)){let v=vC(q[0],q[1]);if(I(v))return v;o+=txt(v);}}
else{let v=ev(a);if(I(v))return v;o+=txt(v);}}
return o;}
if(f=="LEFT"||f=="RIGHT"){if(A.length<1||A.length>2)return E("#VALUE!");
let t=ev(A[0]);if(I(t))return t;t=txt(t);let x=1;
if(A.length==2){x=ev(A[1]);if(I(x))return x;x=itg(x);if(I(x))return x;}
if(x<0)return E("#VALUE!");
return f=="LEFT"?t.slice(0,x):x==0?"":t.slice(-x);}
if(f=="LEN"){if(A.length!=1)return E("#VALUE!");let t=ev(A[0]);if(I(t))return t;return txt(t).length;}
if(f=="DATE"){if(A.length!=3)return E("#VALUE!");
let y=ev(A[0]);if(I(y))return y;y=itg(y);if(I(y))return y;
let m=ev(A[1]);if(I(m))return m;m=itg(m);if(I(m))return m;
let d=ev(A[2]);if(I(d))return d;d=itg(d);if(I(d))return d;
if(y<1900||y>9999)return E("#NUM!");let s=dS(y,m,d);
if(s<61||s>2958465)return E("#NUM!");return s;}
if(f=="YEAR"||f=="MONTH"||f=="DAY"){if(A.length!=1)return E("#VALUE!");
let s=ev(A[0]);if(I(s))return s;s=num(s);if(I(s))return s;s=Math.floor(s);
if(s<61||s>2958465)return E("#NUM!");let g=civ(s-25569);
return f=="YEAR"?g[0]:f=="MONTH"?g[1]:g[2];}
return E("#NAME?");}
function cR(n,o){let t=n[0];
if(t=="r"){let r=RS(n[1],n[2]),c=C.get(r);if(c&&c.a)o.add(r);}
else if(t=="R"){let a=Math.min(n[1],n[3]),b=Math.max(n[1],n[3]),c=Math.min(n[2],n[4]),d=Math.max(n[2],n[4]);
for(let[r,x]of C)if(x.a&&x.c>=a&&x.c<=b&&x.r>=c&&x.r<=d)o.add(r);}
else if(t=="o"){cR(n[2],o);cR(n[3],o);}
else if(t=="u")cR(n[2],o);
else if(t=="p")cR(n[1],o);
else if(t=="c")for(let a of n[2])cR(a,o);}
function fmt(v){if(v===null)return"0";if(I(v))return v.e;if(typeof v=="number")return String(v);
if(typeof v=="string")return JSON.stringify(v);return v?"TRUE":"FALSE";}
function run(){for(let id of RD(IN)){let wb;
try{wb=RF(IN+"/"+id+"/workbook.txt","utf8");}catch(e){continue;}
C=new Map();
for(let ln of wb.split("\n")){if(!ln)continue;let q=ln.indexOf("\t"),rf=ln.slice(0,q),ct=ln.slice(q+1);
let m=rf.match(/^([A-Z])(\d+)$/);if(!m)continue;let cl={c:m[1].charCodeAt(0)-65,r:+m[2]-1};
if(ct[0]=="="){cl.a=P(T(ct.slice(1)));}
else if(ct[0]=="'")cl.v=ct.slice(1);
else if(ct=="TRUE")cl.v=true;
else if(ct=="FALSE")cl.v=false;
else if(/^-?\d+(\.\d+)?$/.test(ct))cl.v=+ct;
else cl.v=ct;
C.set(rf,cl);}
let aj=new Map();
for(let[rf,cl]of C){if(!cl.a)continue;let s=new Set();cR(cl.a,s);aj.set(rf,s);}
Y=new Set();
for(let rf of aj.keys()){let sn=new Set(),st=[...aj.get(rf)];
while(st.length){let x=st.pop();if(x===rf){Y.add(rf);break;}if(sn.has(x))continue;sn.add(x);
for(let z of(aj.get(x)||[]))st.push(z);}}
Mm=new Map();let out=[];
for(let[rf,cl]of C){if(!cl.a)continue;out.push(rf+"\t"+fmt(val(rf)));}
MK(OU+"/"+id,{recursive:true});
WF(OU+"/"+id+"/values.txt",out.length?out.join("\n")+"\n":"",{mode:0o644});}}
run();
