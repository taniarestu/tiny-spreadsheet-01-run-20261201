import{readFileSync as a,writeFileSync as b,mkdirSync as c,readdirSync as d}from"fs";
const E=e=>({e});
let G,H;
const{MAKEFUN_INPUT_DIR:K="/input",MAKEFUN_OUTPUT_DIR:L="/output"}=process.env;
const S=(x,y)=>String.fromCharCode(65+x)+(y+1);
function T(s){let t=[];const r=/\s+|"(?:[^"]|"")*"|[A-Za-z$]+\d*|\d+(?:\.\d+)?|<>|<=|>=|[=<>+\-*/^%(),:&]/g;
for(let m of s.matchAll(r)){let x=m[0];
if(/^\s/.test(x))continue;
if(x[0]=='"'){t.push(["s",x.slice(1,-1).replace(/""/g,'"')]);}
else if(/^\d/.test(x))t.push(["n",+x]);
else if(/^[A-Za-z$]/.test(x)){let y=x.replace(/\$/g,""),u=y.toUpperCase();
if(y[1]>="0"&&y[1]<="9")t.push(["r",u.charCodeAt(0)-65,+u.slice(1)-1]);else t.push(["i",u]);}
else t.push(["o",x]);}
return t;}
const PR={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
function P(t){let p=0;const k=()=>t[p],n=()=>t[p++],y=o=>{let a=k();return a?.[0]=="o"&&a[1]==o;};
function q(){let a=k();
if(!a)throw E("#VALUE!");
if(a[0]=="n"){n();return["n",a[1]];}
if(a[0]=="s"){n();return["s",a[1]];}
if(a[0]=="r"){n();let x=["r",a[1],a[2]];
if(y(":")){n();let b=n();return["R",x[1],x[2],b[1],b[2]];}
return x;}
if(a[0]=="i"){n();
let b={TRUE:1,FALSE:0}[a[1]];if(b!==undefined)return["b",b];
if(y("(")){n();let A=[];
while(!y(")")){A.push(m(1));if(!y(","))break;n();}
if(y(")"))n();
return["c",a[1],A];}
throw E("#NAME?");}
if(y("(")){n();let e=m(1);if(y(")"))n();return e;}
throw E("#VALUE!");}
function g(){if(y("-")||y("+")){let o=k()[1];n();return["u",o,g()];}let x=q();while(y("%")){n();x=["p",x];}return x;}
function m(mp){let l=g();for(;;){let a=k(),w=a&&a[0]=="o"?PR[a[1]]:undefined;if(w===undefined||w<mp)break;n();l=["o",a[1],l,m(w+1)];}return l;}
return m(1);}
function N(v){if(typeof v!="string")return typeof v=="number"?v:v?1:0;
let t=v.trim(),p=t.endsWith("%");if(p)t=t.slice(0,-1);
if(!/^[+-]?\d*\.?\d+([eE][+-]?\d+)?$/.test(t))throw E("#VALUE!");return p?+t/100:+t;}
function O(v){return typeof v=="string"?v:v===null?"":typeof v=="boolean"?(v?"TRUE":"FALSE"):""+ +v.toPrecision(15);}
function U(v){if(typeof v!="string")return!!v;
let r={true:true,false:false}[v.toLowerCase()];if(r===undefined)throw E("#VALUE!");return r;}
function GI(a){return Math.trunc(N(ev(a)));}
function AR(A,a,b){if(A.length<a||A.length>b)throw E("#VALUE!");}
function BD(s){if(!(s>=61&&s<=2958465))throw E("#NUM!");}
function XY(n){let a=n[1],b=n[0]=="r"?n[1]:n[3],c=n[2],d=n[0]=="r"?n[2]:n[4],x=Math.min(a,b),y=Math.min(c,d);
return[x,y,Math.abs(b-a)+1,Math.abs(d-c)+1];}
function Z(v){return{number:0,string:1}[typeof v]??2;}
function C(a,b){
if(a===null)a=typeof b=="number"?0:typeof b=="string"?"":false;
if(b===null)b=typeof a=="number"?0:typeof a=="string"?"":false;
let x=Z(a),y=Z(b);if(x!==y)return x-y;
if(x==0)return(a>b)-(a<b);
if(x==1){let s=a.toLowerCase(),t=b.toLowerCase();return(s>t)-(s<t);}
return a-b;}
function cO(n){if(n[0]=="r")return[S(n[1],n[2])];
let q=XY(n),o=[];
for(let r=q[1];r<q[1]+q[3];r++)for(let c=q[0];c<q[0]+q[2];c++)o.push(S(c,r));return o;}
function val(r){let c=G.get(r);if(!c)return null;if(!c.a)return c.v;
if(H.has(r))return H.get(r);
if(c.j)throw E("#CIRC!");
let v=ev(c.a);return H.set(r,v),v;}
function ev(n){let t=n[0];
if(t=="n"||t=="s"||t=="b")return t=="b"?n[1]===1:n[1];
if(t=="r")return val(S(n[1],n[2]));
if(t=="R")throw E("#VALUE!");
if(t=="u"){let x=ev(n[2]);return n[1]=="+"?x:-N(x)||0;}
if(t=="p")return N(ev(n[1]))/100;
if(t=="o"){let o=n[1],l=ev(n[2]),r=ev(n[3]);
if(o=="&")return O(l)+O(r);
let i=["=","<>","<",">","<=",">="].indexOf(o);
if(i>=0){let c=C(l,r);return[c==0,c!=0,c<0,c>0,c<=0,c>=0][i];}
l=N(l);r=N(r);let v={"+":l+r,"-":l-r,"*":l*r}[o];
if(v===undefined){if(o=="/"){if(r==0)throw E("#DIV/0!");v=l/r;}
else{if(l==0&&r==0)throw E("#NUM!");if(l==0&&r<0)throw E("#DIV/0!");v=Math.pow(l,r);}}
if(!isFinite(v))throw E("#NUM!");return v;}
return cl(n);}
function lk(v,L,ty){let b=-1;
for(let i=0;i<L.length;i++){let x;
try{x=val(L[i]);}catch(e){continue;}
if(x===null||Z(x)!==Z(v))continue;let c=C(x,v);
if(ty==0){if(c==0)return i;}
else if(c*ty<=0)b=i;else break;}
return b;}
function RX(n){if(n[0]!="r"&&n[0]!="R")throw E("#VALUE!");return XY(n);}
function cl(n){let f=n[1],A=n[2];
if(f=="SUM"||f=="AVERAGE"||f=="MIN"||f=="MAX"){if(!A.length)throw E("#VALUE!");let s=[];
for(let a of A){if(a[0]=="r"||a[0]=="R"){for(let q of cO(a)){let v=val(q);if(typeof v=="number")s.push(v);}}
else s.push(N(ev(a)));}
if(f=="MIN")return s.length?Math.min(...s):0;
if(f=="MAX")return s.length?Math.max(...s):0;
if(f=="AVERAGE"&&!s.length)throw E("#DIV/0!");
let t=0;for(let x of s){t+=x;if(!isFinite(t))throw E("#NUM!");}
return f=="SUM"?t:t/s.length;}
if(f=="COUNT"){if(!A.length)throw E("#VALUE!");let c=0;
for(let a of A){if(a[0]=="r"||a[0]=="R"){for(let q of cO(a)){let v;try{v=val(q);}catch(e){continue;}if(typeof v=="number")c++;}}
else{let v;try{v=ev(a);}catch(e){continue;}
if(typeof v=="number"||typeof v=="boolean")c++;
else if(typeof v=="string")try{N(v);c++;}catch(e){}}}
return c;}
if(f=="IF"){AR(A,2,3);
let c=U(ev(A[0]));
return c?ev(A[1]):A.length==3?ev(A[2]):false;}
if(f=="VLOOKUP"){AR(A,3,4);
let v=ev(A[0]);if(v===null)throw E("#N/A");
let col=GI(A[2]);
let ap=A.length==4?U(ev(A[3])):true;
if(col<1)throw E("#VALUE!");let q=RX(A[1]),c1=q[0],r1=q[1],w=q[2],h=q[3];if(col>w)throw E("#REF!");
let p=lk(v,cO(["R",c1,r1,c1,r1+h-1]),ap?1:0);if(p<0)throw E("#N/A");
return val(S(c1+col-1,r1+p));}
if(f=="INDEX"){AR(A,2,3);
let q=RX(A[0]),c1=q[0],r1=q[1],w=q[2],h=q[3],row,col;
if(A.length==2){let a=GI(A[1]);row=h==1&&w>1?1:a;col=h==1&&w>1?a:1;}
else{row=GI(A[1]);col=GI(A[2]);}
if(row<1||col<1)throw E("#VALUE!");if(row>h||col>w)throw E("#REF!");
return val(S(c1+col-1,r1+row-1));}
if(f=="MATCH"){AR(A,2,3);
let v=ev(A[0]);if(v===null)throw E("#N/A");
let ty=1;if(A.length==3)ty=Math.sign(GI(A[2]));
let q=RX(A[1]);if(q[2]>1&&q[3]>1)throw E("#N/A");
let p=lk(v,cO(A[1]),ty);if(p<0)throw E("#N/A");return p+1;}
if(f=="CONCAT"){if(!A.length)throw E("#VALUE!");let o="";
for(let a of A){if(a[0]=="r"||a[0]=="R"){for(let q of cO(a))o+=O(val(q));}
else o+=O(ev(a));}
return o;}
if(f=="LEFT"||f=="RIGHT"){AR(A,1,2);
let t=O(ev(A[0])),x=1;
if(A.length==2)x=GI(A[1]);
if(x<0)throw E("#VALUE!");
return f=="LEFT"?t.slice(0,x):x==0?"":t.slice(-x);}
if(f=="LEN"){AR(A,1,1);return O(ev(A[0])).length;}
if(f=="DATE"){AR(A,3,3);
let y=GI(A[0]),m=GI(A[1]),d=GI(A[2]);
if(y<1900||y>9999)throw E("#NUM!");let s=(Date.UTC(y,m-1,d)+22091616e5)/864e5;
BD(s);return s;}
if(f=="YEAR"||f=="MONTH"||f=="DAY"){AR(A,1,1);
let s=Math.floor(N(ev(A[0])));
BD(s);let g=new Date(s*864e5-22091616e5);
return f=="YEAR"?g.getUTCFullYear():f=="MONTH"?g.getUTCMonth()+1:g.getUTCDate();}
throw E("#NAME?");}
function cR(n,o){let t=n[0];
if(t=="r"||t=="R"){for(let r of cO(n)){if(G.get(r)?.a)o.add(r);}}
else if(t=="o"){cR(n[2],o);cR(n[3],o);}
else if(t=="u")cR(n[2],o);
else if(t=="p")cR(n[1],o);
else if(t=="c")for(let a of n[2])cR(a,o);}
function fmt(v){return v===null?"0":v&&typeof v=="object"?v.e:typeof v=="number"?""+v:typeof v=="string"?JSON.stringify(v):v?"TRUE":"FALSE";}
function run(){for(let id of d(K)){let wb;
try{wb=a(K+"/"+id+"/workbook.txt","utf8");}catch(e){continue;}
G=new Map();
for(let ln of wb.split("\n")){if(!ln)continue;let[rf,ct]=ln.split("\t");
let cl={};
if(ct[0]=="=")cl.a=P(T(ct.slice(1)));
else if(ct[0]=="'")cl.v=ct.slice(1);
else cl.v=ct=="TRUE"?true:ct=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;
G.set(rf,cl);}
for(let[rf,cl]of G){if(!cl.a)continue;cl.s=new Set();cR(cl.a,cl.s);}
for(let[rf,cl]of G){if(!cl.s)continue;let s=new Set(),q=[rf];
while(q.length){let x=q.pop();if(s.has(x))continue;s.add(x);
for(let z of(G.get(x)?.s||[])){if(z==rf)cl.j=1;q.push(z);}}}
H=new Map();let out="";
for(let[rf,cl]of G){if(!cl.a)continue;let v;try{v=val(rf);}catch(e){v=e;}
out+=rf+"\t"+fmt(v)+"\n";}
c(L+"/"+id,{recursive:true});
b(L+"/"+id+"/values.txt",out,{mode:0o644});}}
run();
