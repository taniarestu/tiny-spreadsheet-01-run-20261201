import{readFileSync as a,writeFileSync as b,mkdirSync as c,readdirSync as d}from"fs";
const E=e=>({e}),J="#VALUE!",Q="#DIV/0!",W="#NUM!",Y="#N/A",I="#REF!",V="#NAME?",D="#CIRC!",M=Math;
let G,H;
const{MAKEFUN_INPUT_DIR:K="/input",MAKEFUN_OUTPUT_DIR:L="/output"}=process.env;
const S=(x,y)=>String.fromCharCode(65+x)+(y+1);
function T(s){let t=[];const r=/"([^"]|"")*"|[A-Za-z$]+\d*|\d+(\.\d+)?|<>|<=|>=|[=<>+*/^%(),:&-]/g;
for(let m of s.matchAll(r)){let x=m[0];
if(x[0]=='"')t.push(["s",x.slice(1,-1).replace(/""/g,'"')]);
else if(!isNaN(x[0]))t.push(["n",+x]);
else if(/^[A-Za-z$]/.test(x)){let y=x.replace(/\$/g,""),u=y.toUpperCase();
if(!isNaN(y[1]))t.push(["r",u.charCodeAt(0)-65,+u.slice(1)-1]);else t.push(["i",u]);}
else t.push(["o",x]);}
return t;}
const PR={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
function P(t){let p=0;const k=()=>t[p],n=()=>t[p++],y=o=>{let a=k();return a?.[0]=="o"&&a[1]==o;};
function q(){let a=k();
if(!a)throw E(J);
if("ns".includes(a[0])){n();return[a[0],a[1]];}
if(a[0]=="r"){n();let x=["r",a[1],a[2]];
if(y(":")){n();let b=n();return["R",x[1],x[2],b[1],b[2]];}
return x;}
if(a[0]=="i"){n();
let b={TRUE:true,FALSE:false}[a[1]];if(b!=null)return["b",b];
if(y("(")){n();let A=[];
while(!y(")")){A.push(m(1));if(!y(","))break;n();}
if(y(")"))n();
return["c",a[1],A];}
throw E(V);}
if(y("(")){n();let e=m(1);if(y(")"))n();return e;}
throw E(J);}
function g(){if(y("-")|y("+")){let o=k()[1];n();return["u",o,g()];}let x=q();while(y("%")){n();x=["p",x];}return x;}
function m(mp){let l=g();for(;;){let a=k(),w=PR[a?.[1]];if(w==null|w<mp)break;n();l=["o",a[1],l,m(w+1)];}return l;}
return m(1);}
function N(v){if(typeof v!="string")return v==null?0:+v;
let t=v.trim(),p=t.at(-1)=="%";if(p)t=t.slice(0,-1);
if(!/^[+-]?\d*\.?\d+([eE][+-]?\d+)?$/.test(t))throw E(J);return p?+t/100:+t;}
function O(v){return typeof v=="string"?v:v==null?"":typeof v=="boolean"?(v?"TRUE":"FALSE"):""+ +v.toPrecision(15);}
function U(v){if(typeof v!="string")return!!v;
let r={true:true,false:false}[v.toLowerCase()];if(r==null)throw E(J);return r;}
function GI(a){return M.trunc(N(ev(a)));}
function AR(A,a,b){if(A.length<a|A.length>b)throw E(J);}
function BD(s){if(s<61||s>2958465)throw E(W);}
function XY(n){let r=n[0]=="r",a=n[1],b=r?n[1]:n[3],c=n[2],d=r?n[2]:n[4];return[M.min(a,b),M.min(c,d),M.abs(b-a)+1,M.abs(d-c)+1];}
function Z(v){return{number:0,string:1}[typeof v]??2;}
function C(a,b){
if(a==null)a=[0,"",false][Z(b)];
if(b==null)b=[0,"",false][Z(a)];
let x=Z(a),y=Z(b);if(x!==y)return x-y;
if(x==0)return(a>b)-(a<b);
if(x==1){let s=a.toLowerCase(),t=b.toLowerCase();return(s>t)-(s<t);}
return a-b;}
function cO(n){let q=XY(n),o=[];for(let i=0;i<q[2]*q[3];i++)o.push(S(q[0]+i%q[2],q[1]+(i/q[2]|0)));if(o.some(q=>H[q]==val))throw E(D);return o;}
function val(r){let c=G.get(r);if(!c)return null;if(!c.a)return c.v;
let v=H[r];if(v!==undefined){if(v==val||v.e)throw v==val?E(D):v;return v;}
H[r]=val;
try{v=ev(c.a);return H[r]=v;}catch(e){throw H[r]=e;}}
function ev(n){let t=n[0];
if("nsb".includes(t))return n[1];
if(t=="r")return val(S(n[1],n[2]));
if(t=="R")throw E(J);
if(t=="u"){let x=ev(n[2]);return n[1]=="+"?x:-N(x)||0;}
if(t=="p")return N(ev(n[1]))/100;
if(t=="o"){let o=n[1],l=ev(n[2]),r=ev(n[3]);
if(o=="&")return O(l)+O(r);
let i=["=","<>","<",">","<=",">="].indexOf(o);
if(i>=0){let c=C(l,r);return[c==0,c!=0,c<0,c>0,c<=0,c>=0][i];}
l=N(l);r=N(r);let v={"+":l+r,"-":l-r,"*":l*r}[o];
if(v===undefined){if(o=="/"){if(!r)throw E(Q);v=l/r;}
else{if(!l&&(!r||r<0))throw E(!r?W:Q);v=M.pow(l,r);}}
if(!isFinite(v))throw E(W);return v;}
return cl(n);}
function lk(v,L,ty){let b=-1;
for(let i=0;i<L.length;i++){let x;
try{x=val(L[i]);}catch(e){continue;}
if(x==null|Z(x)!=Z(v))continue;let c=C(x,v);
if(!ty){if(!c)return i;}else if(c*ty<=0)b=i;else break;}
return b;}
function RX(n){if(!"rR".includes(n[0]))throw E(J);return XY(n);}
function cl(n){let f=n[1],A=n[2];
if(/^(SUM|AVERAGE|MIN|MAX)$/.test(f)){if(!A.length)throw E(J);let s=[];
for(let a of A){if("rR".includes(a[0])){for(let q of cO(a)){let v=val(q);if(typeof v=="number")s.push(v);}}
else s.push(N(ev(a)));}
if(f[0]=="M")return s.length?M[f.toLowerCase()](...s):0;
if(f[0]=="A"&&!s.length)throw E(Q);
let t=0;for(let x of s){t+=x;if(!isFinite(t))throw E(W);}
return f=="SUM"?t:t/s.length;}
if(f=="COUNT"){if(!A.length)throw E(J);let c=0;
for(let a of A){if("rR".includes(a[0])){for(let q of cO(a)){let v;try{v=val(q);}catch(e){continue;}if(typeof v=="number")c++;}}
else{let v;try{v=ev(a);}catch(e){continue;}
if(typeof v=="string")try{N(v);c++;}catch(e){}else if(v!==null)c++;}}
return c;}
if(f=="IF"){AR(A,2,3);
let c=U(ev(A[0]));
return c?ev(A[1]):A[2]?ev(A[2]):false;}
if(f=="VLOOKUP"){AR(A,3,4);
let v=ev(A[0]);if(v==null)throw E(Y);
let col=GI(A[2]);
let ap=!A[3]||U(ev(A[3]));
if(col<1)throw E(J);let[c1,r1,w,h]=RX(A[1]);if(col>w)throw E(I);
let p=lk(v,cO(["R",c1,r1,c1,r1+h-1]),+ap);if(p<0)throw E(Y);
return val(S(c1+col-1,r1+p));}
if(f=="INDEX"){AR(A,2,3);
let[c1,r1,w,h]=RX(A[0]),row,col;
if(A.length==2){let a=GI(A[1]),s=h==1&w>1;row=s?1:a;col=s?a:1;}
else{row=GI(A[1]);col=GI(A[2]);}
if(row<1|col<1)throw E(J);if(row>h|col>w)throw E(I);
return val(S(c1+col-1,r1+row-1));}
if(f=="MATCH"){AR(A,2,3);
let v=ev(A[0]);if(v==null)throw E(Y);
let ty=A[2]?M.sign(GI(A[2])):1;
let[,,w,h]=RX(A[1]);if(w>1&h>1)throw E(Y);
let p=lk(v,cO(A[1]),ty);if(p<0)throw E(Y);return p+1;}
if(f=="CONCAT"){if(!A.length)throw E(J);let o="";
for(let a of A){if("rR".includes(a[0])){for(let q of cO(a))o+=O(val(q));}
else o+=O(ev(a));}
return o;}
if(f=="LEFT"|f=="RIGHT"){AR(A,1,2);
let t=O(ev(A[0])),x=1;
if(A[1])x=GI(A[1]);
if(x<0)throw E(J);
return f=="LEFT"?t.slice(0,x):x==0?"":t.slice(-x);}
if(f=="LEN"){AR(A,1,1);return O(ev(A[0])).length;}
if(f=="DATE"){AR(A,3,3);
let y=GI(A[0]),m=GI(A[1]),d=GI(A[2]);
if(y<1900|y>9999)throw E(W);let s=(Date.UTC(y,m-1,d)+22091616e5)/864e5;
BD(s);return s;}
if(/^(YEAR|MONTH|DAY)$/.test(f)){AR(A,1,1);
let s=M.floor(N(ev(A[0])));
BD(s);let g=new Date(s*864e5-22091616e5);
return f=="YEAR"?g.getUTCFullYear():f=="MONTH"?g.getUTCMonth()+1:g.getUTCDate();}
throw E(V);}
function fmt(v){return v==null?"0":v.e||(typeof v=="number"?""+v:typeof v=="string"?JSON.stringify(v):v?"TRUE":"FALSE");}
function run(){for(let id of d(K)){let wb;
try{wb=a(K+"/"+id+"/workbook.txt","utf8");}catch(e){continue;}
G=new Map();
for(let ln of wb.split("\n")){if(!ln)continue;let[rf,ct]=ln.split("\t");
let cl={};
if(ct[0]=="=")cl.a=P(T(ct.slice(1)));
else if(ct[0]=="'")cl.v=ct.slice(1);
else cl.v={TRUE:true,FALSE:false}[ct]??(/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct);
G.set(rf,cl);}
H={};let out="";
for(let[rf,cl]of G){if(!cl.a)continue;let v;try{v=val(rf);}catch(e){v=e;}
out+=rf+"\t"+fmt(v)+"\n";}
c(L+"/"+id,{recursive:true});
b(L+"/"+id+"/values.txt",out);}}
run();
