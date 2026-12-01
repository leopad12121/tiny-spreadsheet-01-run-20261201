import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[D,V,R,M,A,U,G]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}));
const iE=v=>v&&typeof v=='object'&&'e'in v;
const fin=x=>isFinite(x)?x:U;
const NR=/^\s*([+-]?(\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const RR=/\$?([A-Z])\$?(\d+)(?::\$?([A-Z])\$?(\d+))?/g;
const tk=s=>{const o=[];let a=0;TR.lastIndex=0;while(a<s.length){const m=TR.exec(s);if(!m)break;a=TR.lastIndex;let k=0;while(m[++k]===undefined);o.push(k==1?['n',+m[1]]:k==2?['s',m[2].slice(1,-1).replaceAll('""','"')]:k==3?['r',m[3].replaceAll('$','')]:k==4?['w',m[4].toUpperCase()]:['o',m[5]])}return o};
const cl=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
const ps=s=>{const t=tk(s);let i=0;const is=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v;
const pr=()=>{const x=t[i++];if(x[0]=='n'||x[0]=='s')return['lit',x[1]];if(x[0]=='r'){const p=x[1].split(':'),a=cl(p[0]),b=cl(p[1]||p[0]);return p.length==1?['ref',a.c,a.r]:['rng',Math.min(a.c,b.c),Math.min(a.r,b.r),Math.max(a.c,b.c),Math.max(a.r,b.r)]}if(x[0]=='w'){if(is('(')){i++;const a=[];while(!is(')')){a.push(cp());if(!is(','))break;i++}i++;return['fn',x[1],a]}return x[1]=='TRUE'||x[1]=='FALSE'?['lit',x[1]=='TRUE']:['name',x[1]]}if(x[1]=='('){const a=cp();i++;return a}};
const un=()=>(is('-')||is('+'))?['neg',t[i++][1],un()]:pr();
const S=' <=<>>=&+-*/^';
const cp=(p=1)=>{let a=un();while(is('%')){i++;a=['pct',a]}while(t[i]&&t[i][0]=='o'&&S.indexOf(t[i][1])>=p){const o=t[i++][1];a=['bin',o,a,cp(S.indexOf(o)+1)]}return a};
return cp()};
const cn=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d*\.?\d+$/.test(s)?+s:s;
const tN=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(iE(v))return v;if(typeof v=='boolean')return v?1:0;const m=NR.exec(v);return m?m[3]?+m[1]/100:+m[1]:V};
const tT=v=>typeof v=='string'?v:v===null?'':iE(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const tB=v=>{if(typeof v=='boolean')return v;if(iE(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return{TRUE:1,FALSE:0}[u]??V};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const nz=(v,o)=>v===null?(typeof o=='number'?0:typeof o=='string'?'':!1):v;
const od=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const wh=v=>iE(v)?v:Math.trunc(v);
const ct=(a,l,h)=>a.length>=l&&a.length<=h;
const fm=v=>iE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0);
const bo=(o,a,b)=>{if(o=='&'){const s=tT(a),t=tT(b);return iE(s)?s:iE(t)?t:s+t}if('<=>'.includes(o[0])){if(iE(a))return a;if(iE(b))return b;const p=od(a,b);return o=='='?p==0:o=='<>'?p!=0:o=='<'?p<0:o=='>'?p>0:o=='<='?p<=0:p>=0}const x=tN(a);if(iE(x))return x;const y=tN(b);if(iE(y))return y;if('+-*'.includes(o))return fin(o=='+'?x+y:o=='-'?x-y:x*y);if(o=='/')return y==0?D:fin(x/y);return!x&&!y?U:!x&&y<0?D:fin(x**y)};
const sv=s=>{const C=[];for(const l of s.split('\n'))if(l){const b=l.indexOf('\t'),t=l.slice(0,b);C.push({f:l.slice(b+1),c:t.charCodeAt(0)-64,r:+t.slice(1),t})}
const at={};for(const x of C){x.m=x.f[0]=='=';x.a=x.m?ps(x.f.slice(1)):null;x.v=x.m?undefined:cn(x.f);at[x.r*32+x.c]=x}
const fs=C.filter(x=>x.m);
for(const f of fs){const o=new Set();for(const m of f.f.slice(1).matchAll(RR)){const x=m[1].charCodeAt(0)-64,y=+m[2],u=m[3]?m[3].charCodeAt(0)-64:x,v=m[3]?+m[4]:y;for(const g of fs)if(g.c>=(x<u?x:u)&&g.c<=(x>u?x:u)&&g.r>=(y<v?y:v)&&g.r<=(y>v?y:v))o.add(g)}f.d=[...o]}
const cy=v=>{const s=new Set([v]);for(const x of s)for(const w of x.d){if(w==v)return 1;s.add(w)}return 0};
const ci=new Set(fs.filter(cy));
const cv=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.m)return x.v;if(ci.has(x))return G;if(x.v==null)x.v=ev(x.a)??0;return x.v};
const rc=n=>n[0]=='rng'?n:n[0]=='ref'?['rng',n[1],n[2],n[1],n[2]]:null;
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o};
const ns=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of co(q)){if(iE(v))return v;if(typeof v=='number')o.push(v)}}else{const v=tN(ev(x));if(iE(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||iE(x)||iE(v)||rk(x)!=rk(v))continue;const o=od(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const wi=x=>wh(tN(ev(x)));
const sd=(a,l)=>{if(!ct(a,1,2))return V;const t=tT(ev(a[0]));if(iE(t))return t;const n=a.length==2?wi(a[1]):1;if(iE(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{if(!ct(a,1,1))return V;const n=wi(a[0]);if(iE(n))return n;if(n<61||n>2958465)return U;const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const sm=a=>{const x=ns(a);if(iE(x))return x;let s=0;for(const v of x)s+=v;return[x,s]};
const mm=(a,g)=>{const x=ns(a);if(iE(x))return x;let m=x.length?x[0]:0;for(const v of x)if(g?v>m:v<m)m=v;return m};
const F={
SUM(a){const y=sm(a);return iE(y)?y:fin(y[1])},
AVERAGE(a){const y=sm(a);if(iE(y))return y;if(!y[0].length)return D;return fin(y[1]/y[0].length)},
MIN:a=>mm(a,0),
MAX:a=>mm(a,1),
COUNT(a){let n=0;for(const x of a){const q=rc(x);if(q)for(const v of co(q))n+=typeof v=='number';else{const v=ev(x);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'&&NR.test(v))n++}}return n},
IF(a){if(!ct(a,2,3))return V;const c=tB(ev(a[0]));if(iE(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP(a){if(!ct(a,3,4))return V;const v=ev(a[0]);if(iE(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;const c=wi(a[2]);if(iE(c))return c;const p=a.length==4?tB(ev(a[3])):true;if(iE(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return R;const k=lk(v,co(['rng',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return A;return cv(q[1]+c-1,q[2]+k)},
INDEX(a){if(!ct(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let r=wi(a[1]);if(iE(r))return r;let c=1;if(a.length==3){c=wi(a[2]);if(iE(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return cv(q[1]+c-1,q[2]+r-1)},
MATCH(a){if(!ct(a,2,3))return V;const v=ev(a[0]);if(iE(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length==3){t=wi(a[2]);if(iE(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return A;const k=lk(v,co(q),t);return k<0?A:k+1},
CONCAT(a){let s='';for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)]){const t=tT(v);if(iE(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN(a){if(!ct(a,1,1))return V;const t=tT(ev(a[0]));return iE(t)?t:t.length},
DATE(a){if(!ct(a,3,3))return V;const p=a.map(wi),v=p.find(iE);if(v)return v;if(p[0]<1900||p[0]>9999)return U;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;if(s<61||s>2958465)return U;return s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
const ev=n=>{switch(n[0]){case'lit':return n[1];case'ref':return cv(n[1],n[2]);case'rng':return V;case'name':return M;case'neg':{const v=ev(n[2]);if(n[1]=='+')return v;const x=tN(v);return iE(x)?x:-x||0}case'pct':{const x=tN(ev(n[1]));return iE(x)?x:x/100}case'fn':{const f=F[n[1]];return typeof f=='function'?f(n[2]):M}case'bin':return bo(n[1],ev(n[2]),ev(n[3]))}};
return fs.map(x=>x.t+'\t'+fm(cv(x.c,x.r))+'\n').join('')};
for(const id of fs.readdirSync(I)){const a=I+'/'+id,b=O+'/'+id,o=sv(fs.readFileSync(a+'/workbook.txt','utf8'));fs.mkdirSync(b,{recursive:true});fs.writeFileSync(b+'/values.txt',o)}
