const PASSWORD="09032025";

function login(){
 if(document.getElementById('pass').value===PASSWORD)showPage('intro');
 else document.getElementById('error').innerText='Tanggal salah 💔';
}

function showPage(id){
 document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
 document.getElementById(id).classList.add('active');
 window.scrollTo(0,0);
 if(id==='slide1'){document.getElementById('bgMusic').play().catch(()=>{});startHearts();reveal();}
}

function reveal(){
 setTimeout(()=>{
  document.querySelectorAll('.section').forEach((el,i)=>
    setTimeout(()=>el.classList.add('show'),i*300)
  );
 },300);
}

function startHearts(){
 setInterval(()=>{
  const h=document.createElement('div');
  h.className='heart';
  h.style.left=Math.random()*100+'%';
  h.style.animationDuration=(4+Math.random()*4)+'s';
  document.body.appendChild(h);
  setTimeout(()=>h.remove(),7000);
 },400);
}
let currentPage = 1;
const totalPages = 10;

function nextPage() {
  if (currentPage < totalPages) {
    document.getElementById("page" + currentPage).style.display = "none";
    currentPage++;
    document.getElementById("page" + currentPage).style.display = "block";
    window.scrollTo(0, 0);
  
  }
}

function prevPage() {
  if (currentPage > 1) {
    document.getElementById("page" + currentPage).style.display = "none";
    currentPage--;
    document.getElementById("page" + currentPage).style.display = "block";
    window.scrollTo(0, 0);
  }
}

function typeText(element, speed = 40) {
    const text = element.innerHTML;
    element.innerHTML = '';
    let i = 0;

    function typing() {
        if(i < text.length){
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }
    typing();
}