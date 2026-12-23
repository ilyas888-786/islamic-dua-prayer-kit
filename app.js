const DUAS=[
["Before eating","Bismillah (In the name of Allah).","Sahih al-Bukhari 5376"],
["After eating","Alhamdulillahil-ladhi at'amana wa saqana wa ja'alana muslimin — All praise is for Allah who fed us, gave us drink and made us Muslims.","Sunan Abi Dawud 3850"],
["Leaving home","Bismillah, tawakkaltu 'alallah, la hawla wa la quwwata illa billah — In Allah's name, I trust in Allah; there is no power except with Allah.","Sunan Abi Dawud 5095"],
["Entering home","Bismillah wa lajna, wa bismillah kharajna, wa 'ala rabbina tawakkalna — In Allah's name we enter and leave, and upon our Lord we rely.","Sunan Abi Dawud 5096"],
["For parents","Rabbir-hamhuma kama rabbayani saghira — My Lord, have mercy on them as they raised me when I was small.","Qur'an 17:24"],
["For knowledge","Rabbi zidni 'ilma — My Lord, increase me in knowledge.","Qur'an 20:114"],
["In difficulty","Hasbunallahu wa ni'mal wakil — Allah is sufficient for us, and He is the best Disposer of affairs.","Qur'an 3:173"],
["Gratitude","Alhamdulillahi 'ala kulli hal — All praise is for Allah in every situation.","Sunan Ibn Majah 3803"]];
document.getElementById('duas').innerHTML=DUAS.map(d=>`<div class="item"><span class="tag">${d[0]}</span><p>${d[1]}</p><small>Reference: ${d[2]}</small></div>`).join('');
let count=0;function show(){document.getElementById('count').textContent=count;
 document.getElementById('done').textContent=count>=+document.getElementById('target').value?'Target reached — Alhamdulillah 🤲':'';}
function tap(){count++;show();}
function calcTimes(){const lat=+document.getElementById('lat').value,lng=+document.getElementById('lng').value,tz=+document.getElementById('tz').value;
 const now=new Date(),start=new Date(now.getFullYear(),0,0),doy=Math.floor((now-start)/864e5);
 const decl=-23.44*Math.cos((360/365)*(doy+10)*Math.PI/180)*Math.PI/180,latR=lat*Math.PI/180;
 const noon=12+(tz*15-lng)/15;
 const hourAngle=alt=>{const c=(Math.sin(alt*Math.PI/180)-Math.sin(latR)*Math.sin(decl))/(Math.cos(latR)*Math.cos(decl));
  return c<-1||c>1?null:Math.acos(c)*180/Math.PI/15;};
 const fmt=h=>{if(h===null)return'—';h=((h%24)+24)%24;const H=Math.floor(h),M=Math.floor((h-H)*60);return String(H).padStart(2,'0')+':'+String(M).padStart(2,'0');};
 const fajr=hourAngle(-18),sun=hourAngle(-0.833),asrAlt=Math.atan(1/(1+Math.tan(Math.abs(latR-decl))))*180/Math.PI,asr=hourAngle(asrAlt);
 const rows=[['Fajr',fajr?noon-fajr:null],['Sunrise',sun?noon-sun:null],['Dhuhr',noon],['Asr',asr?noon+asr:null],['Maghrib',sun?noon+sun:null],['Isha',fajr?noon+fajr:null]];
 document.getElementById('times').innerHTML='<table>'+rows.map(r=>`<tr><td>${r[0]}</td><td><b>${fmt(r[1])}</b></td></tr>`).join('')+'</table>';}
calcTimes();
