import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,U=Math.trunc,
ER=v=>v&&typeof v=='object'&&typeof v.e=='string',
E=c=>{throw{e:c}},
FI=x=>isFinite(x)?x:E(Y),
A='#VALUE!',B='#N/A',Y='#NUM!',Z='#DIV/0!',Q='#NAME?',
TN=v=>typeof v=='number'?v:v===null?0:typeof v=='boolean'?v?1:0:(m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v))?m[2]?+m[1]/100:+m[1]:E(A),
TS=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15)),
TB=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!==0:(m=v.toUpperCase())=='TRUE'?true:m=='FALSE'?false:E(A),
RK=v=>typeof v=='number'?0:typeof v=='string'?1:2,
BL=(v,t)=>v===null?(typeof t=='number'?0:typeof t=='string'?'':false):v,
OR=(a,b)=>{a=BL(a,b);b=BL(b,a);const x=RK(a),y=RK(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0},
EP2=Date.UTC(1899,11,30),
T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let m;
function P(s){let t=[],x,i=0,cm=pc;T.lastIndex=0;while(T.lastIndex<s.length&&(x=T.exec(s)))t.push(x);
const op=v=>t[i]?.[5]===v;
const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
for(const o of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])cm=bin(cm,o);
function pc(){let a=un();for(;op('%');i++)a=['p',0,a];return a}
function un(){if(op('-')||op('+'))return['n',t[i++][5],un()];return pr()}
function pr(){const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replace(/""/g,'"')];
if(x[3]){const z=x[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]),p=z[0],q=z[1]||p;return['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])],!z[1]]}
if(x[4]){const w=x[4].toUpperCase(),a=[];if(!op('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['d',w];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['f',w,a]}
const e=cm();return i++,e}
return cm()}
function WB(text){
const M=[];
for(const ln of text.split('\n')){if(!ln)continue;const[rf,s]=ln.split('\t'),c=rf.charCodeAt(0)-64,r=+rf.slice(1),x={c,r,n:rf};
if(s[0]=='='){x.f=1;x.a=P(s.slice(1))}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M[r*32+c]=x}
const Fs=M.filter(x=>x&&x.f);
const W=(n,o)=>{if(n[0]=='g')o.push(n[1]);else if(n[0]=='b'){W(n[2],o);W(n[3],o)}else if(n[0]=='n'||n[0]=='p')W(n[2],o);else if(n[0]=='f')for(const a of n[2])W(a,o)};
for(const f of Fs){const rs=[];W(f.a,rs);const s=new Set();for(const q of rs)for(const g of Fs)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])s.add(g);f.d=s}
const C=new Set();
for(const f of Fs){const st=[f];f.t=f;let c=false;while(st.length){const x=st.pop();for(const w of x.d){if(w===f){c=true;break}if(w.t!==f){w.t=f;st.push(w)}}}if(c)C.add(f)}
const G=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.f)return x.v;if(C.has(x))E('#CIRC!');if(x.v===undefined)x.v=V(x.a)??0;return x.v};
const CO=q=>{let o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++){try{o.push(G(c,r))}catch(e){if(!ER(e))throw e;o.push(e)}}return o};
const LK=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||ER(x)||RK(x)!=RK(v))continue;const o=OR(x,v);if(t==0){if(o==0)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const RC=n=>n[0]=='g'?n[1]:null;
const AC=(a,l,h)=>{if(a.length<l||a.length>h)E(A)};
const N=a=>{let o=[];for(const n of a){const q=RC(n);if(q){for(const v of CO(q)){if(ER(v))E(v.e);if(typeof v=='number')o.push(v)}}else o.push(TN(V(n)))}return o};
const SD=(a,l)=>{AC(a,1,2);const t=TS(V(a[0]));const n=a.length==2?U(TN(V(a[1]))):1;if(n<0)E(A);return l?t.slice(0,n):n==0?'':t.slice(-n)};
const PT=(a,k)=>{AC(a,1,1);let n=Math.floor(TN(V(a[0])));if(n<61||n>2958465)E(Y);const g=new Date(EP2+n*864e5);return[g.getUTCFullYear(),g.getUTCMonth()+1,g.getUTCDate()][k]};
const F={
SUM:a=>FI(N(a).reduce((s,y)=>s+y,0)),
AVERAGE:a=>{const x=N(a);return x.length?FI(x.reduce((s,y)=>s+y,0)/x.length):E(Z)},
MIN:a=>{const x=N(a);return x.length?Math.min(...x):0},
MAX:a=>{const x=N(a);return x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=RC(x);if(q){for(const v of CO(q))if(typeof v=='number')n++}else{try{const v=V(x);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'&&!ER(TN(v)))n++}catch(e){}}}return n},
IF:a=>{AC(a,2,3);return TB(V(a[0]))?V(a[1]):a.length==3?V(a[2]):false},
VLOOKUP:a=>{AC(a,3,4);const v=V(a[0]);if(v===null)E(B);const q=RC(a[1]);if(!q)E(A);const c=U(TN(V(a[2])));const ap=a.length==4?TB(V(a[3])):true;if(c<1)E(A);if(c>q[2]-q[0]+1)E('#REF!');const k=LK(v,CO([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?E(B):G(q[0]+c-1,q[1]+k)},
INDEX:a=>{AC(a,2,3);const q=RC(a[0]);if(!q)E(A);let r=U(TN(V(a[1]))),c=1;if(a.length==3)c=U(TN(V(a[2])));else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)E(A);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)E('#REF!');return G(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{AC(a,2,3);const v=V(a[0]);if(v===null)E(B);const q=RC(a[1]);if(!q)E(A);let t=1;if(a.length==3)t=Math.sign(U(TN(V(a[2]))));if(q[1]!=q[3]&&q[0]!=q[2])E(B);const k=LK(v,CO(q),t);return k<0?E(B):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=RC(x);for(const v of q?CO(q):[V(x)]){if(ER(v))E(v.e);s+=TS(v)}}return s},
LEFT:a=>SD(a,1),RIGHT:a=>SD(a,0),
LEN:a=>{AC(a,1,1);return TS(V(a[0])).length},
DATE:a=>{AC(a,3,3);const[y,mo,d]=a.map(x=>U(TN(V(x))));if(y<1900||y>9999)E(Y);const s=(Date.UTC(y,mo-1,d)-EP2)/864e5;return s<61||s>2958465?E(Y):s},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)};
const BI=(o,a,b)=>{
if(o=='&')return TS(a)+TS(b);
if(o>'/'&&o<'^'){const r=OR(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}
const x=TN(a),y=TN(b);
if(o!='^'&&o!='/')return o=='+'?FI(x+y):o=='-'?FI(x-y):FI(x*y);
if(o=='/')return y==0?E(Z):FI(x/y);
if(x==0&&y<=0)E(y?Z:Y);const p=Math.pow(x,y);return p!=p?E(Y):FI(p)};
const V=n=>{const k=n[0];
if(k=='l')return n[1];
if(k=='g')return n[2]?G(n[1][0],n[1][1]):E(A);
if(k=='d')E(Q);
if(k=='n'){if(n[1]=='+')return V(n[2]);const x=TN(V(n[2]));return x==0?0:-x}
if(k=='p')return TN(V(n[2]))/100;
if(k=='f'){const f=F[n[1]];return f?f(n[2]):E(Q)}
return BI(n[1],V(n[2]),V(n[3]))};
const FM=v=>ER(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
return Fs.map(x=>{let v;try{v=G(x.c,x.r)}catch(e){v=e}return x.n+'\t'+FM(v)+'\n'}).join('')}
for(const id of b(I)){const o=O+'/'+id;a(o,{recursive:true});d(o+'/values.txt',WB(c(I+'/'+id+'/workbook.txt','utf8')))}
