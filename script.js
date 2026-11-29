const SUPABASE_URL="https://vvqtxruwexehddkbeouu.supabase.co";
const SUPABASE_PUBLISHABLE_KEY="sb_publishable_j33KtwLaGD13RWYGWn6qaA_uHFpnKbK";
const ADMIN_EMAIL="anshmaan1001@gmail.com";
const db=window.supabase.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY);
const $=id=>document.getElementById(id);
const say=(id,t,bad=false)=>{const e=$(id);if(e){e.textContent=t;e.style.color=bad?"#a33":""}};
const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const today=()=>{const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10)};
let user=null,mode="register",services=[],bookings=[];
const fallback=[
["Haircut","hair","A personalised cut shaped around your style."],["Haircut & Styling","hair","A fresh cut finished with a styled look."],
["Hair Wash & Blow Dry","hair","A refreshing wash and polished finish."],["Hair Spa","hair","A relaxing hair-care treatment."],
["Hair Colour","hair","Discuss global colour and colour options."],["Highlights","hair","Add dimension with a tailored colour look."],
["Keratin / Smoothening","hair","Ask the team about suitable smoothing services."],
["Beard Trim & Shape","grooming","Neat beard shaping and finishing."],["Shave","grooming","A clean, comfortable grooming service."],
["Facial","skin","Choose a facial after a skin consultation."],["Clean-up","skin","A quick refresh for your skin."],
["Waxing","skin","Ask about available areas and options."],["Threading","beauty","Precise brow and facial hair threading."],
["Manicure","beauty","Nail and hand-care service."],["Pedicure","beauty","Relaxing foot and nail care."],
["Nail Extensions & Art","beauty","Nail extensions and creative nail designs."],
["Party Makeup","beauty","Get ready for celebrations and special events."],
["Bridal / Occasion Makeup","beauty","Discuss your event look and consultation."]
];
const icons=["✂","✦","◉","♨","◈","✧","〰","⌁","▱","❋","✧","◇","⌁","✿","❀","✧","✦","♛"];
const dateInput=$("bookingDate");dateInput.min=today();dateInput.value=today();
function selected(){return services.find(s=>(s.id||s.name)===$("serviceSelect").value)||null}
function summary(){const s=selected(),d=dateInput.value,t=$("bookingTime").value;$("summaryService").textContent=s?s.name:"Service not selected";$("summaryDate").textContent=(d?new Date(d+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}):"Choose a date")+(t?" · "+t:"");}
function render(filter="all"){
 const grid=$("serviceGrid"),sel=$("serviceSelect");grid.innerHTML="";
 services.filter(s=>filter==="all"||s.category===filter).forEach(s=>{
  const card=document.createElement("article");card.className="service-card";
  const tag=s.category==="hair"?"HAIR":s.category==="skin"?"SKIN CARE":s.category==="beauty"?"BEAUTY":"GROOMING";
  card.innerHTML='<div class="service-card-top"><span class="service-icon">'+safe(s.icon)+'</span><span class="service-tag">'+tag+'</span></div><h3>'+safe(s.name)+'</h3><p>'+safe(s.description||"Ask our team for details.")+'</p><div class="service-card-bottom"><span>'+(s.price==null?"PRICE ON ENQUIRY":"₹"+Number(s.price).toLocaleString("en-IN"))+'</span><button type="button" data-name="'+safe(s.name)+'" data-id="'+safe(s.id||"")+'">Enquire & book ↗</button></div>';
  grid.appendChild(card);
 });
 $("menuCount").textContent=services.filter(s=>filter==="all"||s.category===filter).length+" SERVICES";
 const old=sel.value;sel.innerHTML='<option value="">Select a service</option>';
 services.forEach(s=>{const o=document.createElement("option");o.value=s.id||s.name;o.textContent=s.name;sel.appendChild(o)});
 if([...sel.options].some(o=>o.value===old))sel.value=old;summary();
}
async function loadServices(){
 const {data,error}=await db.from("services").select("id,name,category,description,price,duration_minutes").eq("is_active",true).order("name");
 if(error){services=fallback.map((s,i)=>({id:null,name:s[0],category:s[1],description:s[2],icon:icons[i]}));say("formMessage","Live service menu unavailable. Please refresh or contact the salon.",true);}
 else services=(data||[]).map(s=>({...s,icon:icons[Math.max(0,fallback.findIndex(f=>f[0]===s.name))]||"✦"}));
 render();
}
$("serviceGrid").addEventListener("click",e=>{const b=e.target.closest("[data-name]");if(!b)return;$("serviceSelect").value=b.dataset.id||b.dataset.name;summary();$("booking").scrollIntoView({behavior:"smooth"})});
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render(b.dataset.filter)}));
[$("serviceSelect"),dateInput,$("bookingTime")].forEach(x=>x.addEventListener("change",summary));
function setUser(u){user=u;$("accountForm").hidden=!!u;$("accountWelcome").hidden=!u;$("adminToggle").hidden=!(u&&u.email?.toLowerCase()===ADMIN_EMAIL);if(u){$("welcomeName").textContent="Welcome, "+(u.user_metadata?.full_name||u.email);$("accountWelcome").querySelector("p").textContent="Signed in as "+u.email+". Your bookings are saved securely to your account.";}else{$("adminPanel").hidden=true;}}
$("accountForm").addEventListener("submit",async e=>{
 e.preventDefault();const email=$("accountEmail").value.trim().toLowerCase(),password=$("accountPassword").value;const btn=$("accountSubmit");btn.disabled=true;say("accountMessage","Please wait…");
 try{
  if(mode==="register"){
   const name=$("accountName").value.trim();const {data,error}=await db.auth.signUp({email,password,options:{data:{full_name:name},emailRedirectTo:location.origin}});if(error)throw error;
   if(data.session){setUser(data.user);say("accountMessage","Account created and signed in.");}
   else say("accountMessage","Account created. Check your email confirmation link, then sign in.");
  }else{const {data,error}=await db.auth.signInWithPassword({email,password});if(error)throw error;setUser(data.user);say("accountMessage","Signed in successfully.");}
 }catch(err){say("accountMessage",err.message||"Authentication failed.",true);}finally{btn.disabled=false;}
});
document.querySelectorAll("[data-account-tab]").forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.accountTab;document.querySelectorAll("[data-account-tab]").forEach(x=>x.classList.toggle("active",x===b));$("accountNameLabel").hidden=mode==="login";$("accountPassword").autocomplete=mode==="login"?"current-password":"new-password";$("accountSubmit").textContent=mode==="login"?"Sign in ↗":"Create account ↗";say("accountMessage","");}));
$("accountLogout").addEventListener("click",async()=>{await db.auth.signOut();setUser(null);});
db.auth.onAuthStateChange((_event,session)=>setUser(session?.user||null));
async function initAuth(){const {data}=await db.auth.getSession();setUser(data.session?.user||null);}
$("bookingForm").addEventListener("submit",async e=>{
 e.preventDefault();if(!user){say("formMessage","Please sign in before requesting an appointment.",true);$("account").scrollIntoView({behavior:"smooth"});return;}
 const name=$("customerName").value.trim(),phone=$("customerPhone").value.trim(),service=selected(),date=dateInput.value,time=$("bookingTime").value,stylist=$("stylist").value,notes=$("bookingNotes").value.trim();
 if(!/^[6-9][0-9]{9}$/.test(phone)){say("formMessage","Enter a valid 10-digit Indian mobile number.",true);return;}
 if(!service||!date||!time||date<today()){say("formMessage","Choose a valid service, date and time.",true);return;}
 const btn=e.submitter;btn.disabled=true;say("formMessage","Saving your booking request…");
 try{
  const {data,error}=await db.from("bookings").insert({user_id:user.id,customer_name:name,customer_phone:phone,service_id:service.id||null,service_name:service.name,appointment_date:date,appointment_time:time,stylist_preference:stylist,notes}).select("id").single();
  if(error)throw error;
  say("formMessage","Booking request saved. Opening WhatsApp to notify the salon.");
  const msg="Hello Hair Studio, I submitted a booking request.\\nName: "+name+"\\nMobile: "+phone+"\\nService: "+service.name+"\\nDate: "+date+"\\nTime: "+time+"\\nStylist: "+stylist+"\\nBooking reference: "+data.id+"\\nNotes: "+(notes||"None")+"\\nPlease confirm availability and price.";
  window.open("https://wa.me/919355772760?text="+encodeURIComponent(msg),"_blank","noopener");e.target.reset();dateInput.value=today();summary();
 }catch(err){say("formMessage",err.message||"Could not save booking. Please sign in again.",true);}finally{btn.disabled=false;}
});
async function renderReviews(){
 const list=$("reviewList");list.innerHTML="";const {data,error}=await db.from("reviews").select("customer_name,rating,review_text").eq("is_approved",true).order("created_at",{ascending:false}).limit(6);
 if(error){list.textContent="Reviews temporarily unavailable.";return;}
 (data||[]).forEach(r=>{const card=document.createElement("article");card.className="review-item";const b=document.createElement("b"),stars=document.createElement("small"),p=document.createElement("p");b.textContent=r.customer_name;stars.textContent="★".repeat(r.rating)+"☆".repeat(5-r.rating);p.textContent=r.review_text;card.append(b,stars,p);list.append(card);});
 if(!data?.length)list.textContent="No published reviews yet. Be the first to share your experience.";
}
$("reviewForm").addEventListener("submit",async e=>{
 e.preventDefault();if(!user){say("reviewMessage","Please sign in before submitting a review.",true);$("account").scrollIntoView({behavior:"smooth"});return;}
 const btn=e.submitter;btn.disabled=true;
 try{const {error}=await db.from("reviews").insert({user_id:user.id,customer_name:$("reviewName").value.trim(),rating:Number($("reviewRating").value),review_text:$("reviewText").value.trim(),is_approved:false});if(error)throw error;e.target.reset();say("reviewMessage","Review submitted and waiting for salon approval.");}
 catch(err){say("reviewMessage",err.message||"Could not submit review.",true);}finally{btn.disabled=false;}
});
function downloadCSV(rows){
 const cols=["customer_name","customer_phone","service_name","appointment_date","appointment_time","stylist_preference","status","notes"];
 const csv=[cols.join(","),...rows.map(r=>cols.map(k=>'"'+String(r[k]??"").replaceAll('"','""')+'"').join(","))].join("\\n");
 const blob=new Blob([csv],{type:"text/csv"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="hair-studio-bookings.csv";a.click();URL.revokeObjectURL(url);
}
async function adminDashboard(){
 if(!user||user.email?.toLowerCase()!==ADMIN_EMAIL){say("formMessage","Admin access denied. Sign in with the salon admin account.",true);return;}
 const host=$("adminBookings");host.textContent="Loading bookings…";
 const {data,error}=await db.from("bookings").select("*").order("appointment_date",{ascending:false}).order("appointment_time",{ascending:false});
 if(error){host.textContent="Could not load bookings: "+error.message;return;}
 bookings=data||[];$("adminBookingCount").textContent=bookings.length+" booking requests";host.innerHTML="";
 if(!bookings.length)host.textContent="No booking requests yet.";
 bookings.forEach(b=>{
  const item=document.createElement("article");item.className="admin-booking";const left=document.createElement("div"),right=document.createElement("div"),strong=document.createElement("strong"),small=document.createElement("small");
  strong.textContent=b.customer_name+" · "+b.service_name;small.textContent=b.appointment_date+" at "+String(b.appointment_time).slice(0,5)+" · "+b.customer_phone+" · "+b.status;left.append(strong,small);
  const select=document.createElement("select");["pending","confirmed","completed","cancelled"].forEach(v=>{const o=document.createElement("option");o.value=v;o.textContent=v;select.append(o)});select.value=b.status;
  select.addEventListener("change",async()=>{select.disabled=true;const {error}=await db.from("bookings").update({status:select.value}).eq("id",b.id);if(error){say("formMessage","Update failed: "+error.message,true);select.value=b.status;}else{b.status=select.value;small.textContent=b.appointment_date+" at "+String(b.appointment_time).slice(0,5)+" · "+b.customer_phone+" · "+b.status;}select.disabled=false;});
  right.append(select);item.append(left,right);host.append(item);
 });
 $("exportBookings").onclick=()=>downloadCSV(bookings);
 const rh=$("adminReviews");rh.innerHTML="";const {data:reviews,error:re}=await db.from("reviews").select("*").eq("is_approved",false).order("created_at",{ascending:false});
 if(re){rh.textContent="Could not load reviews: "+re.message;return;}if(!reviews?.length){rh.textContent="No reviews waiting for approval.";return;}
 reviews.forEach(r=>{const item=document.createElement("article");item.className="admin-booking";const left=document.createElement("div"),b=document.createElement("strong"),p=document.createElement("small"),approve=document.createElement("button");b.textContent=r.customer_name+" · "+"★".repeat(r.rating);p.textContent=r.review_text;left.append(b,p);approve.className="button button-gold";approve.textContent="Approve review";approve.onclick=async()=>{approve.disabled=true;const {error}=await db.from("reviews").update({is_approved:true}).eq("id",r.id);if(error){say("formMessage","Approval failed: "+error.message,true);approve.disabled=false;}else{item.remove();renderReviews();}};item.append(left,approve);rh.append(item);});
}
$("adminToggle").addEventListener("click",async()=>{if(!user||user.email?.toLowerCase()!==ADMIN_EMAIL){say("formMessage","Sign in with the administrator account first.",true);$("account").scrollIntoView({behavior:"smooth"});return;}const panel=$("adminPanel");panel.hidden=!panel.hidden;$("adminToggle").textContent=panel.hidden?"Open salon dashboard":"Close salon dashboard";if(!panel.hidden)await adminDashboard();});
$("menuToggle").addEventListener("click",()=>$("navMenu").classList.toggle("open"));
document.querySelectorAll("#navMenu a").forEach(a=>a.addEventListener("click",()=>$("navMenu").classList.remove("open")));
$("year").textContent=new Date().getFullYear();
const lightbox=$("lightbox"),lightboxImg=$("lightboxImage");
document.querySelectorAll(".gallery-item").forEach(item=>item.addEventListener("click",()=>{lightboxImg.src=item.dataset.full;lightbox.classList.add("show");lightbox.setAttribute("aria-hidden","false")}));
function closeLightbox(){lightbox.classList.remove("show");lightbox.setAttribute("aria-hidden","true");lightboxImg.src="";}
$("lightboxClose").addEventListener("click",closeLightbox);lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLightbox()});
document.querySelectorAll(".package-book").forEach(b=>b.addEventListener("click",()=>{$("bookingNotes").value="Interested in the "+b.dataset.package+" package. Please share inclusions and price.";$("booking").scrollIntoView({behavior:"smooth"})}));
(async()=>{await loadServices();await initAuth();await renderReviews();summary();})();
