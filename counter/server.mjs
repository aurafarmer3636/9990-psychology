// No public statistics route. Only daily totals are written to the owner's Render logs.
import http from 'node:http';
import {createClient} from 'redis';
import assert from 'node:assert/strict';
const pages = {
  "home": "Home",
  "as": "AS",
  "alevel": "A Level",
  "studies": "Study list",
  "bio": "Biological",
  "cognitive": "Cognitive",
  "learning": "Learning",
  "social": "Social",
  "methods": "Methods",
  "exams": "Exams",
  "assessment": "AS assessment",
  "a2": "A2 assessment",
  "dement": "Dement & Kleitman",
  "hassett": "Hassett",
  "holzel": "Hölzel",
  "andrade": "Andrade",
  "baron": "Baron-Cohen",
  "pozzulo": "Pozzulo",
  "bandura": "Bandura",
  "fagen": "Fagen",
  "saavedra": "Saavedra & Silverman",
  "milgram": "Milgram",
  "perry": "Perry",
  "piliavin": "Piliavin",
  "experiments": "Experiments",
  "selfreports": "Self-reports",
  "casestudies": "Case studies",
  "observations": "Observations",
  "correlations": "Correlations",
  "longitudinal": "Longitudinal",
  "aimsvariables": "Aims & variables",
  "controlsdata": "Controls & data",
  "sampling": "Sampling",
  "ethics": "Ethics",
  "validity": "Validity",
  "reliability": "Reliability",
  "dataanalysis": "Data analysis"
};
const devices = {mac:'Mac',windows:'Windows',iphone:'iPhone',ipad:'iPad',android:'Android phone',tablet:'Android tablet',chromeos:'Chromebook',linux:'Linux',other:'Other'};
const browsers = {safari:'Safari',chrome:'Chrome',edge:'Edge',firefox:'Firefox',samsung:'Samsung',other:'Other'};
const extras = {one:'1 min visible',five:'5 min visible',fifteen:'15 min visible',syllabus:'Syllabus clicks',resource:'Resource clicks'};
const site = 'https://aurafarmer3636.github.io';
function parse(data) {
  const [kind,a,b,c,...rest]=data.split(':');
  if (kind==='visit' && !rest.length && Object.hasOwn(devices,a) && Object.hasOwn(browsers,b) && Object.hasOwn(pages,c)) {
    return ['visits','device:'+a,'browser:'+b,'views','page:'+c,'entry:'+c];
  }
  if (b!==undefined) return;
  if (kind==='view' && Object.hasOwn(pages,a)) return ['views','page:'+a];
  if (kind==='extra' && Object.hasOwn(extras,a)) return ['extra:'+a];
}
function valid(h) {
  return h.origin===site && h['content-type']?.split(';')[0]==='text/plain'
    && h['sec-gpc']!=='1' && h.dnt!=='1' && !!h['user-agent']
    && !/bot|crawler|spider|preview|headless|lighthouse|slurp|curl|python|wget|playwright|puppeteer/i.test(h['user-agent']);
}
const local = ms=>new Date(ms+7*3600000).toISOString();
const key = day=>'counts:v1:'+day;
const byDay = (n,now=Date.now())=>local(now-n*86400000).slice(0,10);
function list(row,prefix,map) {
  return Object.entries(map).filter(([id])=>+row[prefix+':'+id]>0)
    .sort(([a],[b])=>row[prefix+':'+b]-row[prefix+':'+a])
    .map(([id,label])=>label+' '+row[prefix+':'+id]).join(' · ');
}
function report(day,row,week) {
  const hours=Array.from({length:24},(_,i)=>String(i).padStart(2,'0')).filter(h=>row['hour:'+h])
    .map(h=>h+'h '+row['hour:'+h]).join(' · ');
  const lines=[day+' VN  |  '+(row.visits||0)+' visits  ·  '+(row.views||0)+' page views  |  Last 7 days: '+week+' visits',
    ...[['Devices',list(row,'device',devices)],['Browsers',list(row,'browser',browsers)],['Entry pages',list(row,'entry',pages)],
        ['Pages',list(row,'page',pages)],['Activity',list(row,'extra',extras)],['Visit hours (Vietnam)',hours]].filter(([,v])=>v).map(([k,v])=>k+'  |  '+v)];
  return lines.map(line=>'9990  ·  '+line);
}
if (process.argv.includes('--check')) {
  assert.equal(local(Date.parse('2026-12-26T17:00:00Z')).slice(0,13),'2026-12-27T00');
  assert.equal(parse('visit:iphone:safari:home').length,6);
  assert.deepEqual(parse('view:perry'),['views','page:perry']);
  assert.equal(parse('view:constructor'),undefined);
  assert.equal(parse('view:home:unsolicited'),undefined);
  assert.equal(parse('visit:mac:chrome:home:more'),undefined);
  assert.equal(parse('view:https://invalid'),undefined);
  assert.equal(parse('extra:one')[0],'extra:one');
  const h={origin:site,'content-type':'text/plain;charset=UTF-8','user-agent':'Mozilla/5.0'};
  assert(valid(h)); assert(!valid({...h,origin:'https://example.com'}));
  assert(!valid({...h,'user-agent':'Googlebot'})); assert(!valid({...h,dnt:'1'}));
  assert(report('date',{'device:mac':1},1).some(l=>l.includes('Mac 1')));
  console.log('Offline validation passed. No events submitted.');
  // Check public delivery on deployment, without loading a tracker or posting a visit.
  const root = site+'/9990-psychology/';
  const checkPage = async (file, required) => {
    try {
      const result = await fetch(root+file, {signal:AbortSignal.timeout(12000),cache:'no-store'});
      const source = await result.text();
      console.log('Pages verification', file || 'home',result.status,required.every(part=>source.includes(part))?'matched':'not yet matched');
    } catch { console.log('Pages verification unavailable', file||'home'); }
  };
  await Promise.all([
    checkPage('', ['id="count-choice"','visit-counts.js?v=1','psychology:navigation']),
    checkPage('visit-counts.js?v=1',['https://psychology-9990-totals.onrender.com/count',"credentials:'omit'","referrerPolicy:'no-referrer'"]),
    checkPage('index.html?check=c7423d54',['id="count-choice"','visit-counts.js?v=1'])
  ]);
  process.exit(0);
}
const db=createClient({url:process.env.TOTALS_URL,disableOfflineQueue:true,socket:{connectTimeout:4000}});
db.on('error',()=>console.warn('Totals temporarily unavailable.'));
await db.connect();
await db.ping();
const dirty=new Set();
let reporting=false;
async function flush() {
  if (reporting || !dirty.size || !db.isReady) return;
  reporting=true;
  for(const day of [...dirty]){
    dirty.delete(day);
    try {
      const row=await db.hGetAll(key(day));
      if(!Object.keys(row).length) continue;
      const now=Date.now();
      const week=(await Promise.all(Array.from({length:7},(_,i)=>db.hGet(key(byDay(i,now)),'visits')))).reduce((a,v)=>a+Number(v),0);
      for (const line of report(day,row,week)) console.log(line);
    } catch {dirty.add(day);}
  }
  reporting=false;
}
setInterval(flush,15000).unref();
let budget=600;
setInterval(()=>{budget=600;},60000).unref();
const server=http.createServer(async(req,res)=>{
  const end=code=>{res.writeHead(code,{'Cache-Control':'no-store','X-Robots-Tag':'noindex'});res.end();};
  if (req.method==='GET' && req.url==='/health') return end(db.isReady?204:503);
  if (req.method!=='POST'||req.url!=='/count'||!valid(req.headers)) return end(404);
  res.setHeader('Access-Control-Allow-Origin',site);
  if (!db.isReady || budget<=0) return end(503);
  if (Number(req.headers['content-length'])>64) return end(413);
  try {
    let data='';
    for await (const chunk of req) {
      data+=chunk;
      if(data.length>64) return end(413);
    }
    const fields=parse(data);
    if (!fields) return end(400);
    if (budget--<=0) return end(429);
    const stamp=local(Date.now()),day=stamp.slice(0,10);
    if(fields[0]==='visits') fields.push('hour:'+stamp.slice(11,13));
    const tx=db.multi();
    for(const field of fields) tx.hIncrBy(key(day),field,1);
    tx.expireAt(key(day),Math.floor(Date.parse(day+'T00:00:00+07:00')/1000)+7*86400);
    await tx.exec();
    dirty.add(day);
    end(204);
  } catch {if(!res.headersSent) end(503);}
});
server.requestTimeout=10000;
server.listen(Number(process.env.PORT)||10000,'0.0.0.0',()=>console.log('Anonymous totals ready. Private reports appear after opt-in activity.'));
process.on('SIGTERM',()=>server.close(async()=>{await flush();await db.quit();process.exit(0);}));
