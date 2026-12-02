import fs from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR||'/input',O=E.MAKEFUN_OUTPUT_DIR||'/output';
const ER=c=>{throw{e:c}},IE=v=>v&&v.e,FI=x=>isFinite(x)?x:ER(U),V='#VALUE!',D='#DIV/0!',U='#NUM!',K='#N/A',W='#NAME?',Y='#REF!',n=v=>typeof v=='number',s=v=>typeof v=='string',b=v=>typeof v=='boolean',j=Math.floor;
const NR=/^\s*(-?(?:\d+\.?\d*|\.\d+))(%?)\s*$/;
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2})(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y;
const EP=Date.UTC(1899,11,30),DT=n=>new Date((n-25569)*864e5);
function TN(v){if(n(v))return v;if(v===null)return 0;if(b(v))return v?1:0;let m=NR.exec(v);return m===null?ER(V):+m[1]/(m[2]?100:1)}
const TT=v=>{if(s(v))return v;if(v===null)return '';if(IE(v))throw v;if(b(v))return v?'TRUE':'FALSE';return ''+(+v.toPrecision(15))}
function TB(v){if(b(v))return v;if(v===null)return false;if(n(v))return v!==0;return{'TRUE':true,'FALSE':false}[v.toUpperCase()]??ER(V)}
const RK=v=>n(v)?0:s(v)?1:2;
const Z=(x,y)=>x??(y===null?0:n(y)?0:s(y)?'':false);
function OR(a,b){a=Z(a,b);b=Z(b,a);let x=RK(a),y=RK(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const TK=s=>{let o=[],i=0,m;for(;;){RX.lastIndex=i;m=RX.exec(s);if(!m)break;i=RX.lastIndex;o.push(m[1]?'n'+m[1]:m[2]?'s'+m[2]:m[3]?'r'+m[3].replaceAll('$',''):m[4]?'w'+m[4].toUpperCase():m[5])}return o}
const PA=s=>{let T=TK(s),p=0;
const io=v=>T[p]==v;
const pr=()=>{let t=T[p++];if(!t)throw 0;if(t=='-'||t=='+')return['u',t,pr()];let k=t[0],v=t.slice(1);if(k=='n')return['l',+v];if(k=='s')return['l',v.slice(1,-1).replaceAll('""','"')];if(k=='r'){let a=[v.charCodeAt(0)-64,+v.slice(1)];if(io(':')){p++;let b=pr();return['g',a[0],a[1],b[1],b[2]]}return['r',a[0],a[1]]}if(k=='w'){if(io('(')){p++;let A=[];while(!io(')')){A.push(lv(4));if(io(','))p++;else break}p++;return['f',v,A]}if(v=='TRUE'||v=='FALSE')return['l',v=='TRUE'];return['n',v]}if(t=='('){let e=lv(4);p++;return e}throw 0};
const pc=()=>{let a=pr();while(io('%')){p++;a=['c',a]}return a};
const L=[['^'],['*','/'],['+','-'],['&']],lv=k=>{let f=()=>k?lv(k-1):pc(),a=f();while(k==4?/^[=<>]/.test(T[p]):L[k].includes(T[p])){let o=T[p++];a=['b',o,a,f()]}return a};
let t=lv(4);if(T[p])throw 0;return t}
let M={},CR={};
function CV(c,r){let x=M[r*32+c];if(!x?.f)return x?x.v:null;if(CR[x.rf])ER('#CIRC!');return x.v??(x.v=EV(x.a)??0)}
const RT=a=>a[0]=='g'?[a[1],a[2],a[3]-a[1]+1,a[4]-a[2]+1]:null;
function CO(q){let o=[],R=q[1]+q[3],C=q[0]+q[2];for(let r=q[1];r<R;r++)for(let c=q[0];c<C;c++){try{o.push(CV(c,r))}catch(e){o.push(e)}}return o}
function NM(A){let o=[];for(let a of A){let q=RT(a);if(q){for(let v of CO(q)){if(IE(v))throw v;if(n(v))o.push(v)}}else o.push(TN(EV(a)))}return o}
const LK=(v,L,t)=>{let f=-1,w=RK(v);for(let k=0;k<L.length;k++){let x=L[k];if(x==null||IE(x)||RK(x)!==w)continue;let o=OR(x,v);if(!o&&!t)return k;if(t&&o*t>0)break;if(t)f=k}return f}
function SD(A,L){if(!A[0]||A[2])ER(V);let t=TT(EV(A[0])),n=A[1]?WN(A,1):1;if(n<0)ER(V);return L?t.slice(0,n):n?t.slice(-n):''}
const DU=(A,g,o)=>{if(A.length-1)ER(V);let n=j(TN(EV(A[0])));if(n<61||n>2958465)ER(U);return DT(n)['getUTC'+g]()+o};
const AG=(A,f)=>f(NM(A)),WN=(A,k)=>Math.trunc(TN(EV(A[k]))),AW=(f,a,b)=>A=>A.length<a||A.length>b?ER(V):f(A);
const F={
SUM:A=>AG(A,X=>FI(X.reduce((s,x)=>s+x,0))),
AVERAGE:A=>AG(A,X=>X.length?FI(X.reduce((s,x)=>s+x,0)/X.length):ER(D)),
MIN:A=>AG(A,X=>X.length?Math.min(...X):0),
MAX:A=>AG(A,X=>X.length?Math.max(...X):0),
COUNT:A=>{let k=0;for(let a of A){let q=RT(a);if(q){for(let v of CO(q))if(n(v))k++}else try{let v=EV(a);if(n(v))k++;else if(b(v))k++;else if(s(v)&&NR.test(v))k++}catch{}}return k},
IF:AW(A=>TB(EV(A[0]))?EV(A[1]):A[2]?EV(A[2]):false,2,3),
VLOOKUP:AW(A=>{let v=EV(A[0]);if(v===null)ER(K);let q=RT(A[1]);if(!q)ER(V);let c=WN(A,2),p=A[3]?TB(EV(A[3])):true;if(c<1||c>q[2])ER(c<1?V:Y);let k=LK(v,CO([q[0],q[1],1,q[3]]),p?1:0);if(k<0)ER(K);return CV(q[0]+c-1,q[1]+k)},3,4),
INDEX:AW(A=>{let q=RT(A[0]);if(!q)ER(V);let r=WN(A,1),c=1;if(A[2])c=WN(A,2);else if(q[3]==1&&q[2]>1){c=r;r=1}if(r<1||c<1)ER(V);if(r>q[3]||c>q[2])ER(Y);return CV(q[0]+c-1,q[1]+r-1)},2,3),
MATCH:AW(A=>{let v=EV(A[0]);if(v===null)ER(K);let q=RT(A[1]);if(!q)ER(V);let t=A[2]?Math.sign(WN(A,2)):1;if(q[3]!=1&&q[2]!=1)ER(K);let k=LK(v,CO(q),t);return k<0?ER(K):k+1},2,3),
CONCAT:A=>{let s='';for(let a of A){let q=RT(a);for(let v of q?CO(q):[EV(a)])s+=TT(v)}return s},
LEFT:A=>SD(A,1),RIGHT:A=>SD(A,0),
LEN:AW(A=>TT(EV(A[0])).length,1,1),
DATE:AW(A=>{let y=WN(A,0),m=WN(A,1),d=WN(A,2);if(y<1900||y>9999)ER(U);let s=j((Date.UTC(y,m-1,d)-EP)/864e5);if(!(s>=61)||s>2958465)ER(U);return s},3,3),
YEAR:A=>DU(A,'FullYear',0),MONTH:A=>DU(A,'Month',1),DAY:A=>DU(A,'Date',0)};
function EV(t){switch(t[0]){
case 'l':return t[1];
case 'r':return CV(t[1],t[2]);
case 'g':ER(V);
case 'n':ER(W);
case 'u':{let v=EV(t[2]);return t[1]=='+'?v:-TN(v)||0}
case 'c':return TN(EV(t[1]))/100
case 'f':{let f=F[t[1]];return f?f(t[2]):ER(W)}
default:{let o=t[1],a=EV(t[2]),b=EV(t[3]);if(o=='&')return TT(a)+TT(b);if('=<>'.includes(o[0])){let d=OR(a,b);return({'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0})[o]}let x=TN(a),y=TN(b);if(o!='^'){if(o=='/'&&y==0)ER(D);return FI({'+':x+y,'-':x-y,'*':x*y,'/':x/y}[o])}if(x==0&&y==0)ER(U);if(x==0&&y<0)ER(D);let p=Math.pow(x,y);return p!==p?ER(U):FI(p)}}}
const CN=ct=>ct[0]=="'"?ct.slice(1):{'TRUE':true,'FALSE':false}[ct]??(+ct==ct?+ct:ct);
function NM2(t,S){if(typeof t!='object')return;if(t[0]=='r'){S.push([t[1],t[2]]);return}if(t[0]=='g'){for(let r=t[2];r<=t[4];r++)for(let c=t[1];c<=t[3];c++)S.push([c,r]);return}for(let e of t)if(Array.isArray(e))NM2(e,S)}
function SH(ls){M={};CR={};
for(let L of ls){if(!L)continue;let[rf,ct]=L.split('\t'),c=rf.charCodeAt()-64,r=+rf.slice(1),f=ct[0]=='=';M[r*32+c]={c,r,rf,f,a:f&&PA(ct.slice(1)),v:f?null:CN(ct)}}
let Fm=Object.values(M).filter(x=>x.f),DP={};
for(let x of Fm){let S=[];NM2(x.a,S);let o=new Set();for(let s of S){let g=M[s[1]*32+s[0]];if(g?.f)o.add(g)}DP[x.rf]=o}
for(let x of Fm){let S={[x.rf]:1};const DF=y=>{for(let z of DP[y.rf]){if(z===x){CR[x.rf]=1;return}if(!S[z.rf]){S[z.rf]=1;DF(z)}}};DF(x)}
return Fm}
const FV=v=>b(v)?v?'TRUE':'FALSE':s(v)?'"'+v+'"':''+(v||0);
const VL=x=>{try{return FV(CV(x.c,x.r))}catch(e){return e.e}};
for(let id of fs.readdirSync(I)){let Fm=SH(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n'));fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',Fm.map(x=>x.rf+'\t'+VL(x)+'\n').join(''))}
