import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { createClient } from "@supabase/supabase-js";
import { QRCodeSVG } from "qrcode.react";
import "./style.css";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = SUPABASE_URL && SUPABASE_KEY ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

const QUESTIONS = [
 {q:"Kuri planeta Saulės sistemoje turi trumpiausią parą?",a:["Jupiteris","Marsas","Merkurijus","Venera"],c:0,p:1,e:"Jupiteris aplink savo ašį apsisuka maždaug per 10 valandų."},
 {q:"Kuriame mieste yra garsusis Prado muziejus?",a:["Roma","Madridas","Paryžius","Lisabona"],c:1,p:1,e:"Prado muziejus Madride yra vienas svarbiausių Europos meno muziejų."},
 {q:"Kiek širdžių turi aštuonkojis?",a:["1","2","3","4"],c:2,p:1,e:"Aštuonkojis turi tris širdis: dvi pumpuoja kraują į žiaunas, viena – į kūną."},
 {q:"Kuri šalis pirmoji įvedė moterų rinkimų teisę nacionaliniu mastu?",a:["Suomija","Naujoji Zelandija","Norvegija","Islandija"],c:1,p:2,e:"Naujoji Zelandija tai padarė 1893 metais."},
 {q:"Koks yra cheminis aukso simbolis?",a:["Ag","Au","Gd","Go"],c:1,p:1,e:"Au kilęs iš lotyniško žodžio aurum."},
 {q:"Kuris rašytojas sukūrė personažą Hercule'į Poirot?",a:["Arthur Conan Doyle","Agatha Christie","Ian Fleming","G.K. Chesterton"],c:1,p:1,e:"Belgų detektyvą Poirot sukūrė Agatha Christie."},
 {q:"Kuriame žemyne yra Namibo dykuma?",a:["Azijoje","Pietų Amerikoje","Afrikoje","Australijoje"],c:2,p:1,e:"Namibo dykuma driekiasi palei pietvakarinę Afrikos pakrantę."},
 {q:"Kiek kauliukų įprastai turi žmogaus ranka, įskaitant riešą?",a:["24","26","27","29"],c:2,p:2,e:"Žmogaus rankoje yra 27 kaulai."},
 {q:"Kuri valstybė laimėjo pirmąjį FIFA pasaulio futbolo čempionatą 1930 m.?",a:["Brazilija","Italija","Urugvajus","Argentina"],c:2,p:2,e:"Pirmąjį čempionatą namuose laimėjo Urugvajus."},
 {q:"Kuris iš šių gyvūnų yra žinduolis, nors deda kiaušinius?",a:["Koala","Echidna","Ūdra","Lemūras"],c:1,p:2,e:"Echidnos, kaip ir ančiasnapiai, priklauso kiaušinius dedantiems žinduoliams."},
 {q:"Koks miestas vadinamas „amžinuoju miestu“?",a:["Atėnai","Roma","Stambulas","Jeruzalė"],c:1,p:1,e:"Roma nuo seno vadinama Urbs Aeterna – Amžinuoju miestu."},
 {q:"Kuri kalba turi daugiausia gimtakalbių pasaulyje?",a:["Anglų","Ispanų","Hindi","Kinų (mandarinų)"],c:3,p:2,e:"Mandarinų kinų kalba turi daugiausia gimtakalbių."},
 {q:"Koks yra didžiausias žmogaus kūno organas?",a:["Kepenys","Oda","Plaučiai","Žarnynas"],c:1,p:1,e:"Oda yra didžiausias kūno organas pagal plotą ir masę."},
 {q:"Kuriame dešimtmetyje buvo paleistas pirmasis iPhone?",a:["1990-aisiais","2000-aisiais","2010-aisiais","2020-aisiais"],c:1,p:1,e:"Pirmasis iPhone pristatytas 2007 metais."},
 {q:"Kuris dailininkas nutapė „Merginą su perlo auskaru“?",a:["Rembrandt","Johannes Vermeer","Claude Monet","Jan van Eyck"],c:1,p:2,e:"Paveikslą apie 1665 m. nutapė olandų dailininkas Johannes Vermeer."},
 {q:"Kokia yra mažiausia nepriklausoma pasaulio valstybė pagal plotą?",a:["Monakas","San Marinas","Vatikanas","Lichtenšteinas"],c:2,p:3,e:"Vatikanas užima maždaug 0,49 km²."},
 {q:"Kuris metalas kambario temperatūroje yra skystas?",a:["Galio","Gyvsidabris","Litis","Cezis"],c:1,p:2,e:"Gyvsidabris kambario temperatūroje yra skystas."},
 {q:"Kiek žaidėjų vienu metu vienoje krepšinio komandoje būna aikštėje pagal FIBA taisykles?",a:["4","5","6","7"],c:1,p:1,e:"Krepšinio komanda aikštėje žaidžia penkiese."},
 {q:"Kuri upė teka per Budapeštą?",a:["Reinas","Dunojus","Sena","Vysla"],c:1,p:1,e:"Dunojus dalija Budapeštą į Budą ir Peštą."},
 {q:"Kuris iš šių skaičių yra pirminis?",a:["21","27","29","33"],c:2,p:3,e:"29 dalijasi tik iš 1 ir savęs."}
];

const makeCode = () => Math.random().toString(36).slice(2, 7).toUpperCase();
const initialState = () => ({players:[], questionIndex:0, turnIndex:0, answered:false, selected:null, scores:{}, status:"lobby", history:[]});

function App(){
 const [roomCode,setRoomCode]=useState(new URLSearchParams(location.search).get("room")?.toUpperCase()||"");
 const [name,setName]=useState("");
 const [room,setRoom]=useState(null);
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState("");
 const [joined,setJoined]=useState(false);
 const [copied,setCopied]=useState(false);
 const me=useMemo(()=>localStorage.getItem("quiz_player_id")||"",[]);
 const [playerId,setPlayerId]=useState(me);

 useEffect(()=>{ if(!supabase) return; if(!roomCode) return; loadRoom(); },[roomCode]);
 useEffect(()=>{
   if(!supabase||!roomCode) return;
   const ch=supabase.channel("room-"+roomCode).on("postgres_changes",{event:"*",schema:"public",table:"quiz_rooms",filter:`code=eq.${roomCode}`},payload=>{
     if(payload.new?.state) setRoom(payload.new);
   }).subscribe();
   return ()=>{supabase.removeChannel(ch)};
 },[roomCode]);

 async function loadRoom(){
   const {data,error}=await supabase.from("quiz_rooms").select("*").eq("code",roomCode).maybeSingle();
   if(error) setError(error.message); else if(data) setRoom(data); else setError("Tokio žaidimo kambario dar nėra.");
 }
 async function createRoom(){
   if(!supabase){setError("Pirmiausia reikia prijungti Supabase nustatymus (žr. README).");return}
   setBusy(true);setError("");
   const code=makeCode(), state=initialState();
   const {data,error}=await supabase.from("quiz_rooms").insert({code,state}).select().single();
   setBusy(false);
   if(error){setError(error.message);return}
   history.replaceState(null,"",`?room=${code}`);setRoomCode(code);setRoom(data);
 }
 async function saveState(next){
   const {data,error}=await supabase.from("quiz_rooms").update({state:next,updated_at:new Date().toISOString()}).eq("code",roomCode).select().single();
   if(error) setError(error.message); else setRoom(data);
 }
 async function join(){
   if(!name.trim()){setError("Įrašyk savo vardą.");return}
   if(!room){setError("Pirmiausia atidaryk galiojantį žaidimo kambarį.");return}
   if(room.state.players.some(p=>p.name.toLowerCase()===name.trim().toLowerCase())){setError("Toks vardas jau prisijungęs. Pasirink kitą.");return}
   const id=crypto.randomUUID(); const next={...room.state,players:[...room.state.players,{id,name:name.trim()}],scores:{...room.state.scores,[id]:0}};
   localStorage.setItem("quiz_player_id",id);setPlayerId(id);await saveState(next);setJoined(true);setError("");
 }
 const state=room?.state;
 const current=state?.players?.[state.turnIndex % Math.max(state.players.length,1)];
 const isMyTurn=!!current&&current.id===playerId;
 async function start(){if(state.players.length<2){setError("Prisijunkite bent dviese, tada pradėkite žaidimą.");return}await saveState({...state,status:"playing"});}
 async function answer(i){
   if(!isMyTurn||state.answered||state.status!=="playing")return;
   const q=QUESTIONS[state.questionIndex];const correct=i===q.c;
   const scores={...state.scores,[playerId]:(state.scores[playerId]||0)+(correct?q.p:0)};
   await saveState({...state,answered:true,selected:i,scores,history:[...state.history,{playerId,questionIndex:state.questionIndex,selected:i,correct}]});
 }
 async function nextQuestion(){
   if(!isMyTurn)return;
   const nextIndex=state.questionIndex+1;
   if(nextIndex>=QUESTIONS.length){await saveState({...state,status:"finished"});return}
   await saveState({...state,questionIndex:nextIndex,turnIndex:(state.turnIndex+1)%state.players.length,answered:false,selected:null});
 }
 const shareUrl=location.origin+location.pathname+`?room=${roomCode}`;
 async function copyLink(){await navigator.clipboard.writeText(shareUrl);setCopied(true);setTimeout(()=>setCopied(false),1800)}
 if(!supabase) return <main className="shell"><section className="panel"><div className="eyebrow">NAUJAMETINIS ŽAIDIMAS</div><h1>Protų kova</h1><p>Projektas paruoštas. Liko prijungti duomenų bazę – instrukcija yra projekto faile <b>README.md</b>.</p></section></main>;
 return <main className="shell">
  <header><div className="eyebrow">NAUJAMETINIS ŽAIDIMAS</div><h1>Protų kova <span>✦</span></h1><p>Keturi žaidėjai · 20 klausimų · apie 30 min.</p></header>
  {!roomCode ? <section className="panel"><h2>Sukurkite žaidimą</h2><p>Vienas žmogus sukuria kambarį, o kiti prisijungia nuskenavę QR kodą.</p><button disabled={busy} onClick={createRoom}>{busy?"Kuriama…":"Sukurti žaidimo kambarį"}</button></section> :
  !room ? <section className="panel"><h2>Jungiamasi prie kambario {roomCode}…</h2>{error&&<p className="error">{error}</p>}</section> :
  <>{state.status==="lobby" ? <section className="panel">
    <div className="roomtop"><div><div className="eyebrow">ŽAIDIMO KAMBARYS</div><h2>{roomCode}</h2></div><div className="qr"><QRCodeSVG value={shareUrl} size={132}/></div></div>
    <p>Nuskenuokite QR kodą arba pasidalinkite nuoroda. Visi prisijungia savo telefone.</p>
    <button className="secondary" onClick={copyLink}>{copied?"Nuoroda nukopijuota":"Kopijuoti prisijungimo nuorodą"}</button>
    <div className="players"><h3>Prisijungę žaidėjai ({state.players.length}/4)</h3>{state.players.map(p=><div className="player" key={p.id}><span className="dot"/>{p.name}</div>)}</div>
    {!state.players.some(p=>p.id===playerId) && <div className="join"><input placeholder="Tavo vardas" value={name} onChange={e=>setName(e.target.value)}/><button onClick={join}>Prisijungti</button></div>}
    {state.players.length>=2&&<button onClick={start}>Pradėti žaidimą</button>}
  </section> : state.status==="finished" ? <section className="panel"><div className="eyebrow">ŽAIDIMAS BAIGTAS</div><h2>Puikus mūšis!</h2><div className="leaderboard">{[...state.players].sort((a,b)=>(state.scores[b.id]||0)-(state.scores[a.id]||0)).map((p,i)=><div className="scoreline" key={p.id}><b>{i+1}. {p.name}</b><strong>{state.scores[p.id]||0} tšk.</strong></div>)}</div><p>Žaidėte 20 klausimų. Ačiū už žaidimą!</p></section> :
  <section className="panel">
    <div className="gamehead"><span>KLAUSIMAS {state.questionIndex+1}/{QUESTIONS.length}</span><span>{QUESTIONS[state.questionIndex].p} tšk.</span></div>
    <div className="turn">Dabar atsakinėja: <b>{current?.name}</b>{isMyTurn?<em> Tavo eilė!</em>:<small> Kiti žaidėjai laukia</small>}</div>
    <h2 className="question">{QUESTIONS[state.questionIndex].q}</h2>
    <div className="answers">{QUESTIONS[state.questionIndex].a.map((a,i)=><button key={i} className={`answer ${state.answered&&i===QUESTIONS[state.questionIndex].c?"correct":state.answered&&i===state.selected?"wrong":""}`} disabled={!isMyTurn||state.answered} onClick={()=>answer(i)}><span>{String.fromCharCode(65+i)}</span>{a}</button>)}</div>
    {state.answered&&<div className="explain"><b>{state.selected===QUESTIONS[state.questionIndex].c?"Teisingai!":"Šįkart nepavyko."}</b><p>{QUESTIONS[state.questionIndex].e}</p>{isMyTurn&&<button onClick={nextQuestion}>{state.questionIndex===QUESTIONS.length-1?"Baigti žaidimą":"Kitas klausimas"}</button>}</div>}
    <div className="scores"><h3>Rezultatai</h3>{[...state.players].sort((a,b)=>(state.scores[b.id]||0)-(state.scores[a.id]||0)).map(p=><div className="scoreline" key={p.id}><span>{p.name}{p.id===current?.id?" · dabar":""}</span><b>{state.scores[p.id]||0}</b></div>)}</div>
  </section>}
  {error&&<p className="error">{error}</p>}</>}
  <footer>Žaiskite sąžiningai. Sėkmės! 🥂</footer>
 </main>
}
createRoot(document.getElementById("root")).render(<App/>);
