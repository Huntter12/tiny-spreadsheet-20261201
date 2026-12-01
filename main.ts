import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,E=c=>({e:c}),X=v=>v&&v.e;
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([\w.]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const parse=s=>{const t=[...s.matchAll(R)];let i=0;
const o=v=>t[i]?.[5]===v,b=(n,x)=>()=>{let a=n();while(x.includes(t[i]?.[5]))a=[t[i++][5],a,n()];return a;};
const p=()=>{const e=t[i++];
if(e[1]||e[2])return e[1]?+e[1]:e[2].slice(1,-1).replaceAll('""','"');
if(e[3]){const[a,c]=e[3].replaceAll('$','').split(':').map(at);if(c)return[Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])];return[a[0],a[1]];}
if(e[4]){const w=e[4].toUpperCase();if(o('(')){i++;const a=[];for(;!o(')');a.push(g()))if(o(','))i++;i++;return[0,w,...a];}return w==='TRUE'||w==='FALSE'?w==='TRUE':[-1,w];}
const y=g();i++;return y;};
const u=()=>{let a=o('-')||o('+')?[t[i++][5],u()]:p();while(o('%')){i++;a=['%',a];}return a;};
const g=b(b(b(b(b(u,'^'),'*/'),'+-'),'&'),'<>=<><=>=');
return g();};
const wb=s=>{const M={},P=[];
for(const l of s.split('\n')){if(!l)continue;const[f,c]=l.split('\t'),[a,r]=at(f),x={c:a,r,f};if(c[0]==='=')x.a=parse(c.slice(1));else x.v=c[0]==="'"?c.slice(1):{TRUE:true,FALSE:false}[c]??(/^-?\d+(\.\d+)?$/.test(c)?+c:c);M[r*32+a]=x;if(x.a!==undefined)P.push(x);}
const w=(n,o)=>{if(n&&n.map){if(n[0]>0){if(n.length<3){const y=M[n[1]*32+n[0]];if(y&&y.a!==undefined)o.push(y);}else o.push(...P.filter(y=>y.c>=n[0]&&y.c<=n[2]&&y.r>=n[1]&&y.r<=n[3]));}else for(const v of n)w(v,o);}};
for(const f of P)w(f.a,f.d=[]);
const Y=new Set();
for(const f of P){const e=new Set([f]),t=[...f.d];while(t.length){const x=t.pop();if(x===f){Y.add(f);break;}if(!e.has(x)){e.add(x);t.push(...x.d);}}}
const _v=E('#VALUE!'),_a=E('#N/A'),_n=E('#NUM!'),_d=E('#DIV/0!'),_r=E('#REF!'),_m=E('#NAME?');
const Z=x=>isFinite(x)?x:_n;
const V=(c,r)=>{const x=M[r*32+c];if(!x||x.a===undefined)return x?x.v:null;if(Y.has(x))return E('#CIRC!');return x.v??=ev(x.a)??0;};
const N=v=>{if(v==null||v===+v)return v||0;if(X(v))return v;if(v===!!v)return+v;const m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[2]?+m[1]/100:+m[1]:_v;};
const T=v=>{if(v==null)return '';if(v===v+'')return v;if(X(v))return v;if(v===!!v)return v?'TRUE':'FALSE';return+v.toPrecision(15)+'';};
const B=v=>{if(v===!!v||v==null)return v||false;if(X(v))return v;if(v===+v)return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:_v;};
const K=v=>v===+v?0:v===v+''?1:2;
const z=(v,t)=>v===null?t===+t?0:t===t+''?'':false:v;
const d=(a,b)=>{a=z(a,b);b=z(b,a);const x=K(a),y=K(b);if(x-y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const Q=n=>n.map&&n[0]>0?(n.length>2?n:[...n,...n]):null;
const A=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(V(c,r));return o;};
const U=a=>{const o=[];for(const n of a){const q=Q(n);for(const v of q?A(q):[N(ev(n))]){if(X(v))return v;v===+v&&o.push(v);}}return o;};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||X(x)||K(x)!==K(v))continue;const o=d(x,v);if(!t){if(!o)return k;}else if(t>0?o<=0:o>=0)f=k;else break;}return f;};
const C=(a,l,h)=>a.length>=l&&a.length<=h;
const H=a=>{const v=N(ev(a));return X(v)?v:Math.trunc(v);};
const S=x=>x.reduce((s,v)=>s+v,0);
const Ag=f=>a=>{const x=U(a);return X(x)?x:f(x);};
const fn={
SUM:Ag(x=>Z(S(x))),
AVERAGE:Ag(x=>x.length?Z(S(x)/x.length):_d),
MIN:Ag(x=>x.length?Math.min(...x):0),
MAX:Ag(x=>x.length?Math.max(...x):0),
COUNT:a=>a.reduce((n,x)=>{const q=Q(x);if(q)return n+A(q).filter(v=>v===+v).length;const v=ev(x);return n+(v!==null&&!X(N(v))?1:0);},0),
IF:a=>{const c=C(a,2,3)?B(ev(a[0])):_v;return X(c)?c:c?ev(a[1]):a.length<3?false:ev(a[2]);},
VLOOKUP:a=>{const v=C(a,3,4)?ev(a[0]):_v;if(X(v))return v;if(v===null)return _a;const q=Q(a[1]);if(!q)return _v;const c=H(a[2]);if(X(c))return c;const p=a.length>3?B(ev(a[3])):true;if(X(p))return p;if(c<1)return _v;if(c>q[2]-q[0]+1)return _r;const k=L(v,A([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?_a:V(q[0]+c-1,q[1]+k);},
INDEX:a=>{const q=C(a,2,3)?Q(a[0]):null;if(!q)return _v;let r=H(a[1]);if(X(r))return r;let c=a.length>2?H(a[2]):1;if(X(c))return c;if(a.length<3&&q[1]===q[3]&&q[2]>q[0])c=r,r=1;if(r<1||c<1)return _v;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return _r;return V(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{const v=C(a,2,3)?ev(a[0]):_v;if(X(v))return v;if(v===null)return _a;const q=Q(a[1]);if(!q)return _v;let t=a.length>2?H(a[2]):1;if(X(t))return t;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return _a;const k=L(v,A(q),t);return k<0?_a:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=Q(x);for(const v of q?A(q):[ev(x)]){const t=T(v);if(X(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=C(a,1,1)?T(ev(a[0])):_v;return X(t)?t:t.length;},
DATE:a=>{if(!C(a,3,3))return _v;const p=a.map(H),e=p.find(X);if(e)return e;if(p[0]<1900||p[0]>9999)return _n;const mo=p[0]*12+p[1]-1,yy=Math.floor(mo/12),t=new Date(0);t.setUTCFullYear(yy,mo-yy*12,1);const s=t/864e5+25569+p[2]-1;return s>=61&&s<=2958465?s:_n;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){const t=C(a,1,2)?T(ev(a[0])):_v;if(X(t))return t;const n=a.length>1?H(a[1]):1;if(X(n))return n;if(n<0)return _v;return l?t.slice(0,n):n?t.slice(-n):'';}
function pt(a,k){const n=C(a,1,1)?H(a[0]):_v;if(X(n))return n;if(n<61||n>2958465)return _n;const p=new Date((n-25569)*864e5).toISOString().split(/[-T]/);return+p[k];}
const ev=n=>{
if(typeof n!='object')return n;
const o=n[0];
if(typeof o=='number'){
if(o>0)return n.length>2?_v:V(n[0],n[1]);
if(o<0)return _m;
const f=fn[n[1]];return f?f(n.slice(2)):_m;
}
if(n.length<3){const v=ev(n[1]);if(o==='+')return v;const x=N(v);return X(x)?x:o==='%'?x/100:-x||0;}
const a=ev(n[1]),b=ev(n[2]);
if(o==='&'){const s=T(a),t=T(b);return X(s)?s:X(t)?t:s+t;}
if('<>=<><=>='.includes(o)){if(X(a))return a;if(X(b))return b;const r=d(a,b);return o==='='?r===0:o==='<>'?r!==0:(o[0]==='<'?r:-r)<(o.length>1?1:0);}
const x=N(a),y=N(b);if(X(x))return x;if(X(y))return y;
if(o==='/')return y===0?_d:Z(x/y);
if(o==='^'){if(x===0&&y===0)return _n;if(x===0&&y<0)return _d;return Z(x**y);}
return Z(o==='+'?x+y:o==='-'?x-y:x*y);};
const fm=v=>X(v)?v.e:v===!!v?v?'TRUE':'FALSE':v===v+''?JSON.stringify(v):v;
return P.map(x=>x.f+'\t'+fm(V(x.c,x.r))+'\n').join('');};
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
