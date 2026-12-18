// 공통 행동 기록 및 유사도 계산
const Experience = (() => {
 const key='grogu-experience';
 const fresh=()=>({wrong:0,restarts:0,foods:{},touches:0,noise:0,buttons:{},drags:0,play:0,knob:false,planets:{},destination:null});
 function read(){try{return {...fresh(),...JSON.parse(sessionStorage.getItem(key)||'{}')}}catch{return fresh()}}
 function update(fn){const d=read();fn(d);sessionStorage.setItem(key,JSON.stringify(d));return d}
 const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
 const clamp=(n,m)=>Math.max(0,Math.min(m,n));
 function score(d=read()){
 const total=sum(d.foods), mac=d.foods['파란 마카롱']||0, variety=Object.keys(d.foods).length, buttons=sum(d.buttons);
 const parts=[clamp(20-3*d.wrong-4*d.restarts,20), total?clamp(30-3*Math.abs(total-10)-3*Math.abs(mac-5)-2*Math.abs(variety-2),30):0,clamp(30-Math.max(0,d.touches+2*d.noise-3),30),clamp(clamp(10-2*Math.abs(buttons-3),10)+Math.min(10,d.drags*5)+(d.planets?.Nevarro?4:Object.keys(d.planets||{}).length?2:0),20)];
 if(sessionStorage.getItem("done-sleep")!=="1")parts[2]=0; if(sessionStorage.getItem("done-cockpit")!=="1")parts[3]=0;
 const mood=total>=20?'full':d.touches+d.noise*2>=20?'annoyed':'calm';
 const rates=parts.map((v,i)=>Math.round(v/[20,30,30,20][i]*100));
 const passed=parts.map((v,i)=>v >= [20,30,30,20][i]*0.7);
 const levels=parts.map((v,i)=>v >= [20,30,30,20][i]*0.7?2:v >= [20,30,30,20][i]*0.4?1:0);
 const extras=[Math.min(100,d.play*20),d.knob?100:0]; const complete=passed.every(Boolean)&&extras.every(v=>v===100); return {parts,rates,passed,levels,total:sum(parts),mood,foodTotal:total,buttons,extras,complete};
 }
 return {read,update,score,sum,reset:()=>sessionStorage.removeItem(key)};
})();
