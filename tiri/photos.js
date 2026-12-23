document.querySelectorAll('.reel').forEach(box=>{
 const img=box.querySelector('img'), btn=box.querySelector('button');
 let second=false;
 btn.onclick=()=>{
  [img.dataset.next,img.src]=[img.getAttribute('src'),img.dataset.next];
  [img.dataset.alt,img.alt]=[img.alt,img.dataset.alt];
  second=!second;
  btn.firstElementChild.textContent=second?'2 / 2':'1 / 2';
  box.classList.toggle('second',second);
 };
});
document.querySelectorAll('.mapshot').forEach(box=>{
 const button=document.createElement('button');
 button.type='button';
 button.textContent=t('Atvērt karti','Открыть карту','Open map');
 button.onclick=()=>{
  const frame=box.querySelector('iframe');
  frame.src=maps[1].replace('!1sru!2slv','!1s'+document.documentElement.lang+'!2slv');
  frame.hidden=false;
  button.remove();
 };
 box.querySelector('iframe').hidden=true;
 box.append(button);
});
