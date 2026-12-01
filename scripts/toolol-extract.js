/* GoGo.mn/horoscope хуудсан дээр ажиллуулна (хөтчийн javascript).
   Тухайн хуудсанд харагдаж буй сарын өдөр бүр дээр дарж, TOOLOL_DATA форматаар JSON буцаана. */
(async () => {
const DIR={'хойш':'Хойд зүг','урагш':'Өмнөд зүг','баруун зүгт':'Баруун зүг','зүүн зүгт':'Зүүн зүг','баруун урагш':'Баруун урагш','баруун хойш':'Баруун хойш','зүүн хойш':'Зүүн хойш','зүүн урагш':'Зүүн урагш'};
const GOODB=/Арвидах|Идэр|Шид|Рашаан|Хотол чуулган/, BADB=/Үхэх|Түлэх|Үл зохилдох|Үл тохирох/, BADH=/өвчин|хэрүүл|нүд|сүлд|эрлэг|ахар|доройт|өлс|гарлага/i;
const clean=s=>s.replace(/^Эл өдөр\s*/,'').replace(/^(Үл зохилдох|Үл тохирох)\s+/,'').replace(/^элдэв үйлд хянуур хандах хэрэгтэй ба\s+/i,'');
const fixEnd=s=>s.replace(/х(ад|эд|од|өд)$/,'х').replace(/үйлд$/,'үйл');
const short=s=>{const a=clean(s).split(/,\s*/).filter(Boolean).slice(0,5).map((x,i)=>i?x.charAt(0).toLowerCase()+x.slice(1):x.charAt(0).toUpperCase()+x.slice(1));if(a.length)a[a.length-1]=fixEnd(a[a.length-1]);return a.join(', ')};
const btns=[...document.querySelectorAll('button[aria-label*=" оны "][aria-label*=" сарын "]')];
const out={};
for(const b of btns){
  b.click(); await new Promise(r=>setTimeout(r,800));
  const T=document.body.innerText, i=T.indexOf('БИЛГИЙН ТООЛЛЫН'), t=T.slice(i, T.indexOf('Холбоо барих', i));
  const d=t.match(/(\d{4})\.(\d{2})\.(\d{2})/); if(!d) continue;
  const g=re=>((t.match(re)||[])[1]||'').trim();
  const bil=+g(/БИЛГИЙН ТООЛЛЫН (\d+)/);
  const mon=(g(/\n\n(\S+ \S+) .+?сарын/)||'').replace(/^Намрын/,'Өвлийн');
  const sent=t.slice(t.indexOf('Аргын тооллын')).split(/(?<=\.)\s+/);
  const good=(sent.find(s=>/сайн\.$/.test(s)&&!/жилтнээ/.test(s))||'').replace(/\s*сайн\.$/,'');
  const bad=(sent.find(s=>/муу\.$/.test(s)&&!/жилтнээ/.test(s))||'').replace(/\s*муу\.$/,'');
  const zug=g(/одогсод\s+(.+?)\s+мөрөө/)||g(/яваар\s+(.+?)\s+одогсод/);
  const bar=g(/Барилдлага\n(.+)\n/), hair=g(/Үс засуулбал\n(.+)\n/).replace(/\.$/,'').replace(/,(?=\S)/g,', ');
  const sp=(t.match(/Тэрсүүд|Балжинням|Дашням|Модон хохимой/g)||[]);
  const gd=(GOODB.test(bar)||sp.some(x=>/Балжинням|Дашням/.test(x)))&&!sp.some(x=>/Тэрсүүд|хохимой/.test(x));
  const bd=BADB.test(bar)||sp.some(x=>/Тэрсүүд|хохимой/.test(x));
  const day=g(/сарын (.+? өдөр)\n/).replace(/^\S+ \S+ /,'');
  out[`${d[1]}-${d[2]}-${d[3]}`]=[`${mon} сарын ${bil}`,day.charAt(0).toUpperCase()+day.slice(1),gd?1:bd?-1:0,bar,short(good),short(bad),hair,BADH.test(hair)?0:1,DIR[zug]||zug,g(/Нар ургах, шингэх\n(.+)\n/).replace(/\./g,':').replace('-','–'),g(/Тухайн өдөр (.+?) жилтнээ аливаа/),g(/сайн ба (.+?) жилтнээ сөрөг/),[...new Set(sp)].join(', ')];
}
return JSON.stringify(out);
})()
