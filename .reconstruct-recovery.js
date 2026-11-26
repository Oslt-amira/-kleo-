const fs=require("fs"), path=require("path"), cp=require("child_process");
const repo="D:/Projects/-kleo-";
const logsDir="C:/Users/amira/.codex/sessions/2026/11/24";
const files=fs.readdirSync(logsDir).filter(x=>x.endsWith(".jsonl")).map(f=>path.join(logsDir,f));
const events=[];
for(const file of files){
  const rows=fs.readFileSync(file,"utf8").split(/\r?\n/);
  for(const row of rows){ if(!row) continue; let j; try{j=JSON.parse(row)}catch{continue}
    const p=j.payload||{}, item=p.item;
    if(j.type!=="event_msg" || p.type!=="item_completed" || item?.type!=="FileChange") continue;
    for(const [abs,change] of Object.entries(item.changes||{})){
      const prefix="D:\\Projects\\-kleo-\\";
      if(!abs.toLowerCase().startsWith(prefix.toLowerCase())) continue;
      const rel=abs.slice(prefix.length).replace(/\\/g,"/");
      events.push({time:j.timestamp, ordinal:j.ordinal, rel, change});
    }
  }
}
events.sort((a,b)=>a.time.localeCompare(b.time)||a.ordinal-b.ordinal);
const state=new Map(), eols=new Map(), failures=[];
function split(s){return s.replace(/\r\n/g,"\n").replace(/\r/g,"\n").split("\n")}
function applyDiff(content,diff,rel){
  const src=split(content), d=split(diff); let i=0, offset=0;
  while(i<d.length){
    const m=d[i].match(/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/);
    if(!m){i++;continue}
    const oldStart=Number(m[1]), oldLines=[], newLines=[]; i++;
    while(i<d.length && !d[i].startsWith("@@")){
      const line=d[i];
      if(line.startsWith(" ")){oldLines.push(line.slice(1));newLines.push(line.slice(1));}
      else if(line.startsWith("-"))oldLines.push(line.slice(1));
      else if(line.startsWith("+"))newLines.push(line.slice(1));
      else if(line.startsWith("\\")){}
      else if(line===""){}
      else throw new Error("unknown hunk line "+JSON.stringify(line)+" "+rel);
      i++;
    }
    const expected=oldStart>0?Math.max(0,oldStart-1+offset):0;
    let candidates=[];
    for(let at=0;at<=src.length-oldLines.length;at++){
      if(oldLines.every((line,j)=>src[at+j]===line))candidates.push(at);
    }
    let at;
    if(!oldLines.length)at=Math.min(src.length,expected);
    else if(candidates.length)at=candidates.sort((a,b)=>Math.abs(a-expected)-Math.abs(b-expected))[0];
    else throw new Error("hunk not found "+rel+" near "+expected+" old="+JSON.stringify(oldLines.slice(0,6)));
    src.splice(at,oldLines.length,...newLines);
    offset+=newLines.length-oldLines.length;
  }
  return src.join("\n");
}
for(const ev of events){
  const {rel,change}=ev;
  try{
    if(change.type==="add"){state.set(rel,change.content??"");eols.set(rel,(change.content||"").includes("\r\n")?"\r\n":"\n");}
    else if(change.type==="delete"){state.set(rel,null);eols.set(rel,(change.content||"").includes("\r\n")?"\r\n":"\n");}
    else if(change.type==="update"){
      if(!state.has(rel)){
        try{state.set(rel,cp.execFileSync("git",["show","HEAD:"+rel],{cwd:repo,encoding:"utf8"}));eols.set(rel,"\n");}
        catch{state.set(rel,"");eols.set(rel,"\n")}
      }
      const before=state.get(rel);
      if(before===null) throw new Error("update while deleted");
      state.set(rel,applyDiff(before,change.unified_diff,rel));
    } else throw new Error("unsupported change type "+change.type);
  }catch(err){failures.push(ev.time+" "+rel+" "+err.message);continue}
}
const outDir=path.join(repo,".recovery-original");
fs.mkdirSync(outDir,{recursive:true});
for(const [rel,content] of state){
  const dest=path.join(outDir,rel);
  if(content===null){if(fs.existsSync(dest))fs.rmSync(dest,{force:true});continue}
  fs.mkdirSync(path.dirname(dest),{recursive:true});
  const eol=eols.get(rel)||"\n";
  fs.writeFileSync(dest,content.replace(/\n/g,eol),"utf8");
}
console.log("events",events.length,"files",state.size,"failure",failures[0]||"none");
for(const x of failures.slice(0,20))console.log(x);
for(const [rel,content] of state)console.log((content===null?"DELETE ":"WRITE ")+rel+" "+(content===null?0:Buffer.byteLength(content)));

