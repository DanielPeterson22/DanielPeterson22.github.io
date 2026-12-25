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
