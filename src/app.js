const $=s=>document.querySelector(s);
const modal=$('#modal'), body=$('#modal-body');
const data={
 settings:['Sozlamalar','<div class="listrow">Ovozlar</div><div class="listrow">Musiqa</div><div class="listrow">Do‘stlarni taklif qilish</div><div class="listrow">Profil parametrlari</div><div class="listrow">Biz bilan bog‘lanish</div>'],
 rating:['Reyting','<div class="listrow">TOP reyting — original ro‘yxat va ballar keyingi bosqichda ulanadi.</div>'],
 achievements:['Yutuqlar','<div class="grid">'+Array.from({length:12},(_,i)=>'<div class="tile">🏅<br>Yutuq '+(i+1)+'</div>').join('')+'</div>'],
 bottles:['Butilkalar','<div class="grid">'+['🍾','🧴','🍶','🍷','🥃','🧪','🫙','🍸','🧉'].map((x,i)=>'<div class="tile">'+x+'<br>Butilka '+(i+1)+'</div>').join('')+'</div>'],
 rewards:['O‘yin vaqti uchun mukofotlar','<div class="listrow">Mukofot taymeri</div><div class="listrow">Vaqt bosqichlari</div><div class="listrow">TOP o‘yinchilar</div>'],
 frames:['Bezaklar','<div class="grid">'+Array.from({length:18},()=>'<div class="tile">✧<br>Bezak</div>').join('')+'</div>'],
 gifts:['Sovg‘alar','<div class="grid">'+['🎁','🌹','💎','⭐','🎂','💐'].map(x=>'<div class="tile">'+x+'</div>').join('')+'</div>'],
 players:['O‘yinchilar','<div class="listrow">O‘yinchilar boshqaruvi — original qoidalar bo‘yicha keyingi bosqichda ulanadi.</div>']
};
document.querySelectorAll('[data-open]').forEach(btn=>btn.addEventListener('click',()=>{
 const item=data[btn.dataset.open];body.innerHTML='<h2>'+item[0]+'</h2>'+item[1];modal.showModal();
}));
$('#close').addEventListener('click',()=>modal.close());
let active=false;
$('#spin').addEventListener('click',()=>{
 if(active)return;active=true;$('#spin').classList.add('spinning');$('#prompt').textContent='Butilka aylanmoqda...';$('#turn').textContent='Raund davom etmoqda';
 setTimeout(()=>{$('#spin').classList.remove('spinning');$('#prompt').textContent='Navbatdagi o‘yinchi tanlandi';$('#turn').textContent='Vizual demo — original server qoidalari ulanmagan';active=false;},3500);
});
if(window.Telegram?.WebApp){Telegram.WebApp.ready();Telegram.WebApp.expand();}
