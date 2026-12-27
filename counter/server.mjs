// Only per-visit activity is written to the owner's Render logs.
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
const sources = {internal:'Same site',search:'Search',social:'Social',external:'Other website'};
const site = 'https://aurafarmer3636.github.io';
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const title = /^[\p{L}\p{M}\p{N} '&’“”"().,–—:?!/·+%[\]_-]{1,140}$/u;
const has = (options, value) => typeof value === 'string' && Object.hasOwn(options,value);
const validSource = value => value === 'direct' || has(sources,value);
const validTime = value => Number.isSafeInteger(value) && value >= 1000000000000 && value <= 9999999999999;
function legacyEvent(data) {
  const [kind,device,browser,page,time,source,id,...rest]=data.split(':');
  if (kind === 'view' || kind === 'extra') return {type:'ignore'};
  if (kind !== 'visit' || rest.length || !has(devices,device) || !has(browsers,browser) || !has(pages,page)) return;
  if (time === undefined) return {type:'open',page,device,browser};
  if (!/^\d{13}$/.test(time) || !validSource(source) || !uuid.test(id)) return;
  return {type:'open',page,device,browser,source,time:Number(time),id,index:0};
}
function parse(data) {
  if (!data.startsWith('[')) return legacyEvent(data);
  let input;
  try { input=JSON.parse(data); } catch { return; }
  if (!Array.isArray(input)) return;
  const [id,index,type,time,page,...details]=input;
  if (typeof id !== 'string' || !uuid.test(id) || !Number.isSafeInteger(index) || index < 0 || index > 1000000
    || !validTime(time) || !has(pages,page)) return;
  const event = {id,index,type,time,page};
  if (type === 'open') {
    const [device,browser,source]=details;
    if (index === 0 && details.length === 3 && has(devices,device) && has(browsers,browser) && validSource(source)) {
      return {...event,device,browser,source};
    }
  } else if (index > 0 && type === 'page' && details.length === 0) {
    return event;
  } else if (index > 0 && details.length === 1) {
    const [detail]=details;
    if (type === 'time' && Number.isSafeInteger(detail) && detail > 0 && detail <= 2592000) {
      return {...event,seconds:detail};
    }
    if ((type === 'section' || type === 'resource') && typeof detail === 'string' && title.test(detail) && !detail.includes('://')) {
      return {...event,label:detail};
    }
  }
}
function valid(h) {
  return h.origin===site && h['content-type']?.split(';')[0]==='text/plain'
    && h['sec-gpc']!=='1' && h.dnt!=='1' && !!h['user-agent']
    && !/bot|crawler|spider|preview|headless|lighthouse|slurp|curl|python|wget|playwright|puppeteer/i.test(h['user-agent']);
}
const local = ms=>new Date(ms+7*3600000).toISOString();
function visitTime(openedAt, receivedAt) {
  // Allow for slow delivery and small clock differences.
  return openedAt >= receivedAt - 300000 && openedAt <= receivedAt + 5000 ? openedAt : receivedAt;
}
function visitLine(event, time) {
  const stamp = local(time).replace('T',' ').replace('Z',' +07:00');
  const page = pages[event.page];
  const columns = ['9990 visit',stamp];
  if (event.id) columns.push('Visit '+event.id.slice(0,8));
  if (event.type === 'open') {
    columns.push('Started on '+page,devices[event.device],browsers[event.browser],sources[event.source]);
  } else if (event.type === 'page') {
    columns.push('Opened '+page);
  } else if (event.type === 'section') {
    columns.push(page,'In view: '+event.label);
  } else if (event.type === 'resource') {
    columns.push(page,'Clicked: '+event.label);
  } else if (event.type === 'time') {
    const minutes = Math.floor(event.seconds/60);
    const seconds = event.seconds%60;
    columns.push(page,'Visible for '+(minutes ? minutes+'m ' : '')+seconds+'s');
  }
  return columns.filter(Boolean).join(' | ');
}
if (process.argv.includes('--check')) {
  assert.equal(parse('visit:iphone:safari:home').type,'open');
  assert.equal(parse('view:perry').type,'ignore');
  assert.equal(parse('extra:one').type,'ignore');
  assert.equal(parse('visit:mac:chrome:home:more'),undefined);
  const id = '37e174aa-9909-4679-9767-447099b77d5f';
  const openedAt = Date.parse('2026-12-26T17:00:00.125Z');
  const sample = parse(JSON.stringify([id,0,'open',openedAt,'home','mac','safari','direct']));
  const reading = parse(JSON.stringify([id,1,'section',openedAt,'andrade','Aim and hypotheses']));
  assert.equal(visitTime(sample.time,openedAt+1000),openedAt);
  assert.equal(visitTime(openedAt-400000,openedAt),openedAt);
  assert.equal(visitLine(sample,openedAt),'9990 visit | 2026-12-27 00:00:00.125 +07:00 | Visit 37e174aa | Started on Home | Mac | Safari');
  assert(visitLine(reading,openedAt).endsWith('Andrade | In view: Aim and hypotheses'));
  assert.equal(parse(JSON.stringify([id,2,'section',openedAt,'andrade','Aim\nextra log'])),undefined);
  assert.equal(parse(JSON.stringify([id,2,'resource',openedAt,'andrade','https://example.org'])),undefined);
  assert.equal(parse('visit:mac:safari:home:'+openedAt+':search:bad-id'),undefined);
  const h={origin:site,'content-type':'text/plain;charset=UTF-8','user-agent':'Mozilla/5.0'};
  assert(valid(h)); assert(!valid({...h,origin:'https://example.com'}));
  assert(!valid({...h,'user-agent':'Googlebot'})); assert(!valid({...h,dnt:'1'}));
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
    checkPage('', ['id="count-pref"','visit-counts.js?v=','psychology:navigation']),
    checkPage('visit-counts.js',['https://psychology-9990-totals.onrender.com/count',"credentials:'omit'","referrerPolicy:'no-referrer'"])
  ]);
  process.exit(0);
}
const db=createClient({url:process.env.TOTALS_URL,disableOfflineQueue:true,socket:{connectTimeout:4000}});
db.on('error',()=>console.warn('Visit tracking temporarily unavailable.'));
await db.connect();
await db.ping();
// Remove only daily totals written by the retired collector.
const legacyDays = Array.from({length:9},(_,index)=>'counts:v1:'+local(Date.now()+(index-7)*86400000).slice(0,10));
await db.unlink(legacyDays);
console.log('Retired daily analytics totals cleared.');
// The previous service instance can still finish a request during deployment.
setTimeout(()=>{
  db.unlink(legacyDays).catch(()=>console.warn('Retired totals cleanup could not be repeated.'));
},90000).unref();
const maxBody = 1024;
let budget=600;
setInterval(()=>{budget=600;},60000).unref();
const server=http.createServer(async(req,res)=>{
  const end=code=>{res.writeHead(code,{'Cache-Control':'no-store','X-Robots-Tag':'noindex'});res.end();};
  if (req.method==='GET' && req.url==='/health') return end(db.isReady?204:503);
  if (req.method!=='POST'||req.url!=='/count'||!valid(req.headers)) return end(404);
  res.setHeader('Access-Control-Allow-Origin',site);
  if (!db.isReady || budget<=0) return end(503);
  if (Number(req.headers['content-length'])>maxBody) return end(413);
  try {
    const chunks=[];
    let bytes=0;
    for await (const chunk of req) {
      bytes+=chunk.length;
      if(bytes>maxBody) return end(413);
      chunks.push(chunk);
    }
    const event=parse(Buffer.concat(chunks,bytes).toString('utf8'));
    if (!event) return end(400);
    if (event.type === 'ignore') return end(204);
    if (budget--<=0) return end(429);
    if (event.id && !await db.set('visit:retry:'+event.id+':'+event.index,'1',{NX:true,EX:600})) return end(204);
    console.log(visitLine(event,visitTime(event.time,Date.now())));
    end(204);
  } catch {if(!res.headersSent) end(503);}
});
server.requestTimeout=10000;
server.listen(Number(process.env.PORT)||10000,'0.0.0.0',()=>console.log('Per-visit analytics ready.'));
process.on('SIGTERM',()=>server.close(async()=>{await db.quit();process.exit(0);}));
