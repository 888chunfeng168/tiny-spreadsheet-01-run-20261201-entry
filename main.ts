const fs=require('fs'),E=process.env,I=E.MAKEFUN_INPUT_DIR||'/input',O=E.MAKEFUN_OUTPUT_DIR||'/output',VE='#VALUE!',NU='#NUM!',DV='#DIV/0!',NA='#N/A'
const th=v=>{if(v&&v.e)throw v;return v}
const X=c=>{throw{e:c}}
const A=(a,n,m=1/0)=>{if(a.length<n||a.length>m)X(VE)}
const toN=v=>{if(v==null)return 0;if(v===+v||v===!!v)return+v;if(v&&v.e)return v;const m=/^\s*([+-]?[\d.]+(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v),n=m&&Number(m[1]);return m&&n===n?n/(m[2]?100:1):{e:VE}}
const toT=v=>v==null?'':v===+v?''+ +v.toPrecision(15):v===!!v?v?'TRUE':'FALSE':v
const toB=v=>v===!!v?v:v==null?false:v===+v?v!==0:v&&v.e?v:(v=v.toLowerCase())==='true'?true:v==='false'?false:{e:VE}
function c1(a,b){if(a===!!a)return a===b?0:a?1:-1;if(a!==+a){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
function cp(a,o,b){a=a??(b===+b?0:b===!!b?false:b==null?false:'');b=b??(a===+a?0:a===!!a?false:'');const x=a===+a?0:a===!!a?2:1,y=b===+b?0:b===!!b?2:1;let c=x===y?c1(a,b):x-y;return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
let S='',i=0
const rc=m=>[m[1].charCodeAt(0)&31,+m[2]]
const PM=/(\d+(?:\.\d+)?)|("((?:[^"]|"")*)")|([A-Za-z$][A-Za-z0-9$]*)/y
const OR=/(<>|<=|>=|=|<|>)|(&)|(\+|-)|(\*|\/)|(\^)/y
function ws(){while(S[i]===' ')i++}
function P(m){ws();const c=S[i];let l;if('-+'.includes(c)){i++;l=[9,c,P(6)]}else if(c==='('){i++;l=P(1);ws();if(S[i]!==')')throw 0;i++}else{PM.lastIndex=i;const mm=PM.exec(S);i=PM.lastIndex;if(mm[1])l=[0,+mm[1]];else if(mm[2])l=[1,mm[3].replaceAll('""','"')];else{const w=mm[4],m=/^\$?([A-Za-z])\$?(\d+)$/.exec(w);if(m){if(S[i]===':'){i++;const q=/^\$?([A-Za-z])\$?(\d+)/.exec(S.slice(i));i+=q[0].length;l=[4,rc(m),rc(q)]}else l=[3,rc(m)]}else{const u=w.toUpperCase();if(u==='TRUE')l=[5,true];else if(u==='FALSE')l=[5,false];else{ws();if(S[i]==='('){i++;const a=[];for(;;){ws();if(S[i]===')')break;a.push(P(1));ws();if(S[i]!==',')break;i++}if(S[i]!==')')throw 0;i++;l=[6,u,a]}else l=[7,u]}}}}while(ws(),S[i]==='%'){i++;l=[9,'%',l]}
for(;;){ws();OR.lastIndex=i;const mm=OR.exec(S);if(!mm)break;const o=mm[0],r=mm[1]?1:mm[2]?2:mm[3]?3:mm[4]?4:5;if(r<m)break;i+=o.length;const q=P(r+1);l=[11,o,l,q]}return l}
let M={}
function cv(key){const c=M[key];if(!c)return;if(!c[0])return c[1];if(c[2])return{e:'#CIRC!'};if(c[3])return c[4];try{c[4]=ev(c[1])}catch(e){c[4]=e}return c[3]=1,c[4]}
function nm(g){const a=g[1],b=g[0]===3?g[1]:g[2];return[Math.min(a[1],b[1]),Math.min(a[0],b[0]),Math.max(a[1],b[1]),Math.max(a[0],b[0])]}
function co(g){const a=nm(g),o=[];for(let r=a[0];r<=a[2];r++)for(let c=a[1];c<=a[3];c++)o.push(cv(c*1000+r));return o}
function lk(v,cs,t){let l=-1,j=-1;for(const c of cs){j++;if(c&&c.e||typeof c!==typeof v)continue;const d=c1(c,v);if(t===0){if(d===0)return j}else{if(t===1?d>0:d<0)break;l=j}}return l}
function ev(n){switch(n[0]){
case 0:case 1:case 5:return n[1]
case 3:return cv(n[1][0]*1000+n[1][1])
case 4:X(VE)
case 7:X('#NAME?')
case 9:{const a=th(toN(ev(n[2])));return n[1]==='%'?a/100:n[1]==='-'?-a:a}
case 11:{const o=n[1];if(o==='&')return toT(th(ev(n[2])))+toT(th(ev(n[3])));if('=<>'.includes(o[0]))return cp(th(ev(n[2])),o,th(ev(n[3])));const a=th(toN(ev(n[2]))),b=th(toN(ev(n[3])));let x;if(o==='^'){if(a===0&&b<=0)X(b===0?NU:DV);x=a**b}else if(o==='/'){if(!b)X(DV);x=a/b}else x=o==='+'?a+b:o==='-'?a-b:a*b;if(!isFinite(x))X(NU);return x}
case 6:{const f=n[1],a=n[2];switch(f){
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':return ag(f,a)
case 'COUNT':return ct(a)
case 'IF':A(a,2,3);const b=th(toB(ev(a[0])));return b?ev(a[1]):a.length===3?ev(a[2]):false
case 'VLOOKUP':A(a,3,4);const v=vv(a),q=rg(a,1),ci=na(a,2);const ap=a.length===4?th(toB(ev(a[3]))):true;if(ci<1)X(VE);if(ci>q[3]-q[1]+1)X('#REF!');const ix=lk(v,co([4,[q[1],q[0]],[q[1],q[2]]]),ap?1:0);if(ix<0)X(NA);return cv((q[1]+ci-1)*1000+q[0]+ix)
case 'INDEX':A(a,2,3);const q2=rg(a,0),H=q2[2]-q2[0],W2=q2[3]-q2[1];let ri=na(a,1),ci2=1;if(a.length===3)ci2=na(a,2);else if(!H&&W2){ci2=ri;ri=1}if(ri<1||ci2<1)X(VE);if(ri>H+1||ci2>W2+1)X('#REF!');return cv((q2[1]+ci2-1)*1000+q2[0]+ri-1)
case 'MATCH':A(a,2,3);const v2=vv(a),q3=rg(a,1);const t=a.length===3?Math.sign(Math.trunc(th(toN(ev(a[2]))))):1;if(q3[2]>q3[0]&&q3[3]>q3[1])X(NA);const ix3=lk(v2,co(a[1]),t);return ix3<0?X(NA):ix3+1
case 'CONCAT':A(a,1);let o='';for(const g of a){if(g[0]===3||g[0]===4){for(const v of co(g))o+=toT(th(v))}else o+=toT(th(ev(g)))}return o
case 'LEFT':case 'RIGHT':A(a,1,2);const s=toT(th(ev(a[0])));let n=1;if(a.length===2)n=na(a,1);if(n<0)X(VE);return f==='LEFT'?s.slice(0,n):s.slice(n?-n:1/0)
case 'LEN':A(a,1,1);return toT(th(ev(a[0]))).length
case 'DATE':A(a,3,3);const y=na(a,0),m=na(a,1),d=na(a,2);const s2=Date.UTC(y,m-1,d)/864e5+25569;if(!isFinite(s2)||s2<61||s2>2958465)X(NU);return s2
case 'YEAR':case 'MONTH':case 'DAY':A(a,1,1);const s3=Math.floor(th(toN(ev(a[0]))));if(s3<61||s3>2958465)X(NU);const dt=new Date((s3-25569)*864e5);return f==='YEAR'?dt.getUTCFullYear():f==='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()
default:X('#NAME?')}}}}
function ag(f,a){A(a,1);let s=0,n=0,mn=Infinity,mx=-Infinity;const u=f[0]!=='M',ad=x=>{if(u)s+=x;n++;if(x<mn)mn=x;if(x>mx)mx=x};for(const g of a){if(g[0]===3||g[0]===4){for(const v of co(g)){th(v);if(v===+v)ad(v)}}else ad(th(toN(ev(g))))}if(u&&!isFinite(s))X(NU);return u?(f==='SUM'?s:n?s/n:X(DV)):f==='MIN'?n?mn:0:n?mx:0}
function ct(a){A(a,1);let n=0;for(const g of a){if(g[0]===3||g[0]===4){for(const v of co(g))n+=v===+v}else{let v;try{v=ev(g)}catch(e){continue}if(v!==undefined&&!v.e&&(v===+v||v===!!v||!toN(v).e))n++}}return n}
function na(a,i){return Math.trunc(th(toN(ev(a[i]))))}
function rg(a,j){if(a[j][0]!==3&&a[j][0]!==4)X(VE);return nm(a[j])}
function vv(a){const v=th(ev(a[0]));return v==null?X(NA):v}
function cc(n,s){if(n[0]===3){const k=n[1][0]*1000+n[1][1];if(M[k]?.[0])s.push(k);return}if(n[0]===4){const a=nm(n);for(let r=a[0];r<=a[2];r++)for(let c=a[1];c<=a[3];c++)if(M[c*1000+r]?.[0])s.push(c*1000+r);return}if(Array.isArray(n))for(const x of n)cc(x,s)}
function rb(txt){M={};const od=[],fk=[];for(let line of txt.split('\n')){if(!line)continue;const[ref,ct='']=line.split('\t'),key=(ref.charCodeAt(0)&31)*1000+ +ref.slice(1);if(ct[0]==='='){S=ct.slice(1);i=0;const a=P(1);ws();if(i!==S.length)throw 0;M[key]=[1,a];od.push([key,ref]),fk.push(key)}else M[key]=[0,ct[0]==="'"?ct.slice(1):ct==='TRUE'||ct==='FALSE'?ct==='TRUE':/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct]}
const eg={};for(const k of fk){const s=[];cc(M[k][1],s);eg[k]=s}
for(const k of fk){const sn=[k],st=[...eg[k]];let cy=0;while(st.length){const x=st.pop();if(x===k){cy=1;break}if(sn.includes(x))continue;sn.push(x);st.push(...eg[x])}M[k][2]=cy}
let out='';for(const[k,ref]of od){const v=cv(k);out+=ref+'\t'+(v==null?'0':v===+v?''+v:v===!!v?v?'TRUE':'FALSE':v.e||JSON.stringify(v))+'\n'}return out}
for(let i=1;i<11;i++){const id='i0'+(i<10?'0'+i:i),d=I+'/'+id,e=O+'/'+id;try{const t=fs.readFileSync(d+'/workbook.txt')+'';fs.mkdirSync(e);fs.writeFileSync(e+'/values.txt',rb(t))}catch{}}
