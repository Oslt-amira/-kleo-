const fs=require("fs"),path=require("path");
const root="D:/Projects/-kleo-";
const f="C:/Users/amira/.codex/sessions/2026/11/26/rollout-2026-11-26T10-59-42-01a2174b-efd5-74e0-aeb2-00a814ae82ca.jsonl";
const rows=fs.readFileSync(f,"utf8").split(/\r?\n/).filter(Boolean).map(JSON.parse);
function output(call){const r=rows.find(j=>j.type==="response_item"&&j.payload?.type==="custom_tool_call_output"&&j.payload.call_id===call);return r.payload.output[1].text;}
const a=output("call_73f50703fd5e449683185c2cce02af5d");
const b=output("call_4e4c281f907944d9a1b76cff0edf17da");
const startsA=[
["src/app/page.tsx",0,8379],
["src/app/layout.tsx",8379,10241],
["src/components/landing-page/FeatureSection.tsx",10241,11442],
["src/components/landing-page/FAQ.tsx",11442,18124],
["src/components/landing-page/NavBar.tsx",18124,21151],
["src/components/landing-page/Canvas-cursor.tsx",21151,21379],
["src/app/globals.css",21379,33327],
["package.json",33327,a.length],
];
const startsB=[
["src/components/landing-page/NumberedSection.tsx",0,2105],
["src/components/landing-page/CTA.tsx",2105,4798],
["src/components/landing-page/Integrations.tsx",4798,14674],
["src/hooks/use-canvas-cursor.ts",14674,21037],
["src/components/landing-page/Loader.tsx",21037,b.indexOf("export default Loader;")+21],
];
const restored=[];
for(const [rel,start,end] of [...startsA.map(x=>[x[0],x[1],x[2],a]),...startsB.map(x=>[x[0],x[1],x[2],b])]){
  if(start<0||end<start)throw new Error("bad bounds "+rel);
  let content=end===a.length||end===b.length?end===a.length?a.slice(start):b.slice(start): (rel.startsWith("src/")&&["src/app/page.tsx","src/app/layout.tsx","src/components/landing-page/FeatureSection.tsx","src/components/landing-page/FAQ.tsx","src/components/landing-page/NavBar.tsx","src/components/landing-page/Canvas-cursor.tsx","src/app/globals.css","package.json"].includes(rel)?a.slice(start,end):b.slice(start,end));
  content=content.replace(/^(?:Script completed[\s\S]*?Output:\r?\n)/,"").replace(/\r?\n$/,"")+"\r\n";
  const dest=path.resolve(root,rel);
  if(path.relative(root,dest).startsWith(".."))throw new Error("outside workspace "+rel);
  fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,content,"utf8");restored.push(rel+" "+Buffer.byteLength(content));
}
console.log(restored.join("\n"));

