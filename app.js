/* ===================================================
   AI4IA 2026 — Full Application Logic
   =================================================== */

// =================== OFFICIAL 25 CHAPTERS ===================
const CHAPTERS = [
  { id:1,  name:'Foundations of AI Ethics & Philosophy',   theme:'T1', videos:18, approved:14, pending:4, duration:'312 min' },
  { id:2,  name:'AI Governance Models & Oversight',        theme:'T1', videos:22, approved:19, pending:3, duration:'388 min' },
  { id:3,  name:'Policy, Regulation & Legal Frameworks',   theme:'T1', videos:20, approved:16, pending:4, duration:'354 min' },
  { id:4,  name:'International AI Governance (UNESCO)',     theme:'T1', videos:12, approved:11, pending:1, duration:'215 min' },
  { id:5,  name:'Open Data & Information Accessibility',   theme:'T2', videos:15, approved:12, pending:3, duration:'278 min' },
  { id:6,  name:'AI & Journalism / Media Integrity',       theme:'T2', videos:19, approved:15, pending:4, duration:'341 min' },
  { id:7,  name:'Media Freedom & AI Risks',                theme:'T2', videos:14, approved:11, pending:3, duration:'253 min' },
  { id:8,  name:'AI Publishing & Content Moderation',      theme:'T2', videos:10, approved:7,  pending:3, duration:'188 min' },
  { id:9,  name:'Digital Inclusion & Access Gaps',         theme:'T3', videos:17, approved:13, pending:4, duration:'309 min' },
  { id:10, name:'Gender, Diversity & AI',                  theme:'T3', videos:15, approved:12, pending:3, duration:'267 min' },
  { id:11, name:'AI for Marginalised Communities',         theme:'T3', videos:18, approved:14, pending:4, duration:'325 min' },
  { id:12, name:'Language, Culture & AI',                  theme:'T3', videos:14, approved:13, pending:1, duration:'248 min' },
  { id:13, name:'AI in Healthcare & Medicine',             theme:'T4', videos:16, approved:11, pending:5, duration:'295 min' },
  { id:14, name:'AI in Environment & Climate',             theme:'T4', videos:11, approved:8,  pending:3, duration:'199 min' },
  { id:15, name:'AI in Science & Research',                theme:'T4', videos:12, approved:8,  pending:4, duration:'218 min' },
  { id:16, name:'AI in Agriculture & Food Security',       theme:'T4', videos:9,  approved:5,  pending:4, duration:'165 min' },
  { id:17, name:'Disinformation Detection & Fact-Checking',theme:'T5', videos:17, approved:16, pending:1, duration:'307 min' },
  { id:18, name:'Deepfakes, Synthetic Media & Risks',      theme:'T5', videos:15, approved:14, pending:1, duration:'269 min' },
  { id:19, name:'AI Safety, Alignment & Oversight',        theme:'T5', videos:13, approved:12, pending:1, duration:'235 min' },
  { id:20, name:'Platform Accountability',                 theme:'T5', videos:10, approved:8,  pending:2, duration:'182 min' },
  { id:21, name:'AI Literacy & Education',                 theme:'T6', videos:19, approved:15, pending:4, duration:'341 min' },
  { id:22, name:'AI in Creative Arts & Culture',           theme:'T6', videos:16, approved:12, pending:4, duration:'288 min' },
  { id:23, name:'AI & Intellectual Property',              theme:'T6', videos:17, approved:13, pending:4, duration:'309 min' },
  { id:24, name:'Human Rights & AI',                       theme:'T7', videos:15, approved:10, pending:5, duration:'270 min' },
  { id:25, name:'Privacy, Data Protection & Surveillance', theme:'T7', videos:14, approved:8,  pending:6, duration:'252 min' },
];

const THEMES = [
  { id:'T1', name:'AI Ethics, Governance & Policy',        clips:72, approved:60, pending:12, countries:14, chapters:[1,2,3,4] },
  { id:'T2', name:'AI & Information Access / Media',       clips:58, approved:45, pending:13, countries:18, chapters:[5,6,7,8] },
  { id:'T3', name:'AI Equity, Inclusion & Social Justice', clips:64, approved:52, pending:12, countries:22, chapters:[9,10,11,12] },
  { id:'T4', name:'AI in Health, Science & Environment',   clips:48, approved:32, pending:16, countries:16, chapters:[13,14,15,16] },
  { id:'T5', name:'Disinformation, Deepfakes & AI Safety', clips:55, approved:50, pending:5,  countries:19, chapters:[17,18,19,20] },
  { id:'T6', name:'AI in Education & Creative Industries', clips:52, approved:40, pending:12, countries:20, chapters:[21,22,23] },
  { id:'T7', name:'AI, Law & Human Rights',                clips:44, approved:24, pending:20, countries:14, chapters:[24,25] },
];

const VIDEOS = [
  { id:'V001', file:'AI4IA-2019-MAIN-EN-001.mp4', title:'Opening Keynote: AI & the Information Society', year:2019, edition:'AI4IA 1', speaker:'Dr. Indrajit Banerjee', type:'Main', region:'Global', country:'UNESCO HQ', language:'EN', theme:'T1', chapter:'AI Governance Models & Oversight', secChapter:'Policy & Regulation', multiTheme:false, duration:'42:18', durationMin:42, audioQuality:'High', aiConfidence:'92%', transcript:'Completed', consent:'Cleared', status:'Approved' },
  { id:'V002', file:'AI4IA-2019-SAT-KE-002.mp4', title:'African Perspectives on AI Regulation', year:2019, edition:'AI4IA 1', speaker:'Mercy Kamau', type:'Satellite', region:'East Africa', country:'Kenya', language:'EN', theme:'T1', chapter:'Policy, Regulation & Legal Frameworks', secChapter:'', multiTheme:true, duration:'28:44', durationMin:28, audioQuality:'Medium', aiConfidence:'84%', transcript:'Completed', consent:'Cleared', status:'Approved' },
  { id:'V003', file:'AI4IA-2020-MAIN-FR-003.mp4', title:'Combating Disinformation with AI Tools', year:2020, edition:'AI4IA 2', speaker:'Prof. Jean-Pierre Moreau', type:'Main', region:'Europe', country:'France', language:'FR', theme:'T5', chapter:'Disinformation Detection & Fact-Checking', secChapter:'AI Safety', multiTheme:false, duration:'35:20', durationMin:35, audioQuality:'High', aiConfidence:'89%', transcript:'Completed', consent:'Cleared', status:'Pending Review' },
  { id:'V004', file:'AI4IA-2020-SAT-NG-004.mp4', title:'Press Freedom in the Age of Deepfakes', year:2020, edition:'AI4IA 2', speaker:'Amara Nwosu', type:'Satellite', region:'West Africa', country:'Nigeria', language:'EN', theme:'T5', chapter:'Deepfakes, Synthetic Media & Risks', secChapter:'T2', multiTheme:true, duration:'22:55', durationMin:22, audioQuality:'Medium', aiConfidence:'77%', transcript:'Completed', consent:'Pending', status:'Consent Pending' },
  { id:'V005', file:'AI4IA-2021-MAIN-IN-005.mp4', title:'AI Equity: Bridging the Digital Divide', year:2021, edition:'AI4IA 3', speaker:'Dr. Priya Menon', type:'Main', region:'South Asia', country:'India', language:'EN', theme:'T3', chapter:'Digital Inclusion & Access Gaps', secChapter:'T6', multiTheme:true, duration:'47:10', durationMin:47, audioQuality:'High', aiConfidence:'91%', transcript:'Completed', consent:'Cleared', status:'Approved' },
  { id:'V006', file:'AI4IA-2021-SAT-BR-006.mp4', title:'AI in Healthcare: Latin American Context', year:2021, edition:'AI4IA 3', speaker:'Dr. Carlos Ferreira', type:'Satellite', region:'Latin America', country:'Brazil', language:'PT', theme:'T4', chapter:'AI in Healthcare & Medicine', secChapter:'T3', multiTheme:true, duration:'31:42', durationMin:31, audioQuality:'High', aiConfidence:'88%', transcript:'Completed', consent:'Cleared', status:'Approved' },
  { id:'V007', file:'AI4IA-2022-MAIN-EG-007.mp4', title:'AI and Journalism Ethics in MENA', year:2022, edition:'AI4IA 4', speaker:'Layla Al-Rashid', type:'Main', region:'MENA', country:'Egypt', language:'AR', theme:'T2', chapter:'AI & Journalism / Media Integrity', secChapter:'T1', multiTheme:true, duration:'38:55', durationMin:38, audioQuality:'High', aiConfidence:'85%', transcript:'Completed', consent:'Cleared', status:'Pending Review' },
  { id:'V008', file:'AI4IA-2022-SAT-ZA-008.mp4', title:'Open Data for AI Development in Africa', year:2022, edition:'AI4IA 4', speaker:'Sipho Dlamini', type:'Satellite', region:'Southern Africa', country:'South Africa', language:'EN', theme:'T2', chapter:'Open Data & Information Accessibility', secChapter:'T1', multiTheme:true, duration:'25:33', durationMin:25, audioQuality:'Medium', aiConfidence:'79%', transcript:'Pending', consent:'Cleared', status:'Transcribing' },
  { id:'V009', file:'AI4IA-2023-MAIN-DE-009.mp4', title:'AI Ethics Frameworks: A Global Comparison', year:2023, edition:'AI4IA 5', speaker:'Prof. Lena Muller', type:'Main', region:'Europe', country:'Germany', language:'EN', theme:'T1', chapter:'Foundations of AI Ethics & Philosophy', secChapter:'T7', multiTheme:true, duration:'52:07', durationMin:52, audioQuality:'High', aiConfidence:'93%', transcript:'Completed', consent:'Cleared', status:'Approved' },
  { id:'V010', file:'AI4IA-2023-SAT-JP-010.mp4', title:'AI Safety: Regulatory Approaches in Asia', year:2023, edition:'AI4IA 5', speaker:'Yuki Tanaka', type:'Satellite', region:'East Asia', country:'Japan', language:'JP', theme:'T5', chapter:'AI Safety, Alignment & Oversight', secChapter:'T1', multiTheme:true, duration:'29:18', durationMin:29, audioQuality:'High', aiConfidence:'87%', transcript:'Completed', consent:'Cleared', status:'Approved' },
  { id:'V011', file:'AI4IA-2023-MAIN-US-011.mp4', title:'Algorithmic Accountability and Law', year:2023, edition:'AI4IA 5', speaker:'Prof. Amira Hassan', type:'Main', region:'North America', country:'USA', language:'EN', theme:'T7', chapter:'Human Rights & AI', secChapter:'T1', multiTheme:true, duration:'44:32', durationMin:44, audioQuality:'High', aiConfidence:'90%', transcript:'Completed', consent:'Cleared', status:'Pending Review' },
  { id:'V012', file:'AI4IA-2024-SAT-RW-012.mp4', title:'AI Literacy for Youth: Rwanda Initiative', year:2024, edition:'AI4IA 6', speaker:'Marie Uwimana', type:'Satellite', region:'East Africa', country:'Rwanda', language:'RW', theme:'T6', chapter:'AI Literacy & Education', secChapter:'T3', multiTheme:true, duration:'18:45', durationMin:18, audioQuality:'Medium', aiConfidence:'82%', transcript:'Completed', consent:'Pending', status:'Consent Pending' },
  { id:'V013', file:'AI4IA-2024-MAIN-CN-013.mp4', title:'AI and Privacy: Data Protection Frameworks', year:2024, edition:'AI4IA 6', speaker:'Dr. Wei Zhang', type:'Main', region:'East Asia', country:'China', language:'ZH', theme:'T7', chapter:'Privacy, Data Protection & Surveillance', secChapter:'T1', multiTheme:true, duration:'40:10', durationMin:40, audioQuality:'Low', aiConfidence:'—', transcript:'Failed', consent:'Denied', status:'Failed' },
  { id:'V014', file:'AI4IA-2022-MAIN-CA-014.mp4', title:'Creative AI: Intellectual Property Questions', year:2022, edition:'AI4IA 4', speaker:'Prof. Sophie Tremblay', type:'Main', region:'North America', country:'Canada', language:'EN', theme:'T6', chapter:'AI & Intellectual Property', secChapter:'T7', multiTheme:true, duration:'33:22', durationMin:33, audioQuality:'High', aiConfidence:'88%', transcript:'Completed', consent:'Cleared', status:'Approved' },
  { id:'V015', file:'AI4IA-2021-SAT-NG-015.mp4', title:'Media Freedom & AI in Nigeria', year:2021, edition:'AI4IA 3', speaker:'Chidi Okafor', type:'Satellite', region:'West Africa', country:'Nigeria', language:'EN', theme:'T2', chapter:'Media Freedom & AI Risks', secChapter:'T5', multiTheme:true, duration:'24:11', durationMin:24, audioQuality:'High', aiConfidence:'86%', transcript:'Completed', consent:'Cleared', status:'Approved' },
  { id:'V016', file:'AI4IA-2020-MAIN-JO-016.mp4', title:'AI Governance and Human Rights in MENA', year:2020, edition:'AI4IA 2', speaker:'Dr. Ahmed Al-Khatib', type:'Main', region:'MENA', country:'Jordan', language:'AR', theme:'T7', chapter:'Human Rights & AI', secChapter:'T3', multiTheme:true, duration:'36:48', durationMin:36, audioQuality:'Medium', aiConfidence:'81%', transcript:'Pending', consent:'Cleared', status:'Transcribing' },
  { id:'V017', file:'AI4IA-2023-SAT-KE-017.mp4', title:'AI in Agriculture: Kenyan Smallholders', year:2023, edition:'AI4IA 5', speaker:'Grace Wanjiku', type:'Satellite', region:'East Africa', country:'Kenya', language:'SW', theme:'T4', chapter:'AI in Agriculture & Food Security', secChapter:'T3', multiTheme:true, duration:'21:30', durationMin:21, audioQuality:'Medium', aiConfidence:'80%', transcript:'Completed', consent:'Cleared', status:'Approved' },
  { id:'V018', file:'AI4IA-2024-MAIN-FR-018.mp4', title:'AI Governance: UNESCO Perspectives', year:2024, edition:'AI4IA 6', speaker:'Tawfik Jelassi', type:'Main', region:'Global', country:'UNESCO HQ', language:'EN', theme:'T1', chapter:'International AI Governance (UNESCO)', secChapter:'', multiTheme:false, duration:'27:55', durationMin:27, audioQuality:'High', aiConfidence:'95%', transcript:'Completed', consent:'Cleared', status:'Approved' },
  { id:'V019', file:'AI4IA-2022-SAT-PH-019.mp4', title:'Disinformation in Southeast Asia', year:2022, edition:'AI4IA 4', speaker:'Maria Santos', type:'Satellite', region:'Southeast Asia', country:'Philippines', language:'EN', theme:'T5', chapter:'Disinformation Detection & Fact-Checking', secChapter:'T2', multiTheme:true, duration:'19:25', durationMin:19, audioQuality:'Medium', aiConfidence:'83%', transcript:'Completed', consent:'Pending', status:'Consent Pending' },
  { id:'V020', file:'AI4IA-2023-MAIN-SA-020.mp4', title:'AI in Healthcare: Gulf Region Perspectives', year:2023, edition:'AI4IA 5', speaker:'Dr. Fatima Al-Saud', type:'Main', region:'MENA', country:'Saudi Arabia', language:'AR', theme:'T4', chapter:'AI in Healthcare & Medicine', secChapter:'', multiTheme:false, duration:'39:17', durationMin:39, audioQuality:'High', aiConfidence:'89%', transcript:'Completed', consent:'Cleared', status:'Pending Review' },
];

const SPEAKERS = [
  { name:'Dr. Amira Hassan', org:'Cairo University', region:'MENA', country:'Egypt', videos:4, editions:'3,5', themes:'T1,T7', consent:'Cleared', type:'Full Archive', expiry:'Dec 2026', reqSent:'Feb 12, 2026', lastReminder:'—', blockedClips:0 },
  { name:'Prof. Lena Muller', org:'TU Berlin', region:'Europe', country:'Germany', videos:3, editions:'5', themes:'T1', consent:'Cleared', type:'Full Archive', expiry:'Jun 2027', reqSent:'Jan 28, 2026', lastReminder:'—', blockedClips:0 },
  { name:'Mercy Kamau', org:'Strathmore University', region:'East Africa', country:'Kenya', videos:2, editions:'1', themes:'T1', consent:'Pending', type:'—', expiry:'—', reqSent:'Mar 10, 2026', lastReminder:'Apr 15, 2026', blockedClips:2 },
  { name:'Dr. Priya Menon', org:'IIT Delhi', region:'South Asia', country:'India', videos:5, editions:'3', themes:'T3,T6', consent:'Cleared', type:'Clips Only', expiry:'Mar 2027', reqSent:'Jan 20, 2026', lastReminder:'—', blockedClips:0 },
  { name:'Amara Nwosu', org:'Premium Times Nigeria', region:'West Africa', country:'Nigeria', videos:3, editions:'2', themes:'T5,T2', consent:'Pending', type:'—', expiry:'—', reqSent:'Feb 28, 2026', lastReminder:'Apr 5, 2026', blockedClips:3 },
  { name:'Dr. Carlos Ferreira', org:'FIOCRUZ', region:'Latin America', country:'Brazil', videos:2, editions:'3', themes:'T4', consent:'Cleared', type:'Full Archive', expiry:'Aug 2027', reqSent:'Jan 15, 2026', lastReminder:'—', blockedClips:0 },
  { name:'Yuki Tanaka', org:'NICT Japan', region:'East Asia', country:'Japan', videos:1, editions:'5', themes:'T5', consent:'Cleared', type:'Full Archive', expiry:'Nov 2026', reqSent:'Feb 2, 2026', lastReminder:'—', blockedClips:0 },
  { name:'Marie Uwimana', org:'Rwanda Education Board', region:'East Africa', country:'Rwanda', videos:2, editions:'6', themes:'T6', consent:'Pending', type:'—', expiry:'—', reqSent:'Mar 22, 2026', lastReminder:'May 10, 2026', blockedClips:2 },
  { name:'Dr. Wei Zhang', org:'Tsinghua University', region:'East Asia', country:'China', videos:2, editions:'6', themes:'T7', consent:'Denied', type:'Denied', expiry:'—', reqSent:'Feb 10, 2026', lastReminder:'Mar 31, 2026', blockedClips:2 },
  { name:'Prof. Sophie Tremblay', org:'McGill University', region:'North America', country:'Canada', videos:3, editions:'4', themes:'T6,T7', consent:'Cleared', type:'Full Archive', expiry:'Sep 2027', reqSent:'Jan 10, 2026', lastReminder:'—', blockedClips:0 },
];

const USERS = [
  { name:'Raj Kumar', email:'raj@ai4ia.org', role:'Admin', region:'Global', status:'Active', lastLogin:'Today, 09:12' },
  { name:'Dr. Amira Hassan', email:'amira@cairouni.edu', role:'Reviewer', region:'MENA', status:'Active', lastLogin:'Today, 08:47' },
  { name:'Sofia Kaur', email:'sofia@ai4ia.org', role:'Curator', region:'South Asia', status:'Active', lastLogin:'Yesterday' },
  { name:'Jean-Pierre Dubois', email:'jp@ai4ia.org', role:'Producer', region:'Europe', status:'Active', lastLogin:'Jun 6, 2026' },
  { name:'Grace Wanjiku', email:'grace@strathmore.edu', role:'Curator', region:'East Africa', status:'Active', lastLogin:'Today, 07:30' },
  { name:'Priya Menon', email:'priya@iit.ac.in', role:'Rights Manager', region:'South Asia', status:'Active', lastLogin:'Jun 5, 2026' },
  { name:'Carlos Ferreira', email:'carlos@fiocruz.br', role:'Reviewer', region:'Latin America', status:'Inactive', lastLogin:'Jun 1, 2026' },
  { name:'Emma Wilson', email:'emma@ai4ia.org', role:'Technical', region:'Global', status:'Active', lastLogin:'Today, 10:01' },
];

const JOBS = [
  { id:'J001', name:'AI4IA-2024-SAT-PK-044.mp4', stage:'Generating transcript (Whisper v3)...', pct:72, status:'running' },
  { id:'J002', name:'AI4IA-2024-MAIN-BD-045.mp4', stage:'Speaker diarisation in progress...', pct:48, status:'running' },
  { id:'J003', name:'AI4IA-2023-SAT-GH-046.mp4', stage:'Theme clustering (BERT)...', pct:91, status:'running' },
  { id:'J004', name:'AI4IA-2022-MAIN-TZ-047.mp4', stage:'Language detection...', pct:15, status:'running' },
  { id:'J005', name:'AI4IA-2024-SAT-ET-048.mp4', stage:'Queued — audio extraction', pct:0, status:'queued' },
  { id:'J006', name:'AI4IA-2023-MAIN-UG-049.mp4', stage:'Queued — transcript', pct:0, status:'queued' },
  { id:'J007', name:'AI4IA-2021-SAT-MX-050.mp4', stage:'Complete', pct:100, status:'done' },
];

const FAILED_JOBS = [
  { name:'AI4IA-2021-MAIN-FR-018.mp4', reason:'Audio quality below threshold (SNR: 12dB)', actions:['Re-encode', 'Upload better audio'] },
  { name:'AI4IA-2022-SAT-NG-031.mp4', reason:'Unsupported codec — requires re-encoding', actions:['Re-encode', 'Skip'] },
  { name:'AI4IA-2020-MAIN-AR-007.mp4', reason:'Language detection failed — Arabic dialect unrecognised', actions:['Set language manually', 'Skip'] },
];

const CLIP_POOL = [
  { id:'C001', title:'AI Governance Frameworks in Practice', speaker:'Dr. Amira Hassan', theme:'T1', duration:'5:23', year:2023, consent:'Cleared' },
  { id:'C002', title:'African Perspectives on Regulation', speaker:'Mercy Kamau', theme:'T1', duration:'4:10', year:2019, consent:'Pending' },
  { id:'C003', title:'UNESCO AI Recommendation: Key Points', speaker:'Tawfik Jelassi', theme:'T1', duration:'6:15', year:2024, consent:'Cleared' },
  { id:'C004', title:'EU AI Act — Civil Society Impact', speaker:'Prof. Lena Muller', theme:'T1', duration:'7:02', year:2023, consent:'Cleared' },
  { id:'C005', title:'AI Accountability in Developing Nations', speaker:'Sipho Dlamini', theme:'T1', duration:'4:55', year:2022, consent:'Cleared' },
  { id:'C006', title:'Algorithmic Transparency Standards', speaker:'Dr. Wei Zhang', theme:'T1', duration:'5:40', year:2024, consent:'Denied' },
  { id:'C007', title:'Civil Society & AI Oversight', speaker:'Maria Santos', theme:'T1', duration:'3:50', year:2022, consent:'Pending' },
  { id:'C008', title:'Future of AI Governance: Roadmap', speaker:'Yuki Tanaka', theme:'T1', duration:'6:30', year:2023, consent:'Cleared' },
];

const RELAY_SEQUENCE = [
  { num:1, title:'Context: Why AI Governance Matters Now', speaker:'Dr. Indrajit Banerjee', type:'context', duration:'5:10', year:2019, consent:'Cleared', transcript:true, accessible:true },
  { num:2, title:'Historical Moment: First AI4IA Keynote', speaker:'UNESCO Director', type:'historical', duration:'6:22', year:2019, consent:'Cleared', transcript:true, accessible:true },
  { num:3, title:'African Satellite: Governance Gaps', speaker:'Mercy Kamau', type:'satellite', duration:'4:10', year:2022, consent:'Pending', transcript:true, accessible:false },
  { num:4, title:'Expert Insight: EU AI Act Framework', speaker:'Prof. Lena Muller', type:'expert', duration:'7:02', year:2023, consent:'Cleared', transcript:true, accessible:true },
  { num:5, title:'AI Synthesis: Governance Models Compared', speaker:'AI Generated', type:'synthesis', duration:'3:00', year:2026, consent:'N/A', transcript:true, accessible:true },
  { num:6, title:'Future-Facing: AI Governance by 2030', speaker:'Tawfik Jelassi', type:'forward', duration:'6:15', year:2024, consent:'Cleared', transcript:true, accessible:false },
  { num:7, title:'Closing: Regional Implications', speaker:'Dr. Amira Hassan', type:'expert', duration:'5:23', year:2023, consent:'Cleared', transcript:true, accessible:true },
];

const ACTIVITY = [
  { color:'green', text:'<strong>Amira Hassan</strong> approved clip "AI Governance in Africa"', time:'2 min ago — T1' },
  { color:'blue', text:'<strong>System</strong> completed transcription of AI4IA-2023-SAT-KE-042.mp4', time:'15 min ago — Technical' },
  { color:'yellow', text:'<strong>Priya Menon</strong> flagged consent issue on Deepfakes Panel', time:'1 hr ago — Rights' },
  { color:'green', text:'<strong>Jean-Pierre Dubois</strong> published Relay "Education Across Borders"', time:'3 hr ago — Relay' },
  { color:'red', text:'<strong>System</strong> failed to process AI4IA-2021-MAIN-FR-018.mp4 — audio quality too low', time:'5 hr ago — Processing' },
];

const MILESTONES = [
  { label:'Archive Ingestion Complete', detail:'420 videos imported · Mar 15, 2026', state:'done' },
  { label:'AI Transcription — Phase 1', detail:'300+ videos transcribed · Apr 30, 2026', state:'done' },
  { label:'Editorial Review & Clip Approval', detail:'196/280 clips approved · Due Jun 30, 2026', state:'inprog' },
  { label:'Relay Storylines — All 7 Themes', detail:'4/7 themes complete · Due Jul 31, 2026', state:'inprog' },
  { label:'WGIA Final Programme Approval', detail:'Planned · Sep 15, 2026', state:'pending' },
  { label:'AI4IA 2026 Conference', detail:'Oct 15, 2026', state:'pending' },
];

const REVIEW_CLIPS = [
  { id:'RC001', title:'AI Governance Frameworks in Practice', speaker:'Dr. Amira Hassan', theme:'T1', duration:'5:23', year:2023, consent:'Cleared' },
  { id:'RC002', title:'Press Freedom vs. Deepfake Threats', speaker:'Amara Nwosu', theme:'T5', duration:'4:10', year:2020, consent:'Pending' },
  { id:'RC003', title:'Equity in AI: The Global South Lens', speaker:'Dr. Priya Menon', theme:'T3', duration:'6:50', year:2021, consent:'Cleared' },
  { id:'RC004', title:'Open Data for African AI Development', speaker:'Sipho Dlamini', theme:'T2', duration:'3:55', year:2022, consent:'Cleared' },
  { id:'RC005', title:'AI Safety: Regulatory Models Compared', speaker:'Yuki Tanaka', theme:'T5', duration:'5:00', year:2023, consent:'Cleared' },
  { id:'RC006', title:'AI Literacy for Youth: Rwanda Story', speaker:'Marie Uwimana', theme:'T6', duration:'4:30', year:2024, consent:'Pending' },
];

const CONSENT_TABLE = [
  { speaker:'Dr. Amira Hassan', video:'AI Governance Frameworks', edition:'AI4IA 2023', status:'Cleared', type:'Full Archive' },
  { speaker:'Amara Nwosu', video:'Press Freedom & Deepfakes', edition:'AI4IA 2020', status:'Pending', type:'—' },
  { speaker:'Marie Uwimana', video:'AI Literacy Rwanda', edition:'AI4IA 2024', status:'Pending', type:'—' },
  { speaker:'Dr. Wei Zhang', video:'AI & Privacy Frameworks', edition:'AI4IA 2024', status:'Denied', type:'Denied' },
  { speaker:'Maria Santos', video:'Disinformation in SE Asia', edition:'AI4IA 2022', status:'Pending', type:'—' },
];

const SATELLITE_EVENTS = [
  { country:'Kenya', region:'East Africa', edition:'AI4IA 1&5', flag:'KE', videos:8, themes:['T1','T3','T4'], status:'Consent Cleared' },
  { country:'Nigeria', region:'West Africa', edition:'AI4IA 2&3', flag:'NG', videos:6, themes:['T2','T5'], status:'Consent Pending' },
  { country:'Rwanda', region:'East Africa', edition:'AI4IA 6', flag:'RW', videos:4, themes:['T6','T3'], status:'Consent Pending' },
  { country:'South Africa', region:'Southern Africa', edition:'AI4IA 4', flag:'ZA', videos:5, themes:['T1','T2'], status:'Consent Cleared' },
  { country:'Brazil', region:'Latin America', edition:'AI4IA 3', flag:'BR', videos:6, themes:['T4','T3'], status:'Consent Cleared' },
  { country:'Egypt', region:'MENA', edition:'AI4IA 4', flag:'EG', videos:7, themes:['T2','T1'], status:'Consent Cleared' },
  { country:'Japan', region:'East Asia', edition:'AI4IA 5', flag:'JP', videos:3, themes:['T5','T1'], status:'Consent Cleared' },
  { country:'Philippines', region:'SE Asia', edition:'AI4IA 4', flag:'PH', videos:4, themes:['T5','T2'], status:'Consent Pending' },
  { country:'India', region:'South Asia', edition:'AI4IA 3', flag:'IN', videos:9, themes:['T3','T6'], status:'Consent Cleared' },
  { country:'Jordan', region:'MENA', edition:'AI4IA 2', flag:'JO', videos:5, themes:['T7','T3'], status:'Consent Cleared' },
  { country:'Mexico', region:'Latin America', edition:'AI4IA 3', flag:'MX', videos:3, themes:['T5','T3'], status:'Transcribing' },
  { country:'Tanzania', region:'East Africa', edition:'AI4IA 4', flag:'TZ', videos:4, themes:['T2','T4'], status:'Processing' },
];

const PROGRAMME_SECTIONS = [
  { icon:'Op', label:'Opening Segment', detail:'IFAP 25 Years + AI4IA 7-Year Journey · 15 min', status:'approved', theme:null },
  { icon:'T1', label:'Relay 1 — AI Ethics, Governance & Policy', detail:'7 clips · 42 min · 14 speakers · 9 countries', status:'approved', theme:'T1' },
  { icon:'T2', label:'Relay 2 — AI & Information Access / Media / Journalism', detail:'6 clips · 38 min · 11 speakers', status:'review', theme:'T2' },
  { icon:'T3', label:'Relay 3 — AI Equity, Inclusion & Social Justice', detail:'8 clips · 45 min · 16 speakers', status:'approved', theme:'T3' },
  { icon:'T4', label:'Relay 4 — AI in Health, Science & Environment', detail:'5 clips · 32 min · 10 speakers', status:'draft', theme:'T4' },
  { icon:'T5', label:'Relay 5 — Disinformation, Deepfakes & AI Safety', detail:'5 clips · 30 min · 9 speakers', status:'approved', theme:'T5' },
  { icon:'T6', label:'Relay 6 — AI in Education & Creative Industries', detail:'6 clips · 36 min · 12 speakers', status:'review', theme:'T6' },
  { icon:'T7', label:'Relay 7 — AI, Law & Human Rights', detail:'4 clips · 28 min · 8 speakers', status:'draft', theme:'T7' },
  { icon:'Sy', label:'Cross-Cutting AI Synthesis', detail:'AI-generated + human-reviewed synthesis · 20 min', status:'review', theme:null },
  { icon:'Fw', label:'Forward-Looking Discussion', detail:'Future AI priorities & roadmap · 25 min', status:'draft', theme:null },
  { icon:'Cl', label:'Closing — Reflections & Roadmap Reveal', detail:'Final remarks, 2027 announcement · 15 min', status:'draft', theme:null },
];

const REVIEW_HISTORY = [
  { badge:'approved', title:'AI Governance Frameworks in Practice', reviewer:'Dr. Amira Hassan', date:'Jun 5, 2026', note:'Transcript verified, AI confidence 87%, consent cleared.' },
  { badge:'changes', title:'Press Freedom vs. Deepfake Threats', reviewer:'Sofia Kaur', date:'Jun 3, 2026', note:'Speaker attribution needs correction — verify Amara Nwosu affiliation.' },
  { badge:'approved', title:'EU AI Act — Civil Society Impact', reviewer:'Jean-Pierre Dubois', date:'Jun 2, 2026', note:'Strong clip for T1 relay opening. Captions added.' },
  { badge:'rejected', title:'AI Bias in Hiring — Technical Panel', reviewer:'Dr. Amira Hassan', date:'May 31, 2026', note:'Context distorted by edit — does not represent speaker intent.' },
  { badge:'approved', title:'Open Data for African AI Development', reviewer:'Sofia Kaur', date:'May 29, 2026', note:'Approved for T2 relay. Satellite voice, important perspective.' },
  { badge:'changes', title:'Disinformation in Southeast Asia', reviewer:'Jean-Pierre Dubois', date:'May 28, 2026', note:'Needs consent clearance from Maria Santos before approval.' },
];

// =================== NAV CONFIG ===================

const ICONS = {
  grid:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  film:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="2"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>`,
  upload:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>`,
  users:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  globe:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  shield:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  layers:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  cpu:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`,
  network:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="5" r="3"/><circle cx="19" cy="17" r="3"/><circle cx="5" cy="17" r="3"/><line x1="12" y1="8" x2="5" y2="14"/><line x1="12" y1="8" x2="19" y2="14"/><line x1="5" y1="17" x2="19" y2="17"/></svg>`,
  file:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
  check:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
  history:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.95"/></svg>`,
  play:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>`,
  calendar:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  barchart:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>`,
  home:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  search:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>`,
  alerttri:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  settings:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
};

const NAV = {
  admin:[
    { section:'Overview', items:[{id:'dashboard',label:'Dashboard',icon:'grid'},{id:'analytics',label:'Reports & Analytics',icon:'barchart'}] },
    { section:'Archive', items:[{id:'library',label:'Video Library',icon:'film'},{id:'import-wizard',label:'Import Wizard',icon:'upload'},{id:'speaker-directory',label:'Speaker Directory',icon:'users'},{id:'satellite-events',label:'Satellite Events',icon:'globe'}] },
    { section:'AI Processing', items:[{id:'processing',label:'Processing Pipeline',icon:'cpu'},{id:'ai-clustering',label:'AI Clustering',icon:'network'}] },
    { section:'Editorial', items:[{id:'transcript',label:'Transcript Viewer',icon:'file'},{id:'review-queue',label:'Review Queue',icon:'check',badge:'84'},{id:'review-history',label:'Review History',icon:'history'}] },
    { section:'Rights', items:[{id:'consent',label:'Consent Register',icon:'shield'},{id:'blocked-clips',label:'Blocked Clips',icon:'alerttri'}] },
    { section:'Curation', items:[{id:'themes',label:'Themes & Chapters',icon:'layers'},{id:'relay-builder',label:'Relay Builder',icon:'play'},{id:'programme',label:'Programme Builder',icon:'calendar'}] },
    { section:'Admin', items:[{id:'users',label:'Users & Permissions',icon:'settings'}] },
  ],
  curator:[
    { section:'Overview', items:[{id:'dashboard',label:'Dashboard',icon:'grid'}] },
    { section:'Archive', items:[{id:'library',label:'Content Library',icon:'film'},{id:'speaker-directory',label:'Speaker Directory',icon:'users'}] },
    { section:'Editorial', items:[{id:'transcript',label:'Transcript Viewer',icon:'file'},{id:'review-queue',label:'Review Queue',icon:'check',badge:'84'}] },
    { section:'Curation', items:[{id:'themes',label:'Theme Explorer',icon:'layers'},{id:'relay-builder',label:'Relay Builder',icon:'play'}] },
  ],
  reviewer:[
    { section:'Review', items:[{id:'review-queue',label:'Review Queue',icon:'check',badge:'84'},{id:'transcript',label:'Clip Review',icon:'file'},{id:'review-history',label:'Decision History',icon:'history'}] },
    { section:'Reports', items:[{id:'analytics',label:'Bi-weekly Reports',icon:'barchart'}] },
  ],
  technical:[
    { section:'Operations', items:[{id:'dashboard',label:'Pipeline Overview',icon:'grid'},{id:'processing',label:'Processing Pipeline',icon:'cpu'},{id:'ai-clustering',label:'AI Clustering',icon:'network'},{id:'import-wizard',label:'Import Wizard',icon:'upload'}] },
  ],
  rights:[
    { section:'Consent', items:[{id:'consent',label:'Consent Dashboard',icon:'shield'},{id:'blocked-clips',label:'Blocked Clips',icon:'alerttri'},{id:'speaker-directory',label:'Speaker Directory',icon:'users'}] },
  ],
  sponsor:[
    { section:'Overview', items:[{id:'dashboard',label:'Executive Dashboard',icon:'grid'},{id:'analytics',label:'Reports',icon:'barchart'}] },
    { section:'Programme', items:[{id:'programme',label:'Programme Preview',icon:'calendar'},{id:'themes',label:'Theme Progress',icon:'layers'}] },
  ],
  producer:[
    { section:'Production', items:[{id:'dashboard',label:'Dashboard',icon:'grid'},{id:'programme',label:'Programme Builder',icon:'calendar'},{id:'relay-builder',label:'Relay Builder',icon:'play'},{id:'review-queue',label:'Review Approval',icon:'check',badge:'6'}] },
  ],
  policy:[
    { section:'Research', items:[{id:'library',label:'Insight Repository',icon:'film'},{id:'analytics',label:'Export Center',icon:'barchart'},{id:'themes',label:'Browse by Theme',icon:'layers'}] },
  ],
  public:[
    { section:'Public Archive', items:[{id:'public',label:'AI4IA 2026 Home',icon:'home'},{id:'public-theme',label:'Explore Themes',icon:'layers'},{id:'public-video',label:'Watch a Clip',icon:'play'}] },
  ],
};

const ROLE_META = {
  admin:    { label:'Super Admin',        name:'Raj Kumar',          avatar:'RK', landing:'dashboard' },
  sponsor:  { label:'UNESCO Sponsor',     name:'Tawfik Jelassi',     avatar:'TJ', landing:'dashboard' },
  reviewer: { label:'WGIA Reviewer',      name:'Dr. Amira Hassan',   avatar:'AH', landing:'review-queue' },
  technical:{ label:'Technical Volunteer',name:'Emma Wilson',        avatar:'EW', landing:'processing' },
  curator:  { label:'Content Curator',    name:'Sofia Kaur',         avatar:'SK', landing:'library' },
  rights:   { label:'Rights Manager',     name:'Priya Menon',        avatar:'PM', landing:'consent' },
  producer: { label:'Conference Producer',name:'Jean-Pierre Dubois', avatar:'JD', landing:'programme' },
  policy:   { label:'Policy Team',        name:'Chidi Okafor',       avatar:'CO', landing:'library' },
  public:   { label:'Public Audience',    name:'Guest',              avatar:'GU', landing:'public' },
};

const PAGE_TITLES = {
  dashboard:'Dashboard','library':'Video Library','import-wizard':'Import Wizard',
  'speaker-directory':'Speaker Directory','satellite-events':'Satellite Events',
  processing:'Processing Pipeline','ai-clustering':'AI Clustering',
  transcript:'Transcript Viewer','review-queue':'Review Queue','review-history':'Review History',
  consent:'Consent Register','blocked-clips':'Blocked Clips',
  themes:'Themes & Chapters','chapter-detail':'Chapter Detail',
  'relay-builder':'Relay Builder',programme:'Programme Builder',
  public:'Public Archive','public-theme':'Public Theme','public-video':'Public Video',
  analytics:'Reports & Analytics',users:'Users & Permissions',
};

// =================== STATE ===================
let currentRole = 'curator';
let currentPanel = 'library';
let libPage = 1;
const LIB_PAGE_SIZE = 12;
let libData = [];
let isPlaying = false;
let vidProgressPct = 32;
let vidInterval = null;
let wizardStep = 1;
let tsSelectState = 0; // 0=none, 1=start set, 2=both set
let currentConsentForModal = 'Cleared';
let currentThemeForDetail = null;
let currentChapterForDetail = null;

// =================== PERSONA SWITCHER ===================
function switchPersona(role) {
  currentRole = role;
  const meta = ROLE_META[role];
  document.getElementById('user-name').textContent = meta.name;
  document.getElementById('user-role-label').textContent = meta.label;
  document.getElementById('user-avatar').textContent = meta.avatar;
  buildSidebar(role);
  navigateTo(meta.landing);
  showToast('info', `Switched to: ${meta.label}`);
}

// =================== SIDEBAR ===================
function buildSidebar(role) {
  const nav = document.getElementById('sidebar-nav');
  const config = NAV[role] || NAV.curator;
  nav.innerHTML = '';
  config.forEach(section => {
    const lbl = document.createElement('div');
    lbl.className = 'nav-section-label';
    lbl.textContent = section.section;
    nav.appendChild(lbl);
    section.items.forEach(item => {
      const el = document.createElement('div');
      el.className = 'nav-item';
      el.setAttribute('data-panel', item.id);
      el.onclick = () => navigateTo(item.id);
      el.innerHTML = `${ICONS[item.icon]||''}<span class="nav-label">${item.label}</span>${item.badge?`<span class="nav-badge">${item.badge}</span>`:''}`;
      nav.appendChild(el);
    });
  });
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('collapsed');
}

// =================== NAVIGATION ===================
function navigateTo(panelId) {
  currentPanel = panelId;
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  const t = document.getElementById(`panel-${panelId}`);
  if (t) t.classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.getAttribute('data-panel') === panelId));
  const title = PAGE_TITLES[panelId] || panelId;
  document.getElementById('page-title').textContent = title;
  document.getElementById('breadcrumb').innerHTML = `<span>AI4IA 2026</span><span class="bc-sep">/</span><span class="bc-active">${title}</span>`;
}

// =================== POPULATE ALL ===================
function populateAll() {
  populateThemeProgress();
  populateActivity();
  populateMilestones();
  populateLibrary();
  populatePipeline();
  populateJobs();
  populateFailedJobs();
  populateReviewClips();
  populateConsentData();
  populateApprovedGrid();
  populateThemesPanel();
  populateClipPool();
  populateRelaySequence();
  updateRelayHealth();
  populateProgramme();
  populateUsersTable();
  populatePermissionMatrix();
  populateAnalytics();
  populatePublicThemes();
  populateSatelliteGrid();
  populateSpeakersTable();
  populateReviewHistory();
  populateAIClustering();
  populateBlockedClips();
  populateConsentRequests();
  populatePublishChecklist();
  populateRegionGrid();
}

// -- THEME PROGRESS --
function populateThemeProgress() {
  const pcts = {T1:82,T2:67,T3:74,T4:58,T5:91,T6:63,T7:45};
  document.getElementById('theme-progress-list').innerHTML = THEMES.map(t => `
    <div class="theme-prog-item">
      <div class="theme-pill ${t.id.toLowerCase()}">${t.id}</div>
      <div class="theme-info">
        <span>${t.name}</span>
        <div class="prog-bar"><div class="prog-fill" style="width:${pcts[t.id]}%"></div></div>
      </div>
      <span class="theme-pct">${pcts[t.id]}%</span>
    </div>`).join('');
}

// -- ACTIVITY --
function populateActivity() {
  document.getElementById('activity-feed').innerHTML = ACTIVITY.map(a => `
    <div class="activity-item"><div class="act-dot ${a.color}"></div><div class="act-body"><p>${a.text}</p><span>${a.time}</span></div></div>`).join('');
}
function refreshActivity() { showToast('info','Activity feed refreshed.'); }

// -- MILESTONES --
function populateMilestones() {
  document.getElementById('milestone-track').innerHTML = MILESTONES.map(m => `
    <div class="milestone">
      <div class="ms-dot ${m.state}"></div>
      <div class="ms-body"><strong>${m.label}</strong><span>${m.detail}</span></div>
      <span class="ms-badge ${m.state}">${m.state==='done'?'Done':m.state==='inprog'?'In Progress':'Pending'}</span>
    </div>`).join('');
}

// =================== LIBRARY ===================
function populateLibrary() {
  libData = applyFilters([...VIDEOS]);
  renderLibPage(1);
}

function applyFilters(data) {
  const theme    = document.getElementById('flt-theme')?.value||'';
  const year     = document.getElementById('flt-year')?.value||'';
  const status   = document.getElementById('flt-status')?.value||'';
  const type     = document.getElementById('flt-type')?.value||'';
  const chapter  = document.getElementById('flt-chapter')?.value||'';
  const region   = document.getElementById('flt-region')?.value||'';
  const consent  = document.getElementById('flt-consent')?.value||'';
  const transcript=document.getElementById('flt-transcript')?.value||'';
  const speaker  = document.getElementById('flt-speaker')?.value||'';
  const durMin   = parseInt(document.getElementById('flt-dur-min')?.value)||0;
  const durMax   = parseInt(document.getElementById('flt-dur-max')?.value)||9999;
  const multi    = document.getElementById('flt-multitheme')?.value||'';
  return data.filter(v => {
    if (theme && v.theme !== theme) return false;
    if (year && String(v.year) !== year) return false;
    if (status && v.status !== status) return false;
    if (type && v.type !== type) return false;
    if (chapter && !v.chapter.includes(chapter)) return false;
    if (region && v.region !== region) return false;
    if (consent && v.consent !== consent) return false;
    if (transcript && v.transcript !== transcript) return false;
    if (speaker && !v.speaker.toLowerCase().includes(speaker.toLowerCase())) return false;
    if (v.durationMin < durMin || v.durationMin > durMax) return false;
    if (multi === 'yes' && !v.multiTheme) return false;
    if (multi === 'no' && v.multiTheme) return false;
    return true;
  });
}

function renderLibPage(page) {
  libPage = page;
  const start = (page-1)*LIB_PAGE_SIZE;
  const slice = libData.slice(start, start+LIB_PAGE_SIZE);
  document.getElementById('library-tbody').innerHTML = slice.map(v => {
    const isBlocked = v.consent === 'Pending' || v.consent === 'Denied';
    return `<tr class="${isBlocked?'blocked-row':''}">
      <td><input type="checkbox"/></td>
      <td><span style="font-weight:600;font-size:12px">${v.title}</span><br><span style="font-size:9.5px;color:var(--text-muted)">${v.file}</span></td>
      <td>${v.year}</td>
      <td style="font-size:11px">${v.edition}</td>
      <td style="font-size:11.5px">${v.speaker}</td>
      <td><span class="status-badge ${v.type==='Main'?'processing':'approved'}">${v.type}</span></td>
      <td style="font-size:11px">${v.country}</td>
      <td><span class="badge neutral">${v.language}</span></td>
      <td><span class="badge ${v.theme.toLowerCase()}">${v.theme}</span></td>
      <td style="font-size:10.5px;max-width:120px;white-space:normal;line-height:1.3">${v.chapter}</td>
      <td><span class="status-badge ${v.multiTheme?'processing':'draft'}">${v.multiTheme?'Yes':'No'}</span></td>
      <td style="font-family:monospace;font-size:11px">${v.duration}</td>
      <td><span class="status-badge ${v.audioQuality==='High'?'approved':v.audioQuality==='Medium'?'review':'failed'}">${v.audioQuality}</span></td>
      <td><span class="status-badge ${statusCls(v.transcript)}">${v.transcript}</span></td>
      <td style="font-size:11px;font-weight:600;color:var(--primary)">${v.aiConfidence}</td>
      <td><span class="status-badge ${v.consent==='Cleared'?'approved':v.consent==='Denied'?'failed':'review'}">${v.consent}${isBlocked?' (blocked)':''}</span></td>
      <td><span class="status-badge ${statusCls(v.status)}">${v.status}</span></td>
      <td><div style="display:flex;gap:3px">
        <button class="btn btn-xs btn-outline" onclick="openTranscript('${v.id}','${v.title}')">View</button>
        <button class="btn btn-xs btn-primary" onclick="openReviewModal('${v.id}','${v.title}','${v.speaker}','${v.duration}','${v.theme}','${v.year}','${v.consent}')">Review</button>
      </div></td>
    </tr>`;
  }).join('');
  document.getElementById('lib-count').textContent = `Showing ${start+1}–${Math.min(start+LIB_PAGE_SIZE,libData.length)} of ${libData.length} videos`;
  buildPagination();
}

function buildPagination() {
  const pages = Math.ceil(libData.length/LIB_PAGE_SIZE);
  document.getElementById('lib-pagination').innerHTML = Array.from({length:pages},(_,i) =>
    `<button class="${i+1===libPage?'active':''}" onclick="renderLibPage(${i+1})">${i+1}</button>`).join('');
}

function statusCls(s) {
  return {'Approved':'approved','Completed':'approved','Pending Review':'review','Transcribing':'processing','Failed':'failed','Consent Pending':'consent','Pending':'review'}[s]||'draft';
}

function filterLibrary() { populateLibrary(); }
function clearFilters() {
  ['flt-theme','flt-year','flt-status','flt-type','flt-chapter','flt-region','flt-consent','flt-transcript','flt-multitheme'].forEach(id => { const el = document.getElementById(id); if(el) el.value=''; });
  ['flt-speaker','flt-dur-min','flt-dur-max'].forEach(id => { const el = document.getElementById(id); if(el) el.value=''; });
  populateLibrary();
  showToast('info','All filters cleared.');
}
function sortTable(key) { libData = [...libData].sort((a,b) => String(a[key]).localeCompare(String(b[key]))); renderLibPage(1); showToast('info',`Sorted by ${key}`); }
function selectAll(cb) { document.querySelectorAll('#library-tbody input[type=checkbox]').forEach(c => c.checked=cb.checked); }
function exportLibrary() { showToast('info','CSV export started...'); setTimeout(()=>showToast('success','library_export_2026.csv downloaded'),1800); }
function toggleAdvancedFilters() { document.getElementById('adv-filter-drawer').classList.toggle('open'); }

// =================== PIPELINE ===================
function populatePipeline() {
  const stages = [
    {count:420,label:'Uploaded'},{count:415,label:'Audio Extracted'},
    {count:400,label:'Language Detected'},{count:390,label:'Speaker Diarized'},
    {count:380,label:'Transcript Generated'},{count:340,label:'Silence Trimmed'},
    {count:317,label:'Transcript QC'},{count:290,label:'Segments Detected'},
    {count:260,label:'Theme Clustered'},{count:240,label:'Chapter Suggested'},
    {count:220,label:'Review Ready'},{count:196,label:'Approved'},
  ];
  document.getElementById('pipeline-stages').innerHTML = stages.map((s,i) =>
    `${i>0?'<span class="pipe-arrow">&rsaquo;</span>':''}
     <div class="pipe-stage ${i>=1&&i<=4?'active':''}" onclick="showToast('info','${s.count} videos at: ${s.label}')">
       <div class="pipe-count">${s.count}</div>
       <div class="pipe-label">${s.label}</div>
     </div>`).join('');
}

function populateJobs() {
  document.getElementById('job-list').innerHTML = JOBS.map(j => `
    <div class="job-item">
      <div class="job-status ${j.status}"></div>
      <div class="job-info"><div class="job-name">${j.name}</div><div class="job-stage">${j.stage}</div></div>
      <div class="job-progress"><div class="job-progress-bar"><div class="job-progress-fill" style="width:${j.pct}%"></div></div><div class="job-pct">${j.pct}%</div></div>
      ${j.status!=='done'?`<button class="btn btn-xs btn-outline" onclick="cancelJob('${j.id}')">Cancel</button>`:`<span class="status-badge approved">Done</span>`}
    </div>`).join('');
}

function populateFailedJobs() {
  document.getElementById('failed-jobs').innerHTML = FAILED_JOBS.map(f => `
    <div class="failed-job-item">
      <div class="fj-info"><div class="fj-name">${f.name}</div><span class="fj-reason">${f.reason}</span></div>
      <div class="fj-actions">${f.actions.map(a=>`<button class="btn btn-xs btn-outline" onclick="showToast('info','${a}: ${f.name}')">${a}</button>`).join('')}
        <button class="btn btn-xs btn-danger" onclick="skipJob('${f.name}')">Skip</button></div>
    </div>`).join('');
}

function refreshJobs() { showToast('info','Refreshing...'); setTimeout(()=>{populateJobs();showToast('success','Queue updated.');},900); }
function triggerBatchProcess() { showToast('info','Batch processing dispatched for 6 queued files.'); }
function cancelJob(id) { showToast('warning',`Job ${id} cancelled.`); }
function retryJob(name) { showToast('info',`Retrying: ${name}`); setTimeout(()=>showToast('success','Job requeued.'),1100); }
function skipJob(name) { showToast('warning',`${name} skipped.`); }
function retryAll() { showToast('info','Retrying all failed jobs...'); setTimeout(()=>showToast('success','3 jobs requeued.'),1400); }
function rerunClustering() { showToast('info','Re-running theme clustering...'); setTimeout(()=>showToast('success','Clustering complete. 7 clusters identified.'),2000); }

// =================== AI CLUSTERING ===================
function populateAIClustering() {
  const clusters = [
    {label:'T1 — Ethics & Governance',cls:'t1-bar',pct:85,count:72},
    {label:'T5 — Disinformation',cls:'t5-bar',pct:72,count:55},
    {label:'T2 — Media & Journalism',cls:'t2-bar',pct:61,count:58},
    {label:'T3 — Equity & Inclusion',cls:'t3-bar',pct:54,count:64},
    {label:'T6 — Education',cls:'t6-bar',pct:41,count:52},
    {label:'T4 — Health & Science',cls:'t4-bar',pct:35,count:48},
    {label:'T7 — Law & Rights',cls:'t7-bar',pct:24,count:44},
  ];
  const cc = document.getElementById('cluster-chart');
  if(cc) cc.innerHTML = clusters.map(c=>`
    <div class="cluster-row">
      <span class="cluster-label">${c.label}</span>
      <div class="cluster-bar-wrap"><div class="cluster-bar ${c.cls}" style="width:${c.pct}%">${c.pct}%</div></div>
      <span class="cluster-count">${c.count}</span>
    </div>`).join('');

  const kw = document.getElementById('keyword-cooccurrence');
  if(kw) kw.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;gap:6px;padding:10px 0">
      ${['AI Governance','Regulation','Transparency','Civil Society','UNESCO','Human Rights','Deepfakes','Disinformation','Digital Inclusion','Media Freedom','Education','Privacy','Accountability','Equity','Data Protection'].map((k,i)=>`<span class="kw" style="font-size:${11+Math.random()*4}px;opacity:${0.6+Math.random()*0.4}">${k}</span>`).join('')}
    </div>`;

  const pm = document.getElementById('prompt-manager');
  if(pm) pm.innerHTML = [
    {label:'Theme Tagging Prompt',val:'Identify the primary theme (T1–T7) for this video segment based on the transcript. Return confidence score 0–100. Themes: T1=AI Governance, T2=Media/Journalism, T3=Equity, T4=Health/Science, T5=Disinformation, T6=Education, T7=Law/Rights.'},
    {label:'Chapter Assignment Prompt',val:'Based on the transcript, identify the most relevant chapter from the 25-chapter AI4IA knowledge structure. Return chapter name and confidence score. Consider both primary theme and any cross-theme connections.'},
    {label:'Summary Generation Prompt',val:'Generate a 100–150 word summary of this clip suitable for public display. Tone: neutral, academic. Do not introduce information not in the transcript. Include speaker name, key argument, and relevance to AI governance.'},
  ].map(p=>`<div class="prompt-item"><label>${p.label}</label><textarea>${p.val}</textarea></div>`).join('');
}

// =================== TRANSCRIPT VIEWER ===================
let tsState = { start: null, end: null };
function selectTs(el, time) {
  const mins = timeToMin(time);
  if (!tsState.start || (tsState.start && tsState.end)) {
    document.querySelectorAll('.ts-block').forEach(b=>b.classList.remove('ts-selected-start','ts-selected-end','ts-in-range'));
    tsState = { start: {el,time,mins}, end: null };
    el.classList.add('ts-selected-start');
    document.getElementById('clip-start').value = time;
    document.getElementById('clip-end').value = '';
    document.getElementById('clip-duration').value = '';
    showToast('info',`Start set to ${time}. Click another block to set end.`);
  } else if (tsState.start && !tsState.end) {
    if (mins <= tsState.start.mins) {
      tsState.start.el.classList.remove('ts-selected-start');
      tsState.start = { el, time, mins };
      el.classList.add('ts-selected-start');
      document.getElementById('clip-start').value = time;
      return;
    }
    tsState.end = { el, time, mins };
    el.classList.add('ts-selected-end');
    document.getElementById('clip-end').value = time;
    const dur = tsState.end.mins - tsState.start.mins;
    document.getElementById('clip-duration').value = `${Math.floor(dur)}:${String(Math.round((dur%1)*60)).padStart(2,'0')}`;
    highlightRange();
    showToast('success',`Clip set: ${tsState.start.time} → ${time}`);
  }
}
function timeToMin(t) { const p=t.split(':'); return parseInt(p[0])+(parseInt(p[1])||0)/60; }
function highlightRange() {
  let inRange = false;
  document.querySelectorAll('.ts-block').forEach(b => {
    if (b===tsState.start.el) { inRange=true; return; }
    if (b===tsState.end.el) { inRange=false; return; }
    if (inRange) b.classList.add('ts-in-range');
  });
}
function clearSelection() {
  document.querySelectorAll('.ts-block').forEach(b=>b.classList.remove('ts-selected-start','ts-selected-end','ts-in-range'));
  tsState = { start:null, end:null };
  ['clip-start','clip-end','clip-duration'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
}

function togglePlay() {
  isPlaying = !isPlaying;
  document.getElementById('play-pause-btn').textContent = isPlaying?'Pause':'Play';
  const icon = document.getElementById('play-icon');
  if(isPlaying) { icon.innerHTML='<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>'; startVidProgress(); }
  else { stopVidProgress(); icon.innerHTML='<polygon points="5 3 19 12 5 21 5 3"/>'; }
}
function startVidProgress() {
  if(vidInterval) clearInterval(vidInterval);
  vidInterval = setInterval(()=>{
    vidProgressPct = Math.min(100, vidProgressPct+0.15);
    const el = document.getElementById('vid-progress');
    if(el) el.style.width = vidProgressPct+'%';
    const total=47*60+32; const cur=Math.floor(total*vidProgressPct/100);
    const vt = document.getElementById('vid-time');
    if(vt) vt.textContent = `${pad(Math.floor(cur/60))}:${pad(cur%60)} / 47:32`;
    if(vidProgressPct>=100){clearInterval(vidInterval);isPlaying=false;const pb=document.getElementById('play-pause-btn');if(pb)pb.textContent='Play';}
  },100);
}
function stopVidProgress() { if(vidInterval) clearInterval(vidInterval); }
function pad(n) { return String(n).padStart(2,'0'); }
function skipBack() { vidProgressPct=Math.max(0,vidProgressPct-5); const el=document.getElementById('vid-progress');if(el)el.style.width=vidProgressPct+'%'; showToast('info','Skipped back 15s'); }
function skipForward() { vidProgressPct=Math.min(100,vidProgressPct+5); const el=document.getElementById('vid-progress');if(el)el.style.width=vidProgressPct+'%'; showToast('info','Skipped forward 15s'); }
function seekVideo(e) { const track=e.currentTarget.querySelector('.progress-bar-track'); const rect=track.getBoundingClientRect(); vidProgressPct=Math.max(0,Math.min(100,(e.clientX-rect.left)/rect.width*100)); const el=document.getElementById('vid-progress');if(el)el.style.width=vidProgressPct+'%'; }
function changeSpeed(v) { showToast('info',`Playback speed: ${v}`); }
function toggleCaptions() { showToast('info','Captions toggled.'); }
function toggleTranscript() { showToast('info','Transcript visibility toggled.'); }
function downloadSRT() { showToast('success','SRT file downloaded.'); }
function editTranscript() { showToast('info','Transcript editor opened.'); }
function downloadTranscript() { showToast('success','Transcript downloaded (SRT + PDF).'); }
function createClip() {
  const title = document.getElementById('clip-title')?.value;
  if(!title?.trim()){showToast('error','Please add a clip title.');return;}
  if(!tsState.start){showToast('error','Please select start time from transcript.');return;}
  showToast('success',`Clip "${title}" saved and sent for review.`);
}
function approveVideo() { showToast('success','Clip approved — ready for relay.'); }
function requestChanges() { showToast('warning','Change request sent to curator.'); }
function rejectVideo() { showToast('error','Clip rejected and archived.'); }
function jumpToTime(ts) { showToast('info',`Jumped to ${ts}`); }
function increaseFontSize() { showToast('info','Font size increased.'); }
function shareVideo() { showToast('info','Share link copied to clipboard.'); }

// =================== REVIEW QUEUE ===================
function populateReviewClips() {
  const grid = document.getElementById('review-clips-grid');
  if(!grid) return;
  grid.innerHTML = REVIEW_CLIPS.map(c => {
    const isBlocked = c.consent === 'Pending' || c.consent === 'Denied';
    return `<div class="review-card ${isBlocked?'blocked':''}" onclick="openReviewModal('${c.id}','${c.title}','${c.speaker}','${c.duration}','${c.theme}','${c.year}','${c.consent}')">
      <div class="rc-thumb">
        <svg class="rc-play-icon" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        <span class="rc-theme-tag"><span class="badge ${c.theme.toLowerCase()}">${c.theme}</span></span>
        <span class="rc-duration">${c.duration}</span>
      </div>
      <div class="rc-body">
        <div class="rc-title">${c.title}</div>
        <div class="rc-speaker">${c.speaker} · ${c.year}</div>
        <div class="rc-meta"><span class="status-badge ${c.consent==='Cleared'?'approved':'consent'}">${c.consent}</span>${isBlocked?'<span class="status-badge blocked">Blocked</span>':''}</div>
        <div class="rc-actions">
          <button class="btn btn-xs btn-success" onclick="event.stopPropagation();quickApprove('${c.id}','${c.consent}')" ${isBlocked?'disabled':''}>Approve</button>
          <button class="btn btn-xs btn-outline" onclick="event.stopPropagation();openReviewModal('${c.id}','${c.title}','${c.speaker}','${c.duration}','${c.theme}','${c.year}','${c.consent}')">Review</button>
          <button class="btn btn-xs btn-danger" onclick="event.stopPropagation();quickReject('${c.id}')">Reject</button>
        </div>
      </div>
    </div>`;
  }).join('');

  const sg = document.getElementById('review-storylines-grid');
  if(sg) sg.innerHTML = [
    {title:'Ethics & Governance: A Global Journey',clips:7,dur:'42 min',theme:'T1',status:'Pending WGIA'},
    {title:'Education Across Borders',clips:6,dur:'38 min',theme:'T6',status:'Submitted'},
    {title:'Disinformation in the Age of AI',clips:5,dur:'30 min',theme:'T5',status:'Approved'},
    {title:'Equity & Inclusion: Voices from the South',clips:8,dur:'45 min',theme:'T3',status:'Pending WGIA'},
    {title:'AI Safety: From Lab to Law',clips:4,dur:'26 min',theme:'T5',status:'Draft'},
    {title:'Health & AI: Regional Contrasts',clips:5,dur:'32 min',theme:'T4',status:'Submitted'},
  ].map(s=>`<div class="review-card"><div class="rc-thumb">
    <svg class="rc-play-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="20" height="20" rx="2"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/></svg>
    <span class="rc-theme-tag"><span class="badge ${s.theme.toLowerCase()}">${s.theme}</span></span>
    <span class="rc-duration">${s.clips} clips · ${s.dur}</span></div>
    <div class="rc-body"><div class="rc-title">${s.title}</div>
    <div class="rc-meta"><span class="status-badge ${s.status==='Approved'?'approved':s.status==='Draft'?'draft':'review'}">${s.status}</span></div>
    <div class="rc-actions">
      <button class="btn btn-xs btn-success" onclick="showToast('success','Storyline approved')">Approve</button>
      <button class="btn btn-xs btn-outline" onclick="navigateTo('relay-builder')">Open Builder</button>
    </div></div></div>`).join('');

  const cb = document.getElementById('consent-table-body');
  if(cb) cb.innerHTML = CONSENT_TABLE.map(c=>`<tr>
    <td>${c.speaker}</td><td>${c.video}</td><td>${c.edition}</td>
    <td><span class="status-badge ${c.status==='Cleared'?'approved':c.status==='Denied'?'failed':'review'}">${c.status}</span></td>
    <td>${c.type}</td>
    <td>${c.status==='Pending'?`<button class="btn btn-xs btn-primary" onclick="sendConsentRequest('${c.speaker}')">Send Request</button>`:''}
    ${c.status==='Denied'?`<button class="btn btn-xs btn-outline" onclick="anonymizeClip('${c.speaker}')">Anonymise</button>`:''}
    ${c.status==='Cleared'?`<button class="btn btn-xs btn-outline">View Doc</button>`:''}</td>
  </tr>`).join('');
}

function switchReviewTab(tab, btn) {
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  document.querySelectorAll('.review-tab-content').forEach(c=>c.classList.remove('active'));
  btn.classList.add('active');
  const el = document.getElementById(`review-tab-${tab}`);
  if(el) el.classList.add('active');
}

// =================== REVIEW MODAL ===================
let currentModalConsent = 'Cleared';
function openTranscript(id, title) { navigateTo('transcript'); showToast('info',`Opened: ${title}`); }

function openReviewModal(id, title, speaker, duration, theme, year, consent) {
  currentModalConsent = consent;
  document.getElementById('modal-clip-title').textContent = title;
  document.getElementById('cr-speaker').textContent = speaker;
  document.getElementById('cr-duration').textContent = duration;
  document.getElementById('cr-theme').textContent = theme;
  document.getElementById('cr-year').textContent = year;
  const ce = document.getElementById('cr-consent');
  ce.textContent = consent;
  ce.style.color = consent==='Cleared'?'var(--success)':consent==='Denied'?'var(--danger)':'var(--warning)';

  const warn = document.getElementById('consent-block-warning');
  const consentCheck = document.getElementById('rcl-consent-check');
  const consentItem = document.getElementById('rcl-consent-item');
  if(consent !== 'Cleared') {
    warn.classList.remove('hidden');
    if(consentCheck) { consentCheck.checked = false; consentCheck.disabled = true; }
    if(consentItem) { consentItem.style.opacity = '0.5'; consentItem.title = 'Cannot be checked until consent is cleared'; }
  } else {
    warn.classList.add('hidden');
    if(consentCheck) { consentCheck.disabled = false; }
    if(consentItem) { consentItem.style.opacity = '1'; consentItem.title = ''; }
  }
  // Reset checklist
  document.querySelectorAll('.review-checklist input[type="checkbox"]').forEach(cb => cb.checked = false);
  updateChecklistState();
  showModal('modal-clip-review');
}

function updateChecklistState() {
  const all = document.querySelectorAll('.review-checklist input[type="checkbox"]');
  const checked = [...all].filter(c => c.checked).length;
  const prog = document.getElementById('checklist-progress');
  if(prog) prog.textContent = `${checked} / ${all.length} items confirmed`;
  const approveBtn = document.getElementById('approve-btn-modal');
  if(approveBtn) {
    const allChecked = checked === all.length;
    const consentOk = currentModalConsent === 'Cleared';
    approveBtn.disabled = !allChecked || !consentOk;
    approveBtn.textContent = allChecked && consentOk ? 'Approve' : `Approve (${checked}/${all.length} items, consent: ${currentModalConsent})`;
  }
}

function quickApprove(id, consent) {
  if(consent !== 'Cleared') { showToast('error','Cannot approve: consent not cleared.'); return; }
  showToast('success',`Clip ${id} approved.`);
}
function quickReject(id) { showToast('error',`Clip ${id} rejected.`); }
function approveClip() { closeModal('modal-clip-review'); showToast('success','Clip approved and queued for relay.'); }
function rejectClip() { closeModal('modal-clip-review'); showToast('error','Clip rejected.'); }
function requestClipChanges() { closeModal('modal-clip-review'); showToast('warning','Change request sent.'); }

// =================== REVIEW HISTORY ===================
function populateReviewHistory() {
  const el = document.getElementById('review-history-timeline');
  if(!el) return;
  el.innerHTML = REVIEW_HISTORY.map(r=>`
    <div class="rht-item">
      <span class="rht-badge ${r.badge}">${r.badge==='approved'?'Approved':r.badge==='rejected'?'Rejected':'Changes'}</span>
      <div class="rht-info">
        <div class="rht-title">${r.title}</div>
        <div class="rht-meta">Reviewed by <strong>${r.reviewer}</strong></div>
        <div class="rht-note">${r.note}</div>
      </div>
      <span class="rht-time">${r.date}</span>
    </div>`).join('');
}
function exportHistory() { showToast('success','Audit log exported as PDF.'); }

// =================== APPROVED GRID ===================
function populateApprovedGrid() {
  const grid = document.getElementById('approved-grid');
  if(!grid) return;
  const approved = VIDEOS.filter(v=>v.status==='Approved').slice(0,12);
  grid.innerHTML = approved.map(v=>`
    <div class="approved-item" onclick="openTranscript('${v.id}','${v.title}')">
      <div class="ai-thumb"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="1.5"><polygon points="5 3 19 12 5 21 5 3"/></svg></div>
      <div class="ai-title">${v.title}</div>
      <div class="ai-meta">${v.speaker} · ${v.year} · ${v.duration}</div>
      <div style="margin-top:5px"><span class="badge ${v.theme.toLowerCase()}">${v.theme}</span></div>
    </div>`).join('');
}

// =================== CONSENT ===================
function populateConsentData() {
  const tb = document.getElementById('consent-tbody');
  if(!tb) return;
  tb.innerHTML = SPEAKERS.map(s => {
    const expiryAlert = s.expiry !== '—' && s.consent==='Cleared' ? '<span style="color:var(--warning);font-size:10px">Expiring</span>' : '';
    return `<tr>
      <td><strong>${s.name}</strong></td>
      <td style="font-size:11px">${s.org}</td>
      <td>${s.region}</td>
      <td>${s.videos}</td>
      <td style="font-size:11px">${s.type}</td>
      <td style="font-size:11px">${s.type}</td>
      <td><span class="status-badge ${s.consent==='Cleared'?'approved':s.consent==='Denied'?'failed':'review'}">${s.consent}</span></td>
      <td style="font-size:10.5px">${s.reqSent}</td>
      <td style="font-size:10.5px">${s.lastReminder}</td>
      <td style="font-size:10.5px">${s.expiry} ${expiryAlert}</td>
      <td style="font-size:10.5px">${expiryAlert||'—'}</td>
      <td><span class="status-badge ${s.blockedClips>0?'blocked':'approved'}">${s.blockedClips}</span></td>
      <td><div style="display:flex;gap:4px">
        ${s.consent==='Pending'?`<button class="btn btn-xs btn-primary" onclick="sendConsentRequest('${s.name}')">Send Reminder</button>`:''}
        ${s.consent==='Cleared'?`<button class="btn btn-xs btn-outline">View Doc</button>`:''}
        ${s.consent==='Denied'?`<button class="btn btn-xs btn-danger" onclick="anonymizeClip('${s.name}')">Anonymise All</button>`:''}
      </div></td>
    </tr>`;
  }).join('');
}

function populateConsentRequests() {
  const el = document.getElementById('consent-requests-list');
  if(!el) return;
  const pending = SPEAKERS.filter(s=>s.consent==='Pending');
  el.innerHTML = pending.map(s=>`
    <div class="consent-req-item">
      <div class="cri-avatar">${s.name.split(' ').map(w=>w[0]).slice(0,2).join('')}</div>
      <div class="cri-info"><div class="cri-name">${s.name}</div><div class="cri-meta">${s.org} · ${s.region} · ${s.videos} videos</div></div>
      <div class="cri-reminders">Sent: ${s.reqSent}<br>Last: ${s.lastReminder}</div>
      <button class="btn btn-xs btn-primary" onclick="sendConsentRequest('${s.name}')">Send Reminder</button>
    </div>`).join('');

  const bl = document.getElementById('blocked-list');
  if(!bl) return;
  const blocked = SPEAKERS.filter(s=>s.blockedClips>0);
  bl.innerHTML = blocked.map(s=>`
    <div class="consent-req-item">
      <div class="cri-avatar" style="background:var(--danger)">${s.name.split(' ').map(w=>w[0]).slice(0,2).join('')}</div>
      <div class="cri-info"><div class="cri-name">${s.name}</div><div class="cri-meta">${s.blockedClips} clips blocked · Consent: ${s.consent}</div></div>
      <div style="display:flex;gap:5px">
        ${s.consent==='Pending'?`<button class="btn btn-xs btn-primary" onclick="sendConsentRequest('${s.name}')">Follow Up</button>`:''}
        ${s.consent==='Denied'?`<button class="btn btn-xs btn-danger" onclick="anonymizeClip('${s.name}')">Anonymise</button>`:''}
      </div>
    </div>`).join('');
}

function switchConsentTab(tab, btn) {
  document.querySelectorAll('#panel-consent .tab-btn').forEach(b=>b.classList.remove('active'));
  document.querySelectorAll('.consent-tab').forEach(c=>c.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(`consent-tab-${tab}`)?.classList.add('active');
}

function sendConsentRequest(name) { showToast('success',`Consent request sent to ${name}.`); }
function anonymizeClip(name) { showToast('warning',`Clips from ${name} flagged for anonymisation.`); }
function uploadConsentDoc() { showToast('info','Upload consent document dialog opened.'); }
function sendBulkReminders() { showToast('success','Reminder emails sent to 47 pending speakers.'); }

// =================== BLOCKED CLIPS ===================
function populateBlockedClips() {
  const tbody = document.getElementById('blocked-clips-tbody');
  if(!tbody) return;
  const blocked = VIDEOS.filter(v=>v.consent!=='Cleared');
  tbody.innerHTML = blocked.map(v=>`<tr>
    <td><strong>${v.title}</strong></td>
    <td>${v.speaker}</td>
    <td><span class="badge ${v.theme.toLowerCase()}">${v.theme}</span></td>
    <td style="font-size:11px">${v.consent==='Denied'?'Consent denied':'Consent pending'}</td>
    <td><span class="status-badge ${v.consent==='Denied'?'failed':'review'}">${v.consent}</span></td>
    <td><div style="display:flex;gap:4px">
      ${v.consent==='Denied'?`<button class="btn btn-xs btn-outline" onclick="anonymizeClip('${v.speaker}')">Anonymise</button><button class="btn btn-xs btn-danger" onclick="excludeFromPublic('${v.id}')">Exclude</button>`:''}
      ${v.consent==='Pending'?`<button class="btn btn-xs btn-primary" onclick="sendConsentRequest('${v.speaker}')">Request Consent</button>`:''}
    </div></td>
  </tr>`).join('');
}
function excludeFromPublic(id) { showToast('warning',`Video ${id} excluded from public archive.`); }

// =================== THEMES & CHAPTERS ===================
function populateThemesPanel() {
  const grid = document.getElementById('themes-grid');
  if(!grid) return;
  grid.innerHTML = THEMES.map(t => {
    const themeChapters = CHAPTERS.filter(c=>c.theme===t.id);
    const pct = Math.round(t.approved/t.clips*100);
    return `<div class="theme-card">
      <div class="tc-header"><div class="theme-pill ${t.id.toLowerCase()}" style="width:32px;height:32px">${t.id}</div>
        <div><div class="tc-title">${t.name}</div><div class="tc-sub">${t.id} · ${t.countries} countries</div></div></div>
      <div class="tc-stats">
        <div class="tc-stat"><div class="tc-stat-num">${t.clips}</div><div class="tc-stat-label">Total</div></div>
        <div class="tc-stat"><div class="tc-stat-num" style="color:var(--success)">${t.approved}</div><div class="tc-stat-label">Approved</div></div>
        <div class="tc-stat"><div class="tc-stat-num" style="color:var(--warning)">${t.pending}</div><div class="tc-stat-label">Pending</div></div>
      </div>
      <div class="prog-bar" style="margin-bottom:12px"><div class="prog-fill" style="width:${pct}%"></div></div>
      <div class="chapter-list">
        ${themeChapters.map(ch=>{
          const chPct = Math.round(ch.approved/ch.videos*100);
          return `<div class="chapter-row" onclick="openChapterDetail('${t.id}',${ch.id})">
            <span class="ch-name">${ch.name}</span>
            <div class="ch-prog"><div class="prog-bar"><div class="prog-fill" style="width:${chPct}%"></div></div></div>
            <span class="ch-count">${ch.videos}v</span>
          </div>`;
        }).join('')}
      </div>
      <div style="display:flex;gap:6px;margin-top:12px">
        <button class="btn btn-sm btn-outline" onclick="event.stopPropagation();navigateTo('relay-builder')">Build Relay</button>
        <button class="btn btn-sm btn-primary" onclick="event.stopPropagation();filterByTheme('${t.id}')">Browse Clips</button>
      </div>
    </div>`;
  }).join('');
}

function openChapterDetail(themeId, chapterId) {
  const theme = THEMES.find(t=>t.id===themeId);
  const chapter = CHAPTERS.find(c=>c.id===chapterId);
  if(!theme||!chapter) return;
  currentThemeForDetail = theme;
  currentChapterForDetail = chapter;
  const pct = Math.round(chapter.approved/chapter.videos*100);
  const chVideos = VIDEOS.filter(v=>v.chapter===chapter.name||v.chapter.includes(chapter.name.split(' ')[0])).slice(0,5);
  const content = document.getElementById('chapter-detail-content');
  if(!content) return;
  content.innerHTML = `
    <div class="chapter-detail-header">
      <div class="chapter-detail-icon ${themeId.toLowerCase()}">${themeId}</div>
      <div><div class="chapter-detail-title">Ch.${chapter.id} — ${chapter.name}</div><div class="chapter-detail-sub">Theme: ${theme.name} · ${chapter.countries||theme.countries} countries · ${chapter.duration}</div></div>
    </div>
    <div class="kpi-grid kpi-4">
      <div class="kpi-card"><span class="kpi-num">${chapter.videos}</span><span class="kpi-label">Total Videos</span></div>
      <div class="kpi-card success"><span class="kpi-num">${chapter.approved}</span><span class="kpi-label">Approved</span></div>
      <div class="kpi-card warn"><span class="kpi-num">${chapter.pending}</span><span class="kpi-label">Pending Review</span></div>
      <div class="kpi-card"><span class="kpi-num">${pct}%</span><span class="kpi-label">Reviewed</span></div>
    </div>
    <div class="card mt-4">
      <div class="card-header"><span class="card-title">Chapter Progress</span></div>
      <div style="padding:12px 16px"><div class="prog-bar" style="height:10px"><div class="prog-fill" style="width:${pct}%;height:10px"></div></div><span style="font-size:11px;color:var(--text-muted);margin-top:4px;display:block">${chapter.approved} of ${chapter.videos} videos reviewed · ${chapter.duration}</span></div>
    </div>
    <div class="card mt-4">
      <div class="card-header"><span class="card-title">Videos in this Chapter</span><button class="btn btn-sm btn-primary" onclick="filterByTheme('${themeId}')">View All in Library</button></div>
      <div class="table-wrap">
        <table class="data-table"><thead><tr><th>Title</th><th>Speaker</th><th>Year</th><th>Duration</th><th>Consent</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>${chVideos.length?chVideos.map(v=>`<tr>
          <td><strong>${v.title}</strong></td><td>${v.speaker}</td><td>${v.year}</td><td style="font-family:monospace">${v.duration}</td>
          <td><span class="status-badge ${v.consent==='Cleared'?'approved':v.consent==='Denied'?'failed':'review'}">${v.consent}</span></td>
          <td><span class="status-badge ${statusCls(v.status)}">${v.status}</span></td>
          <td><button class="btn btn-xs btn-outline" onclick="openTranscript('${v.id}','${v.title}')">View</button></td>
        </tr>`).join(''):`<tr><td colspan="7" class="empty-state">No videos in this chapter yet.</td></tr>`}</tbody>
        </table>
      </div>
    </div>`;
  navigateTo('chapter-detail');
}

function filterByTheme(themeId) {
  navigateTo('library');
  const flt = document.getElementById('flt-theme');
  if(flt) flt.value = themeId;
  filterLibrary();
}

function openTheme(id) { showToast('info',`Opening theme: ${id}`); }

// =================== RELAY BUILDER ===================
function populateClipPool() {
  const list = document.getElementById('clip-pool-list');
  if(!list) return;
  list.innerHTML = CLIP_POOL.map(c => {
    const isBlocked = c.consent !== 'Cleared';
    return `<div class="pool-clip-item ${isBlocked?'blocked-clip':''}" title="${isBlocked?'Blocked: consent '+c.consent:''}">
      <div class="pci-title">${c.title}</div>
      <div class="pci-meta">
        <span class="badge ${c.theme.toLowerCase()}">${c.theme}</span>
        <span style="font-size:9.5px;color:var(--text-muted)">${c.duration} · ${c.year}</span>
        <span class="status-badge ${c.consent==='Cleared'?'approved':'consent'}" style="font-size:9px">${c.consent}</span>
        ${!isBlocked?`<button class="pci-add" onclick="addToRelay('${c.id}','${c.title}','${c.speaker}','${c.duration}','${c.year}')">Add</button>`:'<span style="color:var(--danger);font-size:9.5px;margin-left:auto">Blocked</span>'}
      </div>
    </div>`;
  }).join('');
}

function populateRelaySequence() {
  const list = document.getElementById('relay-list');
  if(!list) return;
  list.innerHTML = RELAY_SEQUENCE.map(r => `
    <div class="relay-item ${r.type==='synthesis'?'synthesis-card':''}">
      <div class="relay-item-num">${r.num}</div>
      <div class="relay-item-info">
        <div class="relay-item-title">${r.title}</div>
        <div class="relay-item-meta">${r.speaker} · ${r.duration} · ${r.year}</div>
      </div>
      <div class="relay-item-actions">
        <button class="btn btn-xs btn-outline" onclick="moveUp(${r.num})">Up</button>
        <button class="btn btn-xs btn-outline" onclick="moveDown(${r.num})">Down</button>
        ${r.type==='synthesis'?`<button class="btn btn-xs btn-outline" onclick="editSynthesisCard('${r.num}')">Edit</button>`:''}
        <button class="btn btn-xs btn-danger" onclick="this.closest('.relay-item').remove();updateRelayHealth();showToast('info','Clip removed.')">Remove</button>
      </div>
    </div>`).join('');
}

function updateRelayHealth() {
  const el = document.getElementById('relay-health-metrics');
  if(!el) return;
  const items = document.querySelectorAll('.relay-list .relay-item');
  const count = items.length;
  const totalMin = RELAY_SEQUENCE.reduce((s,r)=>s+timeToMin(r.duration),0);
  const mainCount = RELAY_SEQUENCE.filter(r=>r.type!=='synthesis').length;
  const satCount = RELAY_SEQUENCE.filter(r=>r.type==='satellite').length;
  const consentOk = RELAY_SEQUENCE.filter(r=>r.consent==='Cleared'||r.consent==='N/A').length;
  const transcriptOk = RELAY_SEQUENCE.filter(r=>r.transcript).length;
  const accessOk = RELAY_SEQUENCE.filter(r=>r.accessible).length;
  const years = [...new Set(RELAY_SEQUENCE.map(r=>r.year))];
  const metrics = [
    {label:'Total Duration',val:`${Math.floor(totalMin)}m`,cls:'good'},
    {label:'Clip Count',val:count,cls:count>=5?'good':'warn'},
    {label:'Main vs Satellite',val:`${mainCount-satCount} main / ${satCount} satellite`,cls:satCount>=2?'good':'warn'},
    {label:'Year Range',val:`${Math.min(...years)}–${Math.max(...years)}`,cls:'good'},
    {label:'Consent Cleared',val:`${consentOk}/${count}`,cls:consentOk===count?'good':'warn'},
    {label:'Transcript Ready',val:`${transcriptOk}/${count}`,cls:transcriptOk===count?'good':'warn'},
    {label:'Accessibility Ready',val:`${accessOk}/${count}`,cls:accessOk===count?'good':accessOk>=count*0.7?'warn':'bad'},
  ];
  el.innerHTML = metrics.map(m=>`<div class="rhp-metric"><span class="rhp-metric-label">${m.label}</span><span class="rhp-metric-val ${m.cls}">${m.val}</span></div>`).join('');

  const flow = document.getElementById('relay-narrative-flow');
  if(flow) flow.innerHTML = ['Context','Historical','Regional','Expert','Synthesis','Future-Facing','Closing'].map(s=>`<div class="rhp-flow-step">${s}</div>`).join('');

  const statsLabel = document.getElementById('relay-stats-label');
  if(statsLabel) statsLabel.textContent = `${count} clips · ${Math.floor(totalMin)} min`;
}

function addToRelay(id, title, speaker, duration, year) {
  const list = document.getElementById('relay-list');
  const num = list.querySelectorAll('.relay-item').length+1;
  const el = document.createElement('div');
  el.className = 'relay-item';
  el.innerHTML = `<div class="relay-item-num">${num}</div><div class="relay-item-info"><div class="relay-item-title">${title}</div><div class="relay-item-meta">${speaker} · ${duration} · ${year}</div></div><div class="relay-item-actions"><button class="btn btn-xs btn-outline" onclick="moveUp(${num})">Up</button><button class="btn btn-xs btn-outline" onclick="moveDown(${num})">Down</button><button class="btn btn-xs btn-danger" onclick="this.closest('.relay-item').remove();updateRelayHealth();showToast('info','Removed.')">Remove</button></div>`;
  list.appendChild(el);
  updateRelayHealth();
  showToast('success',`"${title}" added to relay.`);
}

function addSynthesis() {
  const list = document.getElementById('relay-list');
  const num = list.querySelectorAll('.relay-item').length+1;
  const el = document.createElement('div');
  el.className = 'relay-item synthesis-card';
  el.innerHTML = `<div class="relay-item-num">${num}</div><div class="relay-item-info"><div class="relay-item-title">AI Synthesis: Cross-cutting Insights</div><div class="relay-item-meta">AI Generated · 3 min · 2026</div></div><div class="relay-item-actions"><button class="btn btn-xs btn-outline" onclick="editSynthesisCard(${num})">Edit</button><button class="btn btn-xs btn-danger" onclick="this.closest('.relay-item').remove();updateRelayHealth()">Remove</button></div>`;
  list.appendChild(el);
  updateRelayHealth();
  showToast('success','AI Synthesis card added.');
}

function addNarration() {
  showModal('modal-narration');
  document.getElementById('narration-modal-title').textContent = 'Add Transition Narration';
}

function editSynthesisCard(num) {
  showModal('modal-narration');
  document.getElementById('narration-modal-title').textContent = `Edit Synthesis Card #${num}`;
}

function saveNarration() { closeModal('modal-narration'); showToast('success','Synthesis/narration card saved.'); }
function filterClipPool(q) { document.querySelectorAll('.pool-clip-item').forEach(i=>{ i.style.display=i.textContent.toLowerCase().includes(q.toLowerCase())?'':'none'; }); }
function loadRelayTheme() { const t=document.getElementById('relay-theme-select')?.value; if(t)showToast('info',`Loading approved clips for ${t}...`); }
function previewRelay() { showToast('info','Opening relay preview...'); }
function saveRelayDraft() { showToast('success','Relay draft saved.'); }
function submitForApproval() { showToast('success','Relay submitted to WGIA for approval.'); }
function moveUp(n) { showToast('info',`Clip ${n} moved up.`); }
function moveDown(n) { showToast('info',`Clip ${n} moved down.`); }

// =================== PROGRAMME BUILDER ===================
function populateProgramme() {
  const el = document.getElementById('programme-builder');
  if(!el) return;
  el.innerHTML = PROGRAMME_SECTIONS.map((s,i) => {
    const col = {T1:'#1A6BCC',T2:'#0891B2',T3:'#059669',T4:'#7C3AED',T5:'#DC2626',T6:'#D97706',T7:'#DB2777'}[s.theme]||'#1A6BCC';
    return `<div class="prog-section">
      <div class="prog-sec-header">
        <div class="prog-sec-icon" style="background:${col}">${s.icon}</div>
        <div><strong>${s.label}</strong><p>${s.detail}</p></div>
        <div class="prog-sec-actions">
          <span class="status-badge ${s.status==='approved'?'approved':s.status==='review'?'review':'draft'}">${s.status==='approved'?'Approved':s.status==='review'?'In Review':'Draft'}</span>
          ${s.theme?`<button class="btn btn-xs btn-outline" onclick="navigateTo('relay-builder')">Edit Relay</button>`:''}
          <button class="btn btn-xs btn-outline" onclick="editSegment('${s.label}')">Edit</button>
        </div>
      </div>
    </div>`;
  }).join('') + `<button class="btn btn-outline btn-full" style="margin-top:8px" onclick="addProgrammeSection()">+ Add Section</button>`;
}

function populatePublishChecklist() {
  const el = document.getElementById('prc-checks');
  if(!el) return;
  const checks = [
    { label:'All 11 sections approved', pass: PROGRAMME_SECTIONS.every(s=>s.status==='approved') },
    { label:'All consent cleared', pass: false },
    { label:'Captions ready', pass: false },
    { label:'WGIA approval received', pass: false },
    { label:'Public metadata complete', pass: true },
  ];
  el.innerHTML = checks.map(c=>`<div class="prc-check ${c.pass?'pass':'fail'}"><span class="prc-icon">${c.pass?'&#10003;':'&#10007;'}</span>${c.label}</div>`).join('');
  const allPass = checks.every(c=>c.pass);
  const btn = document.getElementById('publish-btn');
  if(btn) btn.disabled = !allPass;
}

function previewProgramme() { showToast('info','Opening conference preview...'); }
function publishProgramme() { showToast('warning','Requires WGIA sign-off. Submitting for review...'); setTimeout(()=>showToast('success','Submitted to WGIA for approval.'),1500); }
function addProgrammeSection() { showToast('info','Add section dialog opened.'); }
function editSegment(name) { showToast('info',`Editing: ${name}`); }

// =================== PUBLIC ARCHIVE (SAFE) ===================
function populatePublicThemes() {
  const grid = document.getElementById('public-theme-grid');
  if(!grid) return;
  const themeColors = {T1:'t1',T2:'t2',T3:'t3',T4:'t4',T5:'t5',T6:'t6',T7:'t7'};
  grid.innerHTML = THEMES.map(t=>`
    <div class="pub-theme-card" onclick="openPublicTheme('${t.id}')">
      <div class="ptc-stripe ${themeColors[t.id]}-stripe"></div>
      <h3>${t.name}</h3>
      <p>${t.approved} clips · ${t.countries} countries · 2019–2024</p>
      <span class="ptc-cta">Explore Theme</span>
    </div>`).join('');
}

function populateRegionGrid() {
  const regions = [
    {name:'East Africa',count:24},{name:'West Africa',count:14},{name:'MENA',count:18},
    {name:'Europe',count:22},{name:'South Asia',count:16},{name:'Latin America',count:12},
    {name:'East Asia',count:10},{name:'North America',count:14},{name:'Southeast Asia',count:8},
  ];
  const grid = document.getElementById('pub-region-grid');
  if(!grid) return;
  grid.innerHTML = regions.map(r=>`
    <div class="pub-region-card" onclick="openPublicRegion('${r.name}')">
      <strong>${r.name}</strong>
      <span>${r.count} clips</span>
    </div>`).join('');
}

// Public routing — shows only approved content, no internal fields
function openPublicTheme(themeId) {
  const theme = THEMES.find(t=>t.id===themeId);
  if(!theme) return;
  const themeChapters = CHAPTERS.filter(c=>c.theme===themeId);
  const content = document.getElementById('public-theme-content');
  if(!content) return;
  const colors = {T1:'#1A6BCC',T2:'#0891B2',T3:'#059669',T4:'#7C3AED',T5:'#DC2626',T6:'#D97706',T7:'#DB2777'};
  const col = colors[themeId]||'#1A6BCC';

  content.innerHTML = `
    <div class="pub-theme-header" style="background:${col}">
      <h2>${theme.name}</h2>
      <p>${theme.approved} approved clips · ${theme.countries} countries · AI4IA editions 2019–2024</p>
    </div>
    <div class="pub-chapter-list">
      ${themeChapters.map(ch => {
        const approvedVideos = VIDEOS.filter(v=>v.status==='Approved'&&v.theme===themeId).slice(0,3);
        return `<div class="pub-chapter-item">
          <h3>Chapter ${ch.id}: ${ch.name}</h3>
          <div style="display:flex;gap:12px;font-size:11px;color:var(--text-muted);margin-bottom:8px">
            <span>${ch.approved} clips</span><span>${ch.duration}</span>
          </div>
          <div class="pub-clip-grid">
            ${approvedVideos.map(v=>`<div class="pub-clip-card" onclick="openPublicVideo('${v.id}')">
              <div class="pub-clip-title">${v.title}</div>
              <div class="pub-clip-meta">${v.speaker} · ${v.year} · ${v.duration}</div>
              <span class="pub-clip-watch">Watch Clip</span>
            </div>`).join('')}
            <div class="pub-clip-card" onclick="showToast('info','Showing all clips for ${ch.name}')">
              <div class="pub-clip-title" style="color:var(--primary)">View all ${ch.approved} clips in this chapter</div>
            </div>
          </div>
        </div>`;
      }).join('')}
    </div>`;
  navigateTo('public-theme');
}

function openPublicVideo(videoId) {
  const v = VIDEOS.find(x=>x.id===videoId);
  if(!v || v.status!=='Approved') { showToast('error','This clip is not available for public viewing.'); return; }
  const badge = document.getElementById('pub-video-badge');
  if(badge) badge.innerHTML = `<span class="v-badge ${v.theme.toLowerCase()}">${v.theme}</span><span>${v.edition} · ${v.duration}</span>`;
  const titleEl = document.getElementById('pub-video-title');
  if(titleEl) titleEl.textContent = v.title;
  const metaEl = document.getElementById('pub-video-meta-list');
  if(metaEl) metaEl.innerHTML = `
    <div class="pub-video-detail-row"><span>Speaker</span><strong>${v.speaker}</strong></div>
    <div class="pub-video-detail-row"><span>Year</span><strong>${v.year}</strong></div>
    <div class="pub-video-detail-row"><span>Theme</span><strong><span class="badge ${v.theme.toLowerCase()}">${v.theme}</span></strong></div>
    <div class="pub-video-detail-row"><span>Chapter</span><strong>${v.chapter}</strong></div>
    <div class="pub-video-detail-row"><span>Duration</span><strong>${v.duration}</strong></div>`;
  const sumEl = document.getElementById('pub-video-summary');
  if(sumEl) sumEl.textContent = `This clip from AI4IA ${v.edition} features ${v.speaker} discussing ${v.chapter.toLowerCase()}. Recorded in ${v.country}, ${v.year}. Part of the ${THEMES.find(t=>t.id===v.theme)?.name} theme.`;

  const transcript = document.getElementById('pub-transcript');
  if(transcript) transcript.innerHTML = ['00:00','01:42','04:18','14:22','18:55'].map(t=>`<div class="ts-block" onclick="jumpToTime('${t}')"><span class="ts-time">${t}</span><p>${v.title} — transcript segment at ${t}.</p></div>`).join('');

  const details = document.getElementById('pub-video-details');
  if(details) details.innerHTML = `<div style="padding:12px 14px">
    <div class="pub-video-detail-row"><span>Region</span><strong>${v.region}</strong></div>
    <div class="pub-video-detail-row"><span>Country</span><strong>${v.country}</strong></div>
    <div class="pub-video-detail-row"><span>Language</span><strong>${v.language}</strong></div>
    <div class="pub-video-detail-row"><span>Edition</span><strong>${v.edition}</strong></div>
    <div class="pub-video-detail-row"><span>Duration</span><strong>${v.duration}</strong></div>
  </div>`;

  const related = document.getElementById('pub-related-clips');
  const relatedVids = VIDEOS.filter(x=>x.theme===v.theme&&x.status==='Approved'&&x.id!==v.id).slice(0,4);
  if(related) related.innerHTML = relatedVids.map(r=>`<div class="pub-related-item" onclick="openPublicVideo('${r.id}')">
    <div class="pub-related-thumb"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg></div>
    <div class="pub-related-info"><div class="pub-related-title">${r.title}</div><div class="pub-related-meta">${r.speaker} · ${r.year}</div></div>
  </div>`).join('');

  navigateTo('public-video');
}

function openPublicRegion(region) {
  navigateTo('public-theme');
  document.getElementById('public-theme-content').innerHTML = `
    <div class="pub-theme-header"><h2>${region}</h2><p>Approved clips from ${region} across AI4IA editions 2019–2024</p></div>
    <div class="pub-clip-grid" style="margin-top:16px">
      ${VIDEOS.filter(v=>v.region===region&&v.status==='Approved').map(v=>`<div class="pub-clip-card" onclick="openPublicVideo('${v.id}')"><div class="pub-clip-title">${v.title}</div><div class="pub-clip-meta">${v.speaker} · ${v.year}</div><span class="pub-clip-watch">Watch</span></div>`).join('')||'<p class="empty-state">No approved clips from this region yet.</p>'}
    </div>`;
}

function watchOpening() { showToast('info','Playing opening film: IFAP 25 Years + AI4IA Journey...'); }
function explorePublicThemes() { navigateTo('public-theme'); populatePublicThemeDefault(); }
function togglePublicPlay() { showToast('info','Video playback started.'); }

function populatePublicThemeDefault() {
  const content = document.getElementById('public-theme-content');
  if(!content) return;
  content.innerHTML = `<h2 style="margin-bottom:16px">Explore All Themes</h2>
    <div class="public-theme-grid">
      ${THEMES.map(t=>`<div class="pub-theme-card" onclick="openPublicTheme('${t.id}')">
        <div class="ptc-stripe ${t.id.toLowerCase()}-stripe"></div>
        <h3>${t.name}</h3><p>${t.approved} clips · ${t.countries} countries</p>
        <span class="ptc-cta">Explore</span>
      </div>`).join('')}
    </div>`;
}

// =================== SPEAKERS ===================
function populateSpeakersTable() {
  const tbody = document.getElementById('speakers-tbody');
  if(!tbody) return;
  tbody.innerHTML = SPEAKERS.map(s=>`<tr>
    <td><strong>${s.name}</strong></td>
    <td style="font-size:11px">${s.org}</td>
    <td>${s.region}</td>
    <td>${s.country}</td>
    <td>${s.videos}</td>
    <td style="font-size:11px">${s.editions}</td>
    <td style="font-size:11px">${s.themes}</td>
    <td><span class="status-badge ${s.consent==='Cleared'?'approved':s.consent==='Denied'?'failed':'review'}">${s.consent}</span></td>
    <td style="font-size:11px">${s.expiry}</td>
    <td><div style="display:flex;gap:4px">
      <button class="btn btn-xs btn-outline" onclick="showSpeakerProfile('${s.name}')">Profile</button>
      <button class="btn btn-xs btn-outline" onclick="filterBySpeaker('${s.name}')">Videos</button>
    </div></td>
  </tr>`).join('');
}
function showSpeakerProfile(name) { showToast('info',`Opening profile: ${name}`); }
function filterBySpeaker(name) { navigateTo('library'); const el=document.getElementById('flt-speaker'); if(el){el.value=name;filterLibrary();} }
function filterSpeakers(q) { document.querySelectorAll('#speakers-tbody tr').forEach(r=>r.style.display=r.textContent.toLowerCase().includes(q.toLowerCase())?'':'none'); }
function filterSpeakersByRegion(r) { document.querySelectorAll('#speakers-tbody tr').forEach(row=>row.style.display=(!r||row.textContent.includes(r))?'':'none'); }
function filterSpeakersByConsent(c) { document.querySelectorAll('#speakers-tbody tr').forEach(row=>row.style.display=(!c||row.textContent.includes(c))?'':'none'); }

// =================== SATELLITE EVENTS ===================
function populateSatelliteGrid() {
  const grid = document.getElementById('satellite-grid');
  if(!grid) return;
  grid.innerHTML = SATELLITE_EVENTS.map(s=>`
    <div class="sat-card" onclick="showSatelliteDetail('${s.country}')">
      <div class="sat-card-header">
        <div class="sat-flag">${s.flag}</div>
        <div><div class="sat-country">${s.country}</div><div class="sat-edition">${s.region} · ${s.edition}</div></div>
      </div>
      <div class="sat-stats">
        <div class="sat-stat"><div class="sat-stat-num">${s.videos}</div><div class="sat-stat-label">Videos</div></div>
        <div class="sat-stat"><div class="sat-stat-num">${s.themes.length}</div><div class="sat-stat-label">Themes</div></div>
      </div>
      <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px">${s.themes.map(t=>`<span class="badge ${t.toLowerCase()}">${t}</span>`).join('')}</div>
      <span class="status-badge ${s.status==='Consent Cleared'?'approved':s.status.includes('Pending')?'review':'processing'}">${s.status}</span>
    </div>`).join('');
}
function filterSatellites() { showToast('info','Applying satellite filters...'); populateSatelliteGrid(); }
function showSatelliteDetail(country) {
  const sat = SATELLITE_EVENTS.find(s=>s.country===country);
  const vids = VIDEOS.filter(v=>v.country===country);
  showToast('info',`${country}: ${sat?.videos||0} satellite recordings. ${vids.length} in library.`);
}

// =================== ANALYTICS ===================
function populateAnalytics() {
  const bars = [
    {label:'T1 — Ethics',cls:'t1-bar',pct:85,val:'3,612'},
    {label:'T5 — Disinformation',cls:'t5-bar',pct:72,val:'3,047'},
    {label:'T2 — Media',cls:'t2-bar',pct:61,val:'2,580'},
    {label:'T3 — Equity',cls:'t3-bar',pct:54,val:'2,284'},
    {label:'T6 — Education',cls:'t6-bar',pct:41,val:'1,735'},
    {label:'T4 — Health',cls:'t4-bar',pct:35,val:'1,480'},
    {label:'T7 — Law',cls:'t7-bar',pct:24,val:'1,016'},
  ];
  const pbc = document.getElementById('prod-bar-chart');
  if(pbc) pbc.innerHTML = bars.map(b=>`<div class="bar-row"><span class="bar-label">${b.label}</span><div class="bar-track"><div class="bar-fill ${b.cls}" style="width:${b.pct}%">${b.val}</div></div></div>`).join('');
  const pubc = document.getElementById('pub-bar-chart');
  if(pubc) pubc.innerHTML = bars.map(b=>`<div class="bar-row"><span class="bar-label">${b.label}</span><div class="bar-track"><div class="bar-fill ${b.cls}" style="width:${b.pct}%">${b.val}</div></div></div>`).join('');

  const tcl = document.getElementById('top-clips-list');
  if(tcl) tcl.innerHTML = [
    {rank:1,title:'AI Governance Frameworks in Practice',speaker:'Dr. Amira Hassan',views:'1,204'},
    {rank:2,title:'AI Equity: Bridging the Digital Divide',speaker:'Dr. Priya Menon',views:'987'},
    {rank:3,title:'UNESCO AI Recommendation',speaker:'Tawfik Jelassi',views:'845'},
    {rank:4,title:'Combating Disinformation',speaker:'Prof. Jean-Pierre Moreau',views:'731'},
    {rank:5,title:'AI Ethics Frameworks',speaker:'Prof. Lena Muller',views:'698'},
  ].map(c=>`<div class="top-clip-item"><div class="tc-rank">${c.rank}</div><div class="tc-info"><span>${c.title}</span><small>${c.speaker}</small></div><div class="tc-views">${c.views} plays</div></div>`).join('');

  const pb = document.getElementById('proc-breakdown');
  if(pb) pb.innerHTML = [
    {label:'AI Processed',pct:75,val:317,cls:'t1-bar'},
    {label:'Pending Review',pct:20,val:84,cls:'t6-bar'},
    {label:'Approved',pct:47,val:196,cls:'t3-bar'},
    {label:'Failed',pct:2,val:8,cls:'t5-bar'},
  ].map(b=>`<div class="bar-row"><span class="bar-label">${b.label}</span><div class="bar-track"><div class="bar-fill ${b.cls}" style="width:${b.pct}%">${b.val}</div></div></div>`).join('');

  const rl = document.getElementById('report-list');
  if(rl) rl.innerHTML = [
    {label:'Jun 1–7, 2026',text:'+24 clips approved, +3 storylines submitted'},
    {label:'May 18–31, 2026',text:'+31 clips approved, T5 relay finalised'},
    {label:'May 4–17, 2026',text:'Consent drive — 28 speakers resolved'},
    {label:'Apr 20 – May 3, 2026',text:'AI transcription batch 2 complete — 180 videos'},
  ].map(r=>`<div class="report-item"><span class="report-label">${r.label}</span><span>${r.text}</span><button class="btn btn-xs btn-outline" onclick="downloadReport()">Download</button></div>`).join('');
}

function switchAnalyticsTab(tab, btn) {
  document.querySelectorAll('#panel-analytics .tab-btn').forEach(b=>b.classList.remove('active'));
  document.querySelectorAll('.analytics-tab').forEach(c=>c.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(`analytics-tab-${tab}`)?.classList.add('active');
}

function previewReport() { showToast('info','Report preview generated.'); }
function generateReport() { showToast('success','Bi-weekly report generated and exported as PDF.'); }
function downloadReport() { showToast('success','Report downloaded.'); }
function viewReport(id) { showToast('info',`Opening report: ${id}`); }

// =================== USERS ===================
function populateUsersTable() {
  const tbody = document.getElementById('users-tbody');
  if(!tbody) return;
  tbody.innerHTML = USERS.map(u=>`<tr>
    <td><strong>${u.name}</strong></td><td>${u.email}</td>
    <td><span class="badge neutral">${u.role}</span></td>
    <td>${u.region}</td>
    <td><span class="status-badge ${u.status==='Active'?'approved':'draft'}">${u.status}</span></td>
    <td style="font-size:10.5px;color:var(--text-muted)">${u.lastLogin}</td>
    <td><div style="display:flex;gap:4px">
      <button class="btn btn-xs btn-outline" onclick="editUser('${u.email}')">Edit</button>
      <button class="btn btn-xs btn-danger" onclick="deactivateUser('${u.email}')">Deactivate</button>
    </div></td>
  </tr>`).join('');
}

function populatePermissionMatrix() {
  const table = document.getElementById('permission-matrix');
  if(!table) return;
  const roles = ['Admin','Curator','Reviewer','Technical','Rights Mgr','Producer','Policy'];
  const perms = ['Upload Videos','Approve Clips','Build Relay','Publish Programme','Manage Consent','View Analytics','Invite Users','Edit Themes'];
  const matrix = {
    'Admin':    [1,1,1,1,1,1,1,1],
    'Curator':  [0,1,1,0,0,0,0,0],
    'Reviewer': [0,1,0,0,0,1,0,0],
    'Technical':[1,0,0,0,0,0,0,0],
    'Rights Mgr':[0,0,0,0,1,0,0,0],
    'Producer': [0,0,1,1,0,1,0,0],
    'Policy':   [0,0,0,0,0,1,0,0],
  };
  table.innerHTML = `<thead><tr><th>Role</th>${perms.map(p=>`<th style="font-size:9px;white-space:normal;max-width:70px">${p}</th>`).join('')}</tr></thead>
    <tbody>${roles.map(r=>`<tr><td style="font-weight:600">${r}</td>${(matrix[r]||[]).map((v,i)=>`<td style="text-align:center"><input type="checkbox" ${v?'checked':''} onchange="showToast('info','Permission updated: ${r} — ${perms[i]}')"/></td>`).join('')}</tr>`).join('')}</tbody>`;
}

function switchUserTab(tab, btn) {
  document.querySelectorAll('#panel-users .tab-btn').forEach(b=>b.classList.remove('active'));
  document.querySelectorAll('.user-tab').forEach(c=>c.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(`user-tab-${tab}`)?.classList.add('active');
}

function filterUsers(q) { document.querySelectorAll('#users-tbody tr').forEach(r=>r.style.display=r.textContent.toLowerCase().includes(q.toLowerCase())?'':'none'); }
function editUser(email) { showToast('info',`Editing user: ${email}`); }
function deactivateUser(email) { showToast('warning',`User ${email} deactivated.`); }
function savePermissions() { showToast('success','Permission matrix saved.'); }

// =================== WIZARD ===================
function wizardNext(step) {
  const next = step+1;
  if(next>5) return;
  document.getElementById(`wpane-${step}`)?.classList.remove('active');
  document.getElementById(`wpane-${next}`)?.classList.add('active');
  document.getElementById(`wstep-${step}`)?.classList.add('done');
  document.getElementById(`wstep-${next}`)?.classList.add('active');
  wizardStep = next;
}
function wizardBack(step) {
  const prev = step-1;
  if(prev<1) return;
  document.getElementById(`wpane-${step}`)?.classList.remove('active');
  document.getElementById(`wpane-${prev}`)?.classList.add('active');
  document.getElementById(`wstep-${step}`)?.classList.remove('active');
  document.getElementById(`wstep-${prev}`)?.classList.add('active');
  wizardStep = prev;
}
function confirmImport() { showToast('info','Processing 23 files...'); setTimeout(()=>{ showToast('success','Import complete. 23 videos queued for AI pipeline.'); navigateTo('processing'); },2000); }
function handleDrop(e) { e.preventDefault(); const files=e.dataTransfer.files; addFilesToList(files); }
function handleFileSelect(e) { addFilesToList(e.target.files); }
function addFilesToList(files) {
  const list = document.getElementById('file-list');
  if(!list) return;
  [...files].forEach(f=>{
    const el=document.createElement('div');
    el.className='file-item';
    el.innerHTML=`<span class="file-item-name">${f.name}</span><span class="file-item-size">${(f.size/1024/1024).toFixed(1)} MB</span><button class="btn btn-xs btn-outline" onclick="this.parentElement.remove()">Remove</button>`;
    list.appendChild(el);
  });
  document.getElementById('upload-meta-form')?.style&&(document.getElementById('upload-meta-form').style.display='block');
  showToast('info',`${files.length} file(s) added.`);
}
function handleMetaUpload(e) { showToast('success','Metadata sheet uploaded.'); document.getElementById('meta-preview').innerHTML='<div class="status-badge approved" style="margin-top:6px">metadata.csv ready</div>'; }

// =================== MODALS ===================
function showModal(id) { document.getElementById(id)?.classList.remove('hidden'); }
function openModal(id) { showModal(id); }
function closeModal(id) { document.getElementById(id)?.classList.add('hidden'); }
function showMilestoneModal() { showModal('modal-milestone'); }
function showInviteModal() { showModal('modal-invite'); }
function saveMilestone() { closeModal('modal-milestone'); showToast('success','Milestone saved.'); }
function sendInvite() { closeModal('modal-invite'); showToast('success','Invitation sent.'); }

// =================== NOTIFICATIONS ===================
function toggleNotifications() { document.getElementById('notification-panel').classList.toggle('hidden'); }
function closeNotifications() { document.getElementById('notification-panel').classList.add('hidden'); document.getElementById('notif-dot').style.display='none'; showToast('info','All notifications marked as read.'); }

// =================== DARK MODE ===================
function toggleDarkMode() {
  document.body.classList.toggle('dark');
  showToast('info', document.body.classList.contains('dark')?'Dark mode on':'Light mode on');
}

// =================== GLOBAL SEARCH ===================
function handleGlobalSearch(e) {
  if(e.key !== 'Enter') return;
  const q = e.target.value.trim();
  if(!q) return;
  if(currentRole === 'public') {
    const results = VIDEOS.filter(v=>v.status==='Approved'&&[v.title,v.speaker,v.theme,v.chapter].some(f=>f.toLowerCase().includes(q.toLowerCase())));
    openPublicTheme(results[0]?.theme || 'T1');
    showToast('info',`${results.length} public results for "${q}"`);
    return;
  }
  navigateTo('library');
  libData = VIDEOS.filter(v=>[v.title,v.speaker,v.theme,v.chapter,v.country,v.language].some(f=>f.toLowerCase().includes(q.toLowerCase())));
  renderLibPage(1);
  showToast('info',`${libData.length} results for "${q}"`);
}

// =================== TOAST ===================
function showToast(type, msg) {
  const c = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<span class="toast-msg">${msg}</span><button class="toast-close" onclick="this.parentElement.remove()">x</button>`;
  c.appendChild(t);
  setTimeout(()=>{t.style.opacity='0';t.style.transition='opacity 0.3s';setTimeout(()=>t.remove(),300);},3500);
}

// =================== INIT ===================
document.addEventListener('DOMContentLoaded', ()=>{
  const meta = ROLE_META.curator;
  document.getElementById('user-name').textContent = meta.name;
  document.getElementById('user-role-label').textContent = meta.label;
  document.getElementById('user-avatar').textContent = meta.avatar;
  buildSidebar('curator');
  navigateTo(meta.landing);
  populateAll();

  document.querySelectorAll('.modal-overlay').forEach(overlay=>{
    overlay.addEventListener('click', e=>{ if(e.target===overlay) overlay.classList.add('hidden'); });
  });

  document.addEventListener('click', e=>{
    const panel = document.getElementById('notification-panel');
    const btn = document.getElementById('notif-btn');
    if(panel&&btn&&!panel.contains(e.target)&&!btn.contains(e.target)) panel.classList.add('hidden');
  });
});
