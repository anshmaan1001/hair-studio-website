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
/* Customer preview account, reviews and salon dashboard. Browser-local demo only. */
let accountMode="register";
const readStore=(key)=>{try{return JSON.parse(localStorage.getItem(key)||"[]")}catch{return []}};
document.querySelectorAll(".package-book").forEach(btn=>btn.addEventListener("click",()=>{select.value="";const packageName=btn.dataset.package;document.getElementById("bookingNotes").value="Interested in the "+packageName+" package. Please share inclusions and price.";updateSummary();document.getElementById("booking").scrollIntoView({behavior:"smooth"})}));
document.querySelectorAll("[data-account-tab]").forEach(btn=>btn.addEventListener("click",()=>{accountMode=btn.dataset.accountTab;document.querySelectorAll("[data-account-tab]").forEach(x=>x.classList.toggle("active",x===btn));document.getElementById("accountNameLabel").hidden=accountMode==="login";document.getElementById("accountPassword").autocomplete=accountMode==="login"?"current-password":"new-password";document.getElementById("accountSubmit").textContent=accountMode==="login"?"Sign in to preview ↗":"Create local account ↗";document.getElementById("accountMessage").textContent=""}));
async function digestPassword(password,salt){const data=new TextEncoder().encode(salt+password);const hash=await crypto.subtle.digest("SHA-256",data);return Array.from(new Uint8Array(hash)).map(b=>b.toString(16).padStart(2,"0")).join("")}
function showAccount(user){document.getElementById("accountForm").hidden=!!user;document.getElementById("accountWelcome").hidden=!user;if(user)document.getElementById("welcomeName").textContent="Welcome, "+user.name}
document.getElementById("accountForm").addEventListener("submit",async e=>{e.preventDefault();const name=document.getElementById("accountName").value.trim(),email=document.getElementById("accountEmail").value.trim().toLowerCase(),password=document.getElementById("accountPassword").value,msg=document.getElementById("accountMessage");let users=readStore("hairStudioDemoUsers");if(accountMode==="register"&&users.some(u=>u.email===email)){msg.textContent="An account with this email already exists on this browser.";return}if(accountMode==="register"){const salt=crypto.randomUUID();users.push({name,email,salt,passwordHash:await digestPassword(password,salt)});localStorage.setItem("hairStudioDemoUsers",JSON.stringify(users));localStorage.setItem("hairStudioDemoSession",email);showAccount({name});msg.textContent="Local preview account created."}else{const user=users.find(u=>u.email===email);if(!user||user.passwordHash!==await digestPassword(password,user.salt)){msg.textContent="Email or password is incorrect on this browser.";return}localStorage.setItem("hairStudioDemoSession",email);showAccount(user);msg.textContent="Signed in successfully."}});
const currentEmail=localStorage.getItem("hairStudioDemoSession"),currentUser=readStore("hairStudioDemoUsers").find(u=>u.email===currentEmail);if(currentUser)showAccount(currentUser);
document.getElementById("accountLogout").addEventListener("click",()=>{localStorage.removeItem("hairStudioDemoSession");showAccount(null)});
function renderReviews(){const list=document.getElementById("reviewList");list.innerHTML="";readStore("hairStudioDemoReviews").slice().reverse().slice(0,6).forEach(r=>{const card=document.createElement("article");card.className="review-item";const title=document.createElement("b");title.textContent=r.name;const stars=document.createElement("small");stars.textContent="★".repeat(r.rating)+"☆".repeat(5-r.rating);const body=document.createElement("p");body.textContent=r.text;card.append(title,stars,body);list.appendChild(card)})}
renderReviews();
document.getElementById("reviewForm").addEventListener("submit",e=>{e.preventDefault();const reviews=readStore("hairStudioDemoReviews");reviews.push({name:document.getElementById("reviewName").value.trim(),rating:Number(document.getElementById("reviewRating").value),text:document.getElementById("reviewText").value.trim(),createdAt:new Date().toISOString()});localStorage.setItem("hairStudioDemoReviews",JSON.stringify(reviews));e.target.reset();document.getElementById("reviewMessage").textContent="Thank you! Your review is saved in this browser preview.";renderReviews()});
function renderAdmin(){const bookings=readStore("hairStudioBookingRequests"),host=document.getElementById("adminBookings");document.getElementById("adminBookingCount").textContent=bookings.length+" booking requests";host.innerHTML="";if(!bookings.length){host.innerHTML='<div class="admin-empty">No booking requests saved in this browser yet. Appointment requests sent from this device will appear here.</div>';return}bookings.slice().reverse().forEach(b=>{const item=document.createElement("article");item.className="admin-booking";const left=document.createElement("div"),right=document.createElement("div"),strong=document.createElement("strong"),details=document.createElement("small");strong.textContent=b.name+" · "+b.service;details.textContent=b.date+" at "+b.time+" · "+b.phone;left.append(strong,details);right.textContent=b.notes||"No additional notes";item.append(left,right);host.appendChild(item)})}
document.getElementById("adminToggle").addEventListener("click",()=>{const panel=document.getElementById("adminPanel");panel.hidden=!panel.hidden;document.getElementById("adminToggle").textContent=panel.hidden?"Open salon dashboard":"Close salon dashboard";if(!panel.hidden)renderAdmin()});
document.getElementById("exportBookings").addEventListener("click",()=>{const rows=readStore("hairStudioBookingRequests"),cols=["name","phone","service","date","time","stylist","notes"];const csv=[cols.join(","),...rows.map(r=>cols.map(k=>'"'+String(r[k]||"").replaceAll('"','""')+'"').join(","))].join("\n");const blob=new Blob([csv],{type:"text/csv"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="hair-studio-bookings.csv";a.click();URL.revokeObjectURL(url)});
