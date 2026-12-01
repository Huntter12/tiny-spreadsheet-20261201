import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',E=c=>({e:c}),X=v=>v&&v.e;
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([\w.]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(s){const t=[];let m,i=0;R.lastIndex=0;while(R.lastIndex<s.length&&(m=R.exec(s)))t.push(m);
const o=v=>t[i]?.[5]===v,b=(n,x)=>()=>{let a=n();while(x.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a;};
const p=()=>{const e=t[i++];
if(e[1]||e[2])return['l',e[1]?+e[1]:e[2].slice(1,-1).replaceAll('""','"')];
if(e[3]){const[a,c]=e[3].replaceAll('$','').split(':').map(at);if(c){if(a[0]>c[0])[a[0],c[0]]=[c[0],a[0]];if(a[1]>c[1])[a[1],c[1]]=[c[1],a[1]];return['g',a[0],a[1],c[0],c[1]];}return['r',a[0],a[1]];}
if(e[4]){const w=e[4].toUpperCase();if(o('(')){i++;const a=[];for(;!o(')');a.push(g()))if(o(','))i++;i++;return['f',w,a];}return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['n',w];}
const y=g();i++;return y;};
const u=()=>{let a;if(o('-')||o('+'))a=['u',t[i++][5],u()];else a=p();while(o('%')){i++;a=['u','%',a];}return a;};
const g=b(b(b(b(b(u,'^'),'*/'),'+-'),'&'),'<>=<><=>=');
return g();}
function wb(s){const M={},P=[];
for(const l of s.split('\n')){if(!l)continue;const[f,c]=l.split('\t'),[a,r]=at(f),x={c:a,r,f};if(c[0]==='=')x.a=parse(c.slice(1));else x.v=c[0]==="'"?c.slice(1):{TRUE:true,FALSE:false}[c]??(/^-?\d+(\.\d+)?$/.test(c)?+c:c);M[r*32+a]=x;if(x.a)P.push(x);}
const w=(n,e)=>{if('rg'.includes(n[0]))e.push(n);else for(const v of n)if(v.pop)w(v,e);};
for(const f of P){const e=[];w(f.a,e);
const o=new Set();for(const n of e){if(n[0]==='r'){const y=M[n[2]*32+n[1]];if(y&&y.a)o.add(y);}else for(const y of P)if(y.c>=n[1]&&y.c<=n[3]&&y.r>=n[2]&&y.r<=n[4])o.add(y);}f.d=o;}
const Y=new Set();
for(const f of P){const e=new Set([f]),t=[...f.d];while(t.length){const w=t.pop();if(e.has(w)){if(w===f)Y.add(f);continue;}e.add(w);t.push(...w.d);}}
const _v=E('#VALUE!'),_a=E('#N/A'),_n=E('#NUM!'),_d=E('#DIV/0!'),_r=E('#REF!'),_m=E('#NAME?');
const Z=x=>isFinite(x)?x:_n;
const V=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.a)return x.v;if(Y.has(x))return E('#CIRC!');x.v??=ev(x.a)??0;return x.v;};
const N=v=>{if(v===+v)return v;if(v===null)return 0;if(X(v))return v;if(v===!!v)return+v;const m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[2]?+m[1]/100:+m[1]:_v;};
const T=v=>{if(v===v+'')return v;if(v===null)return '';if(X(v))return v;if(v===!!v)return v?'TRUE':'FALSE';return''+(+v.toPrecision(15));};
const B=v=>{if(v===!!v)return v;if(X(v))return v;if(v===null)return false;if(v===+v)return!!v;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:_v;};
const K=v=>v===+v?0:v===v+''?1:2;
const z=(v,t)=>v===null?t===+t?0:t===t+''?'':false:v;
const d=(a,b)=>{a=z(a,b);b=z(b,a);const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;const p=x===1?a.toLowerCase():a,q=x===1?b.toLowerCase():b;return p<q?-1:p>q?1:0;};
const Q=n=>n[0]==='g'?n.slice(1):n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const A=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o;};
const U=a=>{const o=[];let e;for(const n of a)for(const v of Q(n)?A(Q(n)):[N(ev(n))]){if(X(v))e??=v;else if(v===+v)o.push(v);}return e||o;};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||X(x)||K(x)!==K(v))continue;const o=d(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const C=(a,l,h)=>a.length>=l&&a.length<=h;
const H=a=>{const v=N(ev(a));return X(v)?v:Math.trunc(v);};
const Ag=f=>a=>{const x=U(a);return X(x)?x:f(x);};
const fn={
SUM:Ag(x=>Z(x.reduce((s,v)=>s+v,0))),
AVERAGE:Ag(x=>x.length?Z(x.reduce((s,v)=>s+v,0)/x.length):_d),
MIN:Ag(x=>x.length?Math.min(...x):0),
MAX:Ag(x=>x.length?Math.max(...x):0),
COUNT:a=>a.reduce((n,x)=>{const q=Q(x);if(q)return n+A(q).filter(v=>v===+v).length;const v=ev(x);return n+(v!==null&&!X(N(v))?1:0);},0),
IF:a=>{if(!C(a,2,3))return _v;const c=B(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{if(!C(a,3,4))return _v;const v=ev(a[0]);if(X(v))return v;if(v===null)return _a;const q=Q(a[1]);if(!q)return _v;const c=H(a[2]);if(X(c))return c;const p=a.length===4?B(ev(a[3])):true;if(X(p))return p;if(c<1)return _v;if(c>q[2]-q[0]+1)return _r;const k=L(v,A([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?_a:V(q[0]+c-1,q[1]+k);},
INDEX:a=>{if(!C(a,2,3))return _v;const q=Q(a[0]);if(!q)return _v;let r=H(a[1]);if(X(r))return r;let c=1;if(a.length===3){c=H(a[2]);if(X(c))return c;}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return _v;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return _r;return V(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{if(!C(a,2,3))return _v;const v=ev(a[0]);if(X(v))return v;if(v===null)return _a;const q=Q(a[1]);if(!q)return _v;let t=1;if(a.length===3){t=H(a[2]);if(X(t))return t;t=Math.sign(t);}if(q[1]!==q[3]&&q[0]!==q[2])return _a;const k=L(v,A(q),t);return k<0?_a:k+1;},
CONCAT:a=>{let s='',e;for(const x of a)for(const v of Q(x)?A(Q(x)):[ev(x)]){const t=T(v);if(X(t))e??=t;else s+=t;}return e||s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!C(a,1,1))return _v;const t=T(ev(a[0]));return X(t)?t:t.length;},
DATE:a=>{if(!C(a,3,3))return _v;const p=a.map(H);for(const v of p)if(X(v))return v;if(p[0]<1900||p[0]>9999)return _n;const mo=p[0]*12+p[1]-1,yy=Math.floor(mo/12),s=Date.UTC(yy,mo-yy*12,1)/864e5+25569+p[2]-1;return s>=61&&s<=2958465?s:_n;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){if(!C(a,1,2))return _v;const t=T(ev(a[0]));if(X(t))return t;const n=a.length===2?H(a[1]):1;if(X(n))return n;if(n<0)return _v;return l?t.slice(0,n):n===0?'':t.slice(-n);}
function pt(a,k){if(!C(a,1,1))return _v;const n=H(a[0]);if(X(n))return n;if(n<61||n>2958465)return _n;const t=new Date((n-25569)*864e5);return t['getUTC'+['FullYear','Month','Date'][k]]()+(k===1);}
function ev(n){switch(n[0]){
case'l':return n[1];
case'r':return V(n[1],n[2]);
case'g':return _v;
case'n':return _m;
case'u':{const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return X(x)?x:n[1]==='%'?x/100:x===0?0:-x;}
case'f':{const f=fn[n[1]];return f?f(n[2]):_m;}
default:return bn(n[1],ev(n[2]),ev(n[3]));}}
function bn(o,a,b){
if(o==='&'){const s=T(a);if(X(s))return s;const t=T(b);return X(t)?t:s+t;}
if('<>=<><=>='.includes(o)){if(X(a))return a;if(X(b))return b;const r=d(a,b);return o==='='?r===0:o==='<>'?r!==0:(o[0]==='<'?r:-r)<(o.length>1?1:0);}
const x=N(a);if(X(x))return x;const y=N(b);if(X(y))return y;
if(o==='/')return y===0?_d:Z(x/y);
if(o==='^'){if(x===0&&y===0)return _n;if(x===0&&y<0)return _d;const p=Math.pow(x,y);return Number.isNaN(p)?_n:Z(p);}
return Z(o==='+'?x+y:o==='-'?x-y:x*y);}
const fm=v=>X(v)?v.e:v===!!v?v?'TRUE':'FALSE':v===v+''?JSON.stringify(v):v===null?'0':v||0;
return P.map(x=>x.f+'\t'+fm(V(x.c,x.r))+'\n').join('');}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
