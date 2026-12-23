const express=require('express');
const pino=require('pino');
const {default:makeWASocket,useMultiFileAuthState,fetchLatestBaileysVersion,DisconnectReason}=require('@whiskeysockets/baileys');
const app=express();
app.get('/',(r,s)=>s.send('SAVAGE BOT ONLINE 🔥'));
app.listen(process.env.PORT||10000,()=>console.log('Server running'));
async function start(){
 const {state,saveCreds}=await useMultiFileAuthState('auth');
 const {version}=await fetchLatestBaileysVersion();
 const sock=makeWASocket({version,auth:state,logger:pino({level:'silent'}),printQRInTerminal:false});
 sock.ev.on('creds.update',saveCreds);
 if(!sock.authState.creds.registered){
   const num=(process.env.PHONE_NUMBER||''256769308476'Okay copy this number only ❤️ Long-press it, tap *Copy*:
256769308476
Then go back to GitHub, tap between the `''` in red circle, long-press there, tap *Paste*.

Send screenshot after paste.||'256769308476').replace(/\D/g,'');
   if(num){await new Promise(r=>setTimeout(r,3000));
     const code=await sock.requestPairingCode(num);
     console.log('PAIRING CODE:',code);
   } else console.log('NO PHONE_NUMBER SET IN RENDER');
 }
 sock.ev.on('connection.update',({connection,lastDisconnect})=>{
   if(connection==='open')console.log('BOT CONNECTED ✅');
   if(connection==='close'){
     const code=lastDisconnect?.error?.output?.statusCode;
     if(code!==DisconnectReason.loggedOut)start();
     else console.log('LOGGED OUT');
   }
 });
 sock.ev.on('messages.upsert',async({messages})=>{
   const m=messages[0]; if(!m.message||m.key.remoteJid==='status@broadcast')return;
   const from=m.key.remoteJid;
   const text=(m.message.conversation||m.message.extendedTextMessage?.text||'').trim().toLowerCase();
   if(text==='.ping')await sock.sendMessage(from,{text:'🏓 Pong! Savage Bot is alive 🔥'});
   else if(text==='.menu')await sock.sendMessage(from,{text:'🔥 *SAVAGE BOT MENU* 🔥\n\n.ping - Check bot\n.menu - Show menu\n.alive - Bot status\n.owner - Owner'});
   else if(text==='.alive')await sock.sendMessage(from,{text:'✅ I am alive and savage 🔥'});
   else if(text==='.owner')await sock.sendMessage(from,{text:'👑 Owner: Sofi'});
 });
}
start();
