/* Council page: search, grouped cards, and a full biography page for each member with Previous / Next.
   Page id: council2.  The members are listed inside this file (see MEMBERS below). */
(function(){
if(new URLSearchParams(location.search).get('p')!=='council2')return;

/* ======================= EDIT THE MEMBERS HERE =======================
   One block per person, in the order you want them shown.
   Keep a comma after every member and after every { } [ ] item except the last in a list.
   Leave a field out (or empty "") and it is simply not shown.
   Fields: n name, r role, img photo, e email, inst institute,
           bio paragraphs, tags research topics, hl highlights, links buttons.   */
const MEMBERS=[
 {n:"Prof. Sandeep Kumar",r:"President",img:"images/council/sandeepK.jpg",e:"skumar.sandeep@gmail.com",
  inst:"Raman Research Institute (RRI) / NMIT, Bengaluru",
  bio:[
   "Prof. Sandeep Kumar is an internationally acclaimed chemist and one of the foremost authorities on discotic liquid crystals, columnar mesophases, and supramolecular soft materials. After earning his Ph.D. from Banaras Hindu University, he spent decades shaping India’s liquid crystal chemistry program at the Raman Research Institute (RRI), Bengaluru, and continues his academic leadership at Nitte Meenakshi Institute of Technology (NMIT), Bengaluru.",
   "His research bridges synthetic organic chemistry and soft-matter physics, pioneering novel discotic mesogens, liquid-crystal–nanoparticle composites, and self-assembled organic semiconductors designed for photovoltaics, light-emitting diodes, and molecular electronics."
  ],
  tags:["Discotic Liquid Crystals","Columnar Mesophases","Organic Photovoltaics","LC Nanocomposites","Supramolecular Chemistry"],
  hl:[
   "President of the Indian Liquid Crystal Society (ILCS), guiding national scientific conferences and society governance.",
   "Consistently ranked among Stanford/Elsevier World’s Top 2% Scientists and Top 0.05% global scholars in Liquid Crystals.",
   "Author of foundational monographs and over 140 peer-reviewed papers on discotic and unconventional liquid crystals.",
   "Serves in senior editorial leadership for international chemistry and soft-materials journals."
  ],
  links:[["Biography","https://wwws.rri.res.in/htmls/library/imprints_collection/bios/sandeepkumar.html"],["Google Scholar","https://scholar.google.com/citations?user=AI_wSdAAAAAJ&hl=en"]]},
 {n:"Prof. C.V. Yelamaggad",r:"Vice President",img:"images/council/yelamaggad.jpg",e:"yelamaggad@cens.res.in",
  inst:"Centre for Nano and Soft Matter Sciences (CeNS), Bengaluru",
  bio:[
   "Prof. Channabasaveshwar V. Yelamaggad is a Senior Scientist and Professor at the Centre for Nano and Soft Matter Sciences (CeNS), Bengaluru. Holding M.Sc. and Ph.D. degrees in Organic Chemistry from Karnatak University, Dharwad, he is internationally celebrated for the molecular design and synthesis of unconventional soft-matter architectures.",
   "His laboratory has made landmark contributions to bent-core (banana) liquid crystals, chiral mesogens, twist-grain-boundary phases, discotic organogels, and photo-responsive soft materials with electro-optic and sensing functionalities."
  ],
  tags:["Bent-Core Liquid Crystals","Chiral Mesogens","Molecular Organogels","Twist Grain Boundary Phases","Functional Soft Matter"],
  hl:[
   "Vice President of the Indian Liquid Crystal Society and recipient of the prestigious ILCS Gold Medal.",
   "Fellow of the Royal Society of Chemistry (FRSC) and Karnataka Science and Technology Academy (KSTA).",
   "Recipient of the CRSI Bronze Medal, MRSI Medal, Society of Materials Chemistry Silver Medal, and Dr. Raja Ramanna State Award.",
   "Appointed Dr. T. M. A. Pai Endowment Chair in Advanced Functional Materials."
  ],
  links:[["Biography","https://www.cens.res.in/en/faculty/yelamaggad.html"],["Google Scholar","https://scholar.google.com/citations?hl=en&user=5VXbDioAAAAJ"]]},
 {n:"Prof. S. K. Pal",r:"Secretary",img:"images/council/Shantanu-K.-Pal.jpg",e:"skpal@iisermohali.ac.in",
  inst:"Indian Institute of Science Education and Research (IISER) Mohali",
  bio:[
   "Prof. Santanu Kumar Pal (FRSC) is a Professor in the Department of Chemical Sciences at IISER Mohali. Following his M.Sc. from the University of Calcutta and Ph.D. in complex fluids and functionalized soft nanomaterials from the Raman Research Institute, Bengaluru, he carried out postdoctoral research at the University of Wisconsin–Madison, USA.",
   "At IISER Mohali, his group investigates the entire spectrum from synthetic design of discotic and bent-shaped liquid crystals to charge-transporting thin films and optical liquid-crystal biosensors capable of detecting biomolecular interactions at aqueous interfaces."
  ],
  tags:["Liquid Crystal Biosensors","Discotic Semiconductors","Bent-Shaped Mesogens","Aqueous–LC Interfaces","Supramolecular Assemblies"],
  hl:[
   "Secretary of the Indian Liquid Crystal Society and Fellow of the Royal Society of Chemistry (FRSC).",
   "Recipient of the ILCS Silver Medal, CRSI Bronze Medal, INSA Medal for Young Scientists, and NASI Young Scientist Platinum Jubilee Award.",
   "Editorial Board Member of Liquid Crystals and Associate Editor of Bulletin of Materials Science.",
   "Co-author of the Cambridge University Press monograph 'Liquid Crystal Dimers' and 185+ peer-reviewed articles."
  ],
  links:[["Biography","https://web.iisermohali.ac.in/faculty/skpal/index.php/profile.html"],["Google Scholar","https://scholar.google.com/citations?user=9t9OSrgAAAAJ&hl=en&oi=ao"]]},
 {n:"Dr. P. Viswanath",r:"Invited Council Member & Treasurer",img:"images/council/viswanath.jpg",e:"viswanath@cens.res.in",
  inst:"Centre for Nano and Soft Matter Sciences (CeNS), Bengaluru",
  bio:[
   "Dr. P. Viswanath is a faculty scientist at the Centre for Nano and Soft Matter Sciences (CeNS), Bengaluru, and serves as Invited Council Member and Treasurer of the Indian Liquid Crystal Society. He oversees the financial stewardship and administrative continuity of the Society’s scientific programs.",
   "His experimental research explores interfacial soft condensed matter, Langmuir monolayers, spreading and retraction dynamics of smectic liquid-crystal domains, and nanoscale self-assembled optical architectures at air–aqueous interfaces."
  ],
  tags:["Interfacial Soft Matter","Langmuir Monolayers","Smectic Domain Dynamics","Nanostructured Films","Optical Soft Materials"],
  hl:[
   "Recipient of the prestigious Silver Medal from the Indian Liquid Crystal Society (ILCS).",
   "Published extensively in Soft Matter, ACS Applied Nano Materials, Biophysical Chemistry, and Liquid Crystals."
  ],
  links:[["Biography","https://www.cens.res.in/en/faculty/viswanath.html"]]},
 {n:"Prof. Ravindra Dhar",r:"Member & Past President",img:"images/council/ravindra-dhar.jpg",
  inst:"Centre of Materials Science, University of Allahabad",
  bio:[
   "Prof. Ravindra Dhar is Professor and Coordinator (Chair) of the Centre of Materials Science at the University of Allahabad, Prayagraj. With over three decades of research and academic mentorship since 1990, he has built one of India’s most productive experimental liquid crystal laboratories.",
   "His work encompasses broadband dielectric spectroscopy, thermodynamics, and electro-optical characterization of nematic, ferroelectric, antiferroelectric, and twist-grain-boundary liquid crystals, alongside nanocomposites incorporating carbon nanotubes, metallic nanoparticles, and quantum dots."
  ],
  tags:["Dielectric Spectroscopy","Ferroelectric & Antiferroelectric LCs","LC Nanocomposites","Phase Transitions","Electro-Optics"],
  hl:[
   "Past President of the Indian Liquid Crystal Society (ILCS) and senior Governing Council Member.",
   "Authored over 265 peer-reviewed scientific publications in leading international physics and materials journals.",
   "Coordinator of the Centre of Materials Science, University of Allahabad, mentoring generations of doctoral scholars."
  ],
  links:[["Google Scholar","https://scholar.google.com/citations?user=X3N_ntsAAAAJ&hl=en"]]},
 {n:"Prof. K. K. Raina",r:"Member",img:"images/council/k-k-raina.jpg",
  inst:"M. S. Ramaiah University of Applied Sciences / former VC, DIT University",
  bio:[
   "Prof. Kuldeep Kumar Raina is a Distinguished Professor and eminent academic administrator serving as Vice Chancellor of M. S. Ramaiah University of Applied Sciences, Bengaluru, following his distinguished tenure as Vice Chancellor of DIT University, Dehradun, and Professor at Thapar University, Patiala.",
   "In liquid crystal science and device engineering, Prof. Raina has pioneered research in polymer-dispersed liquid crystals (PDLCs), ferroelectric liquid-crystal nanocomposites, dichroic dye-doped display systems, and carbon-nanotube-aligned electro-optic devices."
  ],
  tags:["Polymer-Dispersed LCs","Display Device Physics","Ferroelectric Nanocomposites","Dichroic Dye-Doped LCs","Smart Optical Materials"],
  hl:[
   "Vice Chancellor of M. S. Ramaiah University of Applied Sciences and former Vice Chancellor of DIT University.",
   "Recognized with Vice Chancellor of the Year honors for excellence in higher education leadership.",
   "Pioneered reverse-mode PDLC architectures and nanoparticle-enhanced liquid crystal display technologies."
  ],
  links:[["Biography","https://www.msruas.ac.in/about-us/leadership/prof-kuldeep-kumar-raina"],["Google Scholar","https://scholar.google.com/citations?user=_omt7MIAAAAJ&hl=en"]]},
 {n:"Prof. K. A. Suresh",r:"Member",img:"images/council/k-a-suresh.jpg",
  inst:"Centre for Nano and Soft Matter Sciences (CeNS) / former Director, CeNS",
  bio:[
   "Prof. Kattera A. Suresh is a renowned soft-matter physicist who served as Director and Scientist of Eminence at the Centre for Nano and Soft Matter Sciences (CeNS), Bengaluru, and holds an Emeritus Professorship at the Raman Research Institute (RRI).",
   "A pillar of Indian liquid crystal research, his scientific contributions span bent-core nematic electroconvection, two-dimensional Langmuir monolayers, phase transitions in ultrathin soft-matter films, and optical phenomena in ordered fluids."
  ],
  tags:["Bent-Core Electroconvection","Langmuir Monolayers","2D Soft-Matter Films","Liquid Crystal Optics","Interfacial Physics"],
  hl:[
   "Former Director and Scientist of Eminence at the Centre for Nano and Soft Matter Sciences (CeNS), Bengaluru.",
   "Emeritus Professor at the Raman Research Institute and Past President of ILCS.",
   "Dedicated science communicator and keynote mentor for national DST-INSPIRE and soft-matter physics programs."
  ],
  links:[["Biography","https://wwws.rri.res.in/htmls/library/imprints_collection/bios/ka_suresh.html"]]},
 {n:"Prof. Rajiv Manohar",r:"Member",img:"images/council/rajiv-manohar.png",
  inst:"Liquid Crystal Laboratory, Department of Physics, University of Lucknow",
  bio:[
   "Prof. Rajiv Manohar is a Senior Professor in the Department of Physics at the University of Lucknow, where he heads the Liquid Crystal Laboratory and has served on the faculty since 1996.",
   "His research explores liquid crystal displays, dielectric relaxation dynamics, and photoluminescence and electro-optical modulation in nematic and ferroelectric liquid crystals doped with quantum dots, metal-oxide nanoparticles, and fluorescent dyes."
  ],
  tags:["Liquid Crystal Displays","Quantum-Dot LC Composites","Dielectric Relaxation","Photonic Applications","Dye-Doped Mesogens"],
  hl:[
   "Senior Professor and Head of the Liquid Crystal Laboratory at the University of Lucknow.",
   "Former Secretary of the Indian Liquid Crystal Society, actively contributing to national NCLC organization.",
   "Widely cited researcher in nanoparticle- and quantum-dot-dispersed liquid crystal electro-optics."
  ],
  links:[["Biography","https://udrc.lkouniv.ac.in/department/ViewProfile?EId=271"],["Google Scholar","https://scholar.google.com/citations?user=wBsIozYAAAAJ&hl=en"]]},
 {n:"Prof. M. B. Pandey",r:"Member",img:"images/council/m-b-pandey.png",
  inst:"University of Allahabad / V. S. S. D. College, Kanpur",
  bio:[
   "Prof. Manoj Bhushan Pandey is an experimental soft condensed matter physicist who earned his M.Sc. from Banaras Hindu University and his D.Phil. in Liquid Crystals from the University of Allahabad, followed by a DST BOYSCAST Fellowship at the University of Colorado at Boulder, USA.",
   "His research investigates chiral smectic liquid crystal sub-phases, topological defects in confined chiral nematics, and dielectric/electro-optic enhancement of display mesogens via carbon nanotubes and quantum dots, alongside active leadership in physics education."
  ],
  tags:["Chiral Smectic Sub-Phases","Topological Defects in LCs","SWCNT & QD Composites","Dielectric Spectroscopy","Soft Condensed Matter"],
  hl:[
   "Recipient of the ILCS Silver Medal (2020) and DAE-BRNS Young Scientist Award.",
   "Awarded the prestigious DST BOYSCAST Fellowship at the University of Colorado at Boulder, USA.",
   "Life Member of NASI, ILCS, and International Liquid Crystal Society, and President of RC-04A of IAPT."
  ],
  links:[["Biography","https://vssdcollege.ac.in/faculty/prof-manoj-bhushan-pandey/"],["Google Scholar","https://scholar.google.com/citations?user=TRwqgIUAAAAJ&hl=en"]]},
 {n:"Prof. A. S. Achalkumar",r:"Member",img:"images/council/a-s-achalkumar.png",
  inst:"Department of Chemistry & Centre for Sustainable Polymers, IIT Guwahati",
  bio:[
   "Prof. Ammathnadu S. Achalkumar is a Professor in the Department of Chemistry and Centre for Sustainable Polymers at the Indian Institute of Technology (IIT) Guwahati. After completing his Ph.D. at the Centre for Soft Matter Research (CeNS), Bengaluru, he held postdoctoral fellowships at the University of Leeds, UK, and RIKEN Advanced Science Institute, Japan.",
   "His Soft Matter Research Group designs solution-processable discotic and columnar liquid crystals, luminescent π-conjugated mesogens, and green-chemistry organic semiconductors for molecular electronics and light-emitting applications."
  ],
  tags:["Discotic & Columnar LCs","Molecular Electronics","Luminescent Mesogens","Sustainable Polymers","Green Chemistry"],
  hl:[
   "Associate Editor for Journal of Materials Chemistry C and Materials Advances (Royal Society of Chemistry).",
   "Leads the Soft Matter Research Group and Outreach Education initiatives at IIT Guwahati.",
   "Former Postdoctoral Fellow at RIKEN (Japan) and University of Leeds (UK); Life Member of ILCS and CRSI."
  ],
  links:[["Biography","https://iitg.ac.in/chem/page_faculty_profile.php?name=VEVJb0JJR20vTWtaWmNHajZPZWx4QT09"],["Google Scholar","https://scholar.google.com/citations?user=sxzyt94AAAAJ&hl=en"]]},
 {n:"Prof. Manjuladevi V",r:"Member",img:"images/council/manjuladevi.jpg",e:"manjula@pilani.bits-pilani.ac.in",
  inst:"Department of Physics, Birla Institute of Technology and Science (BITS), Pilani",
  bio:[
   "Prof. Manjuladevi V is Professor and Head of the Department of Physics at Birla Institute of Technology and Science (BITS), Pilani. She obtained her Ph.D. from the Raman Research Institute, Bengaluru (2004), and completed postdoctoral research at Trinity College Dublin, Ireland, before joining BITS Pilani in 2006.",
   "Her experimental soft condensed matter research focuses on unconventional liquid crystal systems, high-dipole superparaelectric and chiral mesophases, bistable electro-optical switching, and carbon-nanotube-dispersed liquid crystal nanocomposites."
  ],
  tags:["Unconventional LCs","Superparaelectric Mesophases","Electro-Optical Switching","CNT–LC Nanocomposites","Experimental Soft Matter"],
  hl:[
   "Professor and Head of Department of Physics at BITS Pilani, leading DST/SERB-sponsored soft-matter projects.",
   "Author of 60+ peer-reviewed international journal articles, 7 book chapters, and patented liquid-crystal innovations.",
   "Active international collaborator and peer reviewer for leading journals including Nature Communications and Nanoscale."
  ],
  links:[["Biography","https://www.bits-pilani.ac.in/pilani/manjuladevi-v/"],["Google Scholar","https://scholar.google.com/citations?user=wwHKYFQAAAAJ&hl=en"]]}
];
/* ===================== END OF THE MEMBERS LIST ===================== */
const $=s=>document.querySelector(s);
const E=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const slug=m=>m.n.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const css=`
.cn{text-align:center;padding:40px 0 70px;background:linear-gradient(#f4f8fa,#fff 320px)}
.cn .k{letter-spacing:.2em;font-size:13px;font-weight:700;color:#357d8d;margin:0}
.cn h1{font-family:Georgia,"Times New Roman",serif;font-size:clamp(30px,5vw,46px);color:#0a0a55;margin:6px 0 10px;text-transform:none}
.cn .u{display:block;width:70px;height:3px;background:#357d8d;margin:0 auto 18px}
.cn .i{max-width:720px;margin:0 auto 22px;color:#556}
.cn .s{width:100%;max-width:480px;padding:13px 22px;border:1px solid #d5dde0;border-radius:999px;font:inherit;text-align:center;margin-bottom:10px}
.cn .hint{color:#8a93a3;font-size:14px;margin:0 0 18px}
.cn .sh{font-family:Georgia,serif;text-transform:uppercase;letter-spacing:.06em;color:#0a0a55;display:flex;align-items:center;gap:16px;margin:34px 0 22px;font-size:24px}
.cn .sh::before,.cn .sh::after{content:"";flex:1;height:1px;background:#d5dde0}
.cn .g{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,310px));gap:22px;justify-content:center}
.cn a.c{display:block;color:inherit;text-decoration:none;background:#fff;border:1px solid #e3e8ea;border-radius:22px;padding:28px 20px 22px;box-shadow:0 8px 24px #0a0a5512;transition:.2s;cursor:pointer}
.cn a.c:hover{transform:translateY(-4px);box-shadow:0 14px 30px #0a0a5522}
.cn .ph{width:130px;height:130px;margin:0 auto 14px;box-shadow:0 0 0 3px #fff,0 0 0 4px #d5dde0;transition:.25s}
.cn a.c:hover .ph{box-shadow:0 0 0 3px #fff,0 0 0 5px #357d8d}
.cn a.c .ph img{transition:.3s}
.cn a.c:hover .ph img{transform:scale(1.07)}
.cn .c h3{font-family:Georgia,serif;color:#0a0a55;font-size:21px;margin:0}
.cn a.c:hover h3{color:#357d8d}
.cn .r{text-transform:uppercase;font-size:12.5px;letter-spacing:.06em;margin:4px 0 10px}
.cn .c p{margin:0 0 8px;font-size:14px;color:#556}
.cn .dt{max-width:780px;margin:0 auto;background:#fff;border:1px solid #e3e8ea;border-radius:22px;padding:30px 34px;text-align:left;box-shadow:0 8px 24px #0a0a5512}
.cn .bk{display:inline-block;color:#357d8d;font-weight:700;font-size:14px;text-decoration:none;margin-bottom:14px}
.cn .mh{text-align:center;border-bottom:1px solid #e3e8ea;padding-bottom:18px;margin-bottom:8px}
.cn .mh .ph{width:150px;height:150px}
.cn .nm{font-family:Georgia,serif;color:#0a0a55;font-size:clamp(26px,4vw,34px);margin:0 0 6px}
.cn .in{color:#556;margin:0;font-size:15px}
.cn .mt{font-family:Georgia,serif;color:#0a0a55;font-size:22px;margin:26px 0 10px;display:flex;align-items:center;gap:10px}
.cn .mt::before{content:"";width:22px;height:2px;background:#357d8d}
.cn .dt p{color:#445}
.cn .tgs{display:flex;flex-wrap:wrap;gap:8px}
.cn .tgs span{background:#eef5f7;border:1px solid #cfe0e5;border-radius:999px;padding:5px 14px;font-size:14px;color:#0a0a55}
.cn .dt ul{padding-left:20px;margin:0;color:#445}.cn .dt li{margin-bottom:8px}.cn .dt li::marker{color:#357d8d}
.cn .mk{margin-top:22px}
.cn .pn{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:28px;padding-top:24px;border-top:1px solid #e3e8ea}
.cn .pn a{display:flex;align-items:center;gap:12px;border:1px solid #e3e8ea;border-radius:14px;padding:12px 16px;text-decoration:none;color:inherit}
.cn .pn a:hover{border-color:#357d8d}
.cn .pn a.n{flex-direction:row-reverse;text-align:right}
.cn .pn small{display:block;font-size:11px;letter-spacing:.08em;color:#8a93a3}
.cn .pn b{display:block;font-family:Georgia,serif;color:#0a0a55;font-size:16px}
.cn .pn em{font-style:normal;font-size:13px;color:#357d8d}
.cn .pn i{flex:none;width:34px;height:34px;border-radius:50%;background:#eef5f7;display:grid;place-items:center;color:#357d8d;font-style:normal;font-size:20px}
@media(max-width:560px){.cn .pn{grid-template-columns:1fr}.cn .dt{padding:24px 18px}}`;
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');
$('#main').innerHTML='<div class="cn"><div class="wrap" id="cw"></div></div>';
const ph=m=>'<div class="ph'+(m.img?'':' x')+'">'+(m.img?'<img src="'+E(m.img)+'" alt="'+E(m.n)+'" onerror="this.parentNode.classList.add(\'x\');this.remove()">':'')+'</div>';
const SEC=['President','Executive Office Bearers','Council Members'];
const secOf=m=>m.r==='President'?SEC[0]:/vice president|secretary|treasurer/i.test(m.r)?SEC[1]:SEC[2];
const card=m=>'<a class="c" href="#'+slug(m)+'" title="Read about '+E(m.n)+'">'+ph(m)+'<h3>'+E(m.n)+'</h3><p class="r">'+E(m.r)+'</p>'+(m.inst?'<p>🏛 '+E(m.inst)+'</p>':'')+'</a>';
function draw(q){
 q=(q||'').toLowerCase();
 const hit=MEMBERS.filter(m=>[m.n,m.r,m.inst,(m.tags||[]).join(' ')].join(' ').toLowerCase().includes(q));
 $('#cl').innerHTML=hit.length?SEC.map(s=>{const L=hit.filter(m=>secOf(m)===s);
  return L.length?'<h2 class="sh">'+s+'</h2><div class="g">'+L.map(card).join('')+'</div>':''}).join(''):'<p>No member matches your search.</p>';
}
function list(){
 document.title='Council · '+SITE.short;
 $('#cw').innerHTML='<p class="k">'+E(SITE.name).toUpperCase()+'</p><h1>The Governing Council</h1><i class="u"></i>'+
 '<p class="i">The Governing Council consisting of the following members with the responsibilities shown shall administer the affairs, scientific activities, funds, and other general aspects of the Society.</p>'+
 '<input class="s" id="cs" placeholder="Search member, responsibility, or research…"><p class="hint">Click a member’s photo to read about them.</p><div id="cl"></div>';
 draw('');
 $('#cs').oninput=e=>draw(e.target.value);
}
function detail(i){
 const m=MEMBERS[i],n=MEMBERS.length,P=MEMBERS[(i+n-1)%n],N=MEMBERS[(i+1)%n];
 document.title=m.n+' · Council · '+SITE.short;
 const HL=m.hl||m.ht;
 const links=(m.links||[]).filter(x=>x&&x[1]).map(x=>'<a class="btn o" target="_blank" rel="noopener" href="'+E(x[1])+'">'+E(x[0])+'</a>').join('');
 $('#cw').innerHTML='<div class="dt"><a class="bk" href="#">← All council members</a>'+
 '<div class="mh">'+ph(m)+'<p class="r">'+E(m.r)+'</p><h2 class="nm">'+E(m.n)+'</h2>'+(m.inst?'<p class="in">🏛 '+E(m.inst)+'</p>':'')+'</div>'+
 (m.bio?'<h3 class="mt">Biography</h3>'+m.bio.map(p=>'<p>'+E(p)+'</p>').join(''):'')+
 (m.tags?'<h3 class="mt">Research Specializations</h3><div class="tgs">'+m.tags.map(t=>'<span>'+E(t)+'</span>').join('')+'</div>':'')+
 (HL?'<h3 class="mt">Academic Highlights &amp; Honors</h3><ul>'+HL.map(t=>'<li>'+E(t)+'</li>').join('')+'</ul>':'')+
 ((m.e||links)?'<div class="mk">'+(m.e?'<a class="btn o" href="mailto:'+E(m.e)+'">Email</a>':'')+links+'</div>':'')+
 (n>1?'<div class="pn"><a class="p" href="#'+slug(P)+'"><i>‹</i><span><small>PREVIOUS MEMBER</small><b>'+E(P.n)+'</b><em>'+E(P.r)+'</em></span></a>'+
 '<a class="n" href="#'+slug(N)+'"><i>›</i><span><small>NEXT MEMBER</small><b>'+E(N.n)+'</b><em>'+E(N.r)+'</em></span></a></div>':'')+'</div>';
}
function route(){
 const h=decodeURIComponent(location.hash.slice(1)),i=MEMBERS.findIndex(m=>slug(m)===h);
 i>=0?detail(i):list();
 window.scrollTo(0,0);
}
addEventListener('hashchange',route);
route();
})();