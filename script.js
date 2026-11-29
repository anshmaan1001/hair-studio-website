const services=[
{name:"Haircut",cat:"hair",icon:"✂",desc:"A personalised cut shaped around your style."},
{name:"Haircut & Styling",cat:"hair",icon:"✦",desc:"A fresh cut finished with a styled look."},
{name:"Hair Wash & Blow Dry",cat:"hair",icon:"◉",desc:"A refreshing wash and polished finish."},
{name:"Hair Spa",cat:"hair",icon:"♨",desc:"A relaxing hair-care treatment."},
{name:"Hair Colour",cat:"hair",icon:"◈",desc:"Discuss global colour and colour options."},
{name:"Highlights",cat:"hair",icon:"✧",desc:"Add dimension with a tailored colour look."},
{name:"Keratin / Smoothening",cat:"hair",icon:"〰",desc:"Ask the team about suitable smoothing services."},
{name:"Beard Trim & Shape",cat:"grooming",icon:"⌁",desc:"Neat beard shaping and finishing."},
{name:"Shave",cat:"grooming",icon:"▱",desc:"A clean, comfortable grooming service."},
{name:"Facial",cat:"skin",icon:"❋",desc:"Choose a facial after a skin consultation."},
{name:"Clean-up",cat:"skin",icon:"✧",desc:"A quick refresh for your skin."},
{name:"Waxing",cat:"skin",icon:"◇",desc:"Ask about available areas and options."},
{name:"Threading",cat:"beauty",icon:"⌁",desc:"Precise brow and facial hair threading."},
{name:"Manicure",cat:"beauty",icon:"✿",desc:"Nail and hand-care service."},
{name:"Pedicure",cat:"beauty",icon:"❀",desc:"Relaxing foot and nail care."},
{name:"Nail Extensions & Art",cat:"beauty",icon:"✧",desc:"Nail extensions and creative nail designs."},
{name:"Party Makeup",cat:"beauty",icon:"✦",desc:"Get ready for celebrations and special events."},
{name:"Bridal / Occasion Makeup",cat:"beauty",icon:"♛",desc:"Discuss your event look and consultation."}
];
const grid=document.getElementById("serviceGrid"),select=document.getElementById("serviceSelect");
function render(filter="all"){
 grid.innerHTML="";
 const items=services.filter(s=>filter==="all"||s.cat===filter);
 items.forEach(s=>{
  const card=document.createElement("article");card.className="service-card";
  card.innerHTML=`<div class="service-card-top"><span class="service-icon">${s.icon}</span><span class="service-tag">${s.cat==="hair"?"HAIR":s.cat==="skin"?"SKIN CARE":s.cat==="beauty"?"BEAUTY":"GROOMING"}</span></div><h3>${s.name}</h3><p>${s.desc}</p><div class="service-card-bottom"><span>PRICE ON ENQUIRY</span><button type="button" data-service="${s.name}">Enquire & book ↗</button></div>`;
  grid.appendChild(card);
 });
 document.getElementById("menuCount").textContent=`${items.length} SERVICES`;
}
services.forEach(s=>{const o=document.createElement("option");o.value=s.name;o.textContent=s.name;select.appendChild(o)});
render();
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");render(b.dataset.filter)}));
grid.addEventListener("click",e=>{const b=e.target.closest("[data-service]");if(!b)return;select.value=b.dataset.service;updateSummary();document.getElementById("booking").scrollIntoView({behavior:"smooth"})});
const dateEl=document.getElementById("bookingDate");
const now=new Date(),today=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
dateEl.min=today;dateEl.value=today;
function updateSummary(){
 const service=select.value,date=dateEl.value,time=document.getElementById("bookingTime").value;
 document.getElementById("summaryService").textContent=service||"Service not selected";
 const niceDate=date?new Date(date+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}):"Choose a date";
 document.getElementById("summaryDate").textContent=[niceDate,time].filter(Boolean).join(" · ")||"Choose a date and time";
}
[select,dateEl,document.getElementById("bookingTime")].forEach(el=>el.addEventListener("change",updateSummary));updateSummary();
document.getElementById("bookingForm").addEventListener("submit",e=>{
 e.preventDefault();
 const name=document.getElementById("customerName").value.trim(),phone=document.getElementById("customerPhone").value.trim(),service=select.value,date=dateEl.value,time=document.getElementById("bookingTime").value,stylist=document.getElementById("stylist").value,notes=document.getElementById("bookingNotes").value.trim();
 const msg=document.getElementById("formMessage");
 if(!/^[6-9][0-9]{9}$/.test(phone)){msg.textContent="Please enter a valid 10-digit Indian mobile number.";return}
 if(!service||!date||!time){msg.textContent="Please select a service, date and preferred time.";return}
 if(date<today){msg.textContent="Please choose today or a future date.";return}
 const request={name,phone,service,date,time,stylist,notes,createdAt:new Date().toISOString()};
 const saved=JSON.parse(localStorage.getItem("hairStudioBookingRequests")||"[]");saved.push(request);localStorage.setItem("hairStudioBookingRequests",JSON.stringify(saved));
 const text=`Hello Hair Studio,%0A%0AI would like to request an appointment.%0A%0AName: ${encodeURIComponent(name)}%0AMobile: ${encodeURIComponent(phone)}%0AService: ${encodeURIComponent(service)}%0APreferred date: ${encodeURIComponent(date)}%0APreferred time: ${encodeURIComponent(time)}%0AStylist preference: ${encodeURIComponent(stylist)}%0ANotes: ${encodeURIComponent(notes||"None")}%0A%0APlease confirm availability and the final price.`;
 msg.textContent="Your appointment details are ready. WhatsApp is opening — tap Send to submit your request.";
 window.open("https://wa.me/919355772760?text="+text,"_blank","noopener");
});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("navMenu").classList.toggle("open"));
document.querySelectorAll("#navMenu a").forEach(a=>a.addEventListener("click",()=>document.getElementById("navMenu").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
const lightbox=document.getElementById("lightbox"),lightboxImg=document.getElementById("lightboxImage");
document.querySelectorAll(".gallery-item").forEach(item=>item.addEventListener("click",()=>{lightboxImg.src=item.dataset.full;lightbox.classList.add("show");lightbox.setAttribute("aria-hidden","false")}));
function closeLightbox(){lightbox.classList.remove("show");lightbox.setAttribute("aria-hidden","true");lightboxImg.src=""}
document.getElementById("lightboxClose").addEventListener("click",closeLightbox);
lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLightbox()});