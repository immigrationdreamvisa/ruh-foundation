export const ASSETS = {
  heroAtrium: '/src/assets/images/ruh_hero_atrium_1795426665207.jpg',
  humanSurgicalTeam: '/src/assets/images/human_surgical_team_1795426666754.jpg',
  humanNursePatient: '/src/assets/images/human_nurse_patient_1795426959058.jpg',
  humanResearchLab: '/src/assets/images/human_research_lab_1795426960968.jpg',
  careCardiology: '/src/assets/images/care_cardiology_1795426960023.jpg',
  careMentalHealth: '/src/assets/images/care_mental_health_1795426666642.jpg',
  careNeurology: '/src/assets/images/care_neurology_1795426667193.jpg',
  careOncology: '/src/assets/images/care_oncology_1795426959626.jpg',
  careResearchEdu: '/src/assets/images/care_research_edu_1795426665080.jpg',
  careStroke: '/src/assets/images/care_stroke_1795426665542.jpg',
  careSurgery: '/src/assets/images/care_surgery_1795426963694.jpg',
  careTraumaEr: '/src/assets/images/care_trauma_er_1795426665702.jpg',
  careSupportServices: '/src/assets/images/care_support_services_1795426677136.jpg',
  storyRoboticEpilepsy: '/src/assets/images/story_robotic_epilepsy_1795426664300.jpg',
  storyPatientResilience: '/src/assets/images/story_patient_resilience_1795426666557.jpg',
  storyDonorFamily: '/src/assets/images/story_donor_family_1795426668724.jpg',
  storyPhysicianPioneer: '/src/assets/images/story_physician_pioneer_1795426958413.jpg',
  storyMedicalInnovation: '/src/assets/images/story_medical_innovation_1795426664582.jpg',
  communityGalaFeast: '/src/assets/images/community_gala_feast_1795426963162.jpg',
  communityVolunteers: '/src/assets/images/community_volunteers_1795427004617.jpg',
  communityRiverRun: '/src/assets/images/community_river_run_1795426665913.jpg',
  aboutCampusFacade: '/src/assets/images/about_campus_facade_1795426987288.jpg',
  impactImagingWing: '/src/assets/images/impact_imaging_wing_1795426666973.jpg',
  eventRoyalConcert: '/src/assets/images/event_royal_concert_1795426665161.jpg',
} as const;

export interface AreaOfCare {
  number: string;
  slug: string;
  name: string;
  shortLine: string;
  description: string;
  image: string;
  imageCaption: string;
  clinicalFocus: string[];
  donorImpactMetric: string;
  donorImpactLabel: string;
  priorityEquipment: { name: string; purpose: string }[];
  relatedStorySlug: string;
}

export const AREAS_OF_CARE: AreaOfCare[] = [
  {
    number: '01',
    slug: 'cardiology',
    name: 'Cardiology',
    shortLine: 'Interventional heart care and structural cardiac diagnostics for Saskatchewan.',
    description:
      'Royal University Hospital serves as the provincial referral centre for complex cardiac intervention, structural heart procedures, and acute coronary emergencies. Donor investment equips catheterization suites and echocardiography labs with real-time 3D vascular guidance.',
    image: ASSETS.careCardiology,
    imageCaption: 'Interventional cardiac catheterization environment — Representative clinical photography.',
    clinicalFocus: [
      'Minimally invasive transcatheter valve repair',
      '24/7 acute myocardial infarction intervention',
      'Advanced 3D echocardiography and arrhythmia mapping',
    ],
    donorImpactMetric: '4,800+',
    donorImpactLabel: 'Annual interventional cardiac procedures supported across Saskatchewan',
    priorityEquipment: [
      {
        name: 'Biplane Digital Angiography Imaging',
        purpose: 'Reduces radiation exposure while delivering sub-millimeter coronary visualization.',
      },
      {
        name: 'Intracardiac Echocardiography Systems',
        purpose: 'Guides complex structural heart repairs without open-chest sternotomy.',
      },
    ],
    relatedStorySlug: 'precision-optics-and-the-next-generation-theatre',
  },
  {
    number: '02',
    slug: 'mental-health',
    name: 'Mental Health',
    shortLine: 'Dignified acute psychiatric care, sanctuary architecture, and crisis intervention.',
    description:
      'Transforming how acute psychiatric care feels and functions begins with environment, clinical research, and compassionate multidisciplinary teams. Donor support creates therapeutic spaces, peer navigation, and innovative neuromodulation programs.',
    image: ASSETS.careMentalHealth,
    imageCaption: 'Restorative therapeutic sanctuary architecture — Representative editorial photography.',
    clinicalFocus: [
      'Acute inpatient sanctuary redesign and sensory regulation rooms',
      'Rapid-access psychiatric assessment and crisis stabilization',
      'Evidence-based youth and adult recovery pathways',
    ],
    donorImpactMetric: '100%',
    donorImpactLabel: 'Donor-funded therapeutic environment upgrades and clinical education grants',
    priorityEquipment: [
      {
        name: 'Repetitive Transcranial Magnetic Stimulation (rTMS)',
        purpose: 'Non-invasive targeted neuromodulation for treatment-resistant depression.',
      },
      {
        name: 'Biophilic Restorative Care Rooms',
        purpose: 'Natural daylight and acoustic architecture designed to lower acute distress.',
      },
    ],
    relatedStorySlug: 'reclaiming-quiet-mornings-along-the-river',
  },
  {
    number: '03',
    slug: 'neurology',
    name: 'Neurology',
    shortLine: 'Robotic epilepsy mapping, cranial neurosurgery, and neuromuscular discovery.',
    description:
      'Home to Saskatchewan’s premier neuroscience program, RUH brings together epileptologists, neurosurgeons, and biomedical researchers. Community philanthropy powered the $1.2M campaign for Saskatchewan’s first stereotactic neurosurgical robot.',
    image: ASSETS.careNeurology,
    imageCaption: 'Stereotactic neurosurgical mapping instrumentation — Representative clinical photography.',
    clinicalFocus: [
      'Stereotactic robotic SEEG depth-electrode placement for drug-resistant epilepsy',
      'Complex brain tumour microsurgery and functional cortical mapping',
      'Provincial movement disorders and deep brain stimulation clinics',
    ],
    donorImpactMetric: '$1.2M',
    donorImpactLabel: 'Community-raised campaign bringing Saskatchewan’s first neurosurgical robot to RUH',
    priorityEquipment: [
      {
        name: 'ROSA Stereotactic Robotic Assistant',
        purpose: 'Guides sub-millimeter cranial trajectories in a fraction of traditional operative time.',
      },
      {
        name: 'High-Density Video EEG Monitoring',
        purpose: 'Pinpoints seizure onset zones with precision prior to minimally invasive therapy.',
      },
    ],
    relatedStorySlug: 'saskatchewans-first-robotic-epilepsy-surgery',
  },
  {
    number: '04',
    slug: 'oncology',
    name: 'Oncology',
    shortLine: 'Precision surgical oncology, targeted imaging, and compassionate inpatient care.',
    description:
      'From early molecular diagnostics to complex tumour resections and supportive inpatient units, RUH teams care for patients facing cancer from every corner of the province. Philanthropy accelerates access to precision diagnostics and specialized surgical tools.',
    image: ASSETS.careOncology,
    imageCaption: 'Precision radiotherapy and oncology treatment suite — Representative clinical photography.',
    clinicalFocus: [
      'Image-guided surgical tumour resection and pathology turnaround',
      'Hematology and inpatient oncology supportive care',
      'Translational biomarker research with University of Saskatchewan partners',
    ],
    donorImpactMetric: '1 in 2',
    donorImpactLabel: 'Saskatchewan residents impacted by cancer care networks anchored in Saskatoon',
    priorityEquipment: [
      {
        name: 'Intraoperative Fluorescence Visualization',
        purpose: 'Helps surgical oncologists distinguish microscopic tumour margins in real time.',
      },
      {
        name: 'Digital Molecular Pathology Scanners',
        purpose: 'Accelerates diagnostic turnaround so targeted therapies start sooner.',
      },
    ],
    relatedStorySlug: 'why-a-prairie-family-endowed-diagnostic-discovery',
  },
  {
    number: '05',
    slug: 'research-education',
    name: 'Research & Education',
    shortLine: 'Where Saskatchewan’s physicians, nurses, and clinician-scientists invent tomorrow.',
    description:
      'As Saskatchewan’s academic teaching hospital adjacent to the University of Saskatchewan, RUH turns bedside clinical questions into peer-reviewed breakthroughs. Foundation fellowships and innovation grants keep world-class medical talent right here at home.',
    image: ASSETS.careResearchEdu,
    imageCaption: 'Academic hospital laboratory and clinical seminar environment — Representative editorial photography.',
    clinicalFocus: [
      'Annual clinical research seed grants and surgical innovation fellowships',
      'High-fidelity clinical simulation labs for nurses and medical residents',
      'Cross-disciplinary trials linking biomedical engineering and acute care',
    ],
    donorImpactMetric: '1,200+',
    donorImpactLabel: 'Medical residents, nursing trainees, and researchers trained each academic cycle',
    priorityEquipment: [
      {
        name: 'Clinical Simulation & Skills Lab Modules',
        purpose: 'Allows trauma and ICU teams to rehearse rare high-stakes procedures safely.',
      },
      {
        name: 'Translational Research Seed Endowments',
        purpose: 'Funds early-stage clinical trials led by Saskatchewan physician-scientists.',
      },
    ],
    relatedStorySlug: 'thirty-years-at-the-edge-of-the-operating-table',
  },
  {
    number: '06',
    slug: 'stroke',
    name: 'Stroke',
    shortLine: 'Minutes saved become decades restored through rapid endovascular stroke care.',
    description:
      'RUH anchors Saskatchewan’s acute stroke network, uniting emergency air transport, 3-Tesla neuroimaging, and endovascular clot retrieval. Every minute saved in diagnosis directly preserves speech, mobility, and independence.',
    image: ASSETS.careStroke,
    imageCaption: 'High-field neuroimaging MRI suite — Representative clinical photography.',
    clinicalFocus: [
      'Rapid mechanical thrombectomy and endovascular clot retrieval',
      'Province-wide telestroke consultation for rural and northern communities',
      'Dedicated acute stroke unit and early neuro-rehabilitation',
    ],
    donorImpactMetric: '24/7',
    donorImpactLabel: 'Provincial acute endovascular stroke readiness across northern and central Saskatchewan',
    priorityEquipment: [
      {
        name: 'AI-Assisted CT Perfusion & MRI Software',
        purpose: 'Identifies salvageable brain tissue within minutes of emergency arrival.',
      },
      {
        name: 'Neuro-Interventional Biplane Suites',
        purpose: 'Enables direct micro-catheter clot extraction to restore cerebral blood flow.',
      },
    ],
    relatedStorySlug: 'reclaiming-quiet-mornings-along-the-river',
  },
  {
    number: '07',
    slug: 'surgery',
    name: 'Surgery',
    shortLine: 'Minimally invasive theatres, robotic precision, and faster patient recovery.',
    description:
      'Modern surgery is quieter, smaller, and far less invasive than a decade ago. Donor support equips RUH operating theatres with optical navigation, high-definition laparoscopic towers, and next-generation surgical robotics that shorten hospital stays.',
    image: ASSETS.careSurgery,
    imageCaption: 'Minimally invasive surgical theatre environment — Representative clinical photography.',
    clinicalFocus: [
      'Robotic-assisted and minimally invasive multi-specialty surgery',
      'Hybrid operating theatres combining live imaging with surgical intervention',
      'Enhanced recovery protocols that bring patients home sooner',
    ],
    donorImpactMetric: '18,000+',
    donorImpactLabel: 'Surgical procedures performed annually across RUH operating suites',
    priorityEquipment: [
      {
        name: '4K Fluorescence Laparoscopic Towers',
        purpose: 'Provides ultra-sharp vascular depth perception through keyhole incisions.',
      },
      {
        name: 'Smart Perioperative Monitoring Suites',
        purpose: 'Integrates anaesthesia, vitals, and imaging on a unified surgical display.',
      },
    ],
    relatedStorySlug: 'precision-optics-and-the-next-generation-theatre',
  },
  {
    number: '08',
    slug: 'trauma-emergency',
    name: 'Trauma & Emergency',
    shortLine: 'Saskatchewan’s Level 1 trauma anchor when every second decides an outcome.',
    description:
      'When critical emergencies strike anywhere across central and northern Saskatchewan, ambulances and STARS air ambulances converge on Royal University Hospital. Donor support powers trauma bays, bedside ultrasound, and rapid resuscitation systems.',
    image: ASSETS.careTraumaEr,
    imageCaption: 'Level 1 trauma hospital bay and helipad at twilight — Representative architectural photography.',
    clinicalFocus: [
      'Level 1 adult trauma resuscitation and helicopter air-ambulance intake',
      'Point-of-care emergency ultrasound and rapid blood warming',
      'Integrated emergency-to-operating-room critical transfer protocols',
    ],
    donorImpactMetric: '65,000+',
    donorImpactLabel: 'Emergency department visits handled annually at RUH',
    priorityEquipment: [
      {
        name: 'Point-of-Care Handheld Trauma Ultrasound',
        purpose: 'Detects internal bleeding within seconds at the trauma stretcher.',
      },
      {
        name: 'High-Flow Rapid Fluid Infusers',
        purpose: 'Delivers warmed blood products immediately during critical resuscitation.',
      },
    ],
    relatedStorySlug: 'thirty-years-at-the-edge-of-the-operating-table',
  },
  {
    number: '09',
    slug: 'support-services',
    name: 'Support Services',
    shortLine: 'Rehabilitation, respiratory therapy, and holistic recovery beyond the ward.',
    description:
      'True healing continues long after an operating room closes. Donor funds strengthen physiotherapy studios, speech-language recovery, respiratory therapy, spiritual care, and family comfort spaces that restore dignity to every stage of recovery.',
    image: ASSETS.careSupportServices,
    imageCaption: 'Natural-light physical rehabilitation therapy studio — Representative clinical photography.',
    clinicalFocus: [
      'Post-stroke and post-trauma physical and occupational rehabilitation',
      'Respiratory therapy and cardiopulmonary recovery equipment',
      'Patient and family comfort spaces across inpatient wings',
    ],
    donorImpactMetric: '360°',
    donorImpactLabel: 'Multidisciplinary clinical and family support wrapped around every patient stay',
    priorityEquipment: [
      {
        name: 'Adaptive Gait & Balance Rehabilitation Systems',
        purpose: 'Helps neurological and trauma patients safely relearn independent movement.',
      },
      {
        name: 'Non-Invasive Ventilatory Support Units',
        purpose: 'Aids fragile respiratory recovery with greater patient comfort.',
      },
    ],
    relatedStorySlug: 'reclaiming-quiet-mornings-along-the-river',
  },
];

export type StoryCategory = 'Innovation' | 'Patient' | 'Donor' | 'Physician';

export interface EditorialStory {
  slug: string;
  issueNumber: string;
  category: StoryCategory;
  title: string;
  deck: string;
  date: string;
  readTime: string;
  image: string;
  imageCaption: string;
  pullQuote: string;
  pullQuoteAttribution: string;
  relatedAreaSlug: string;
  body: string[];
  sideNotes: { ref: string; text: string }[];
}

export const STORIES: EditorialStory[] = [
  {
    slug: 'saskatchewans-first-robotic-epilepsy-surgery',
    issueNumber: 'NO. 01',
    category: 'Innovation',
    title: "Saskatchewan's First Robotic Epilepsy Surgery",
    deck: 'How a $1.2-million community campaign brought the ROSA stereotactic surgical robot to Royal University Hospital—transforming precision neurosurgery across the province.',
    date: 'Spring 2026',
    readTime: '6 min read',
    image: ASSETS.storyRoboticEpilepsy,
    imageCaption: 'Fig. 01 — Stereotactic neurosurgical robotic positioning concept. Representative editorial visualization.',
    pullQuote:
      'What once required hours of manual frame recalibration now unfolds with sub-millimeter robotic steadiness—giving patients with drug-resistant epilepsy a real path back to ordinary life.',
    pullQuoteAttribution: 'RUH Neurosurgery & Epilepsy Care Initiative',
    relatedAreaSlug: 'neurology',
    body: [
      'For decades, patients in Saskatchewan living with severe, drug-resistant epilepsy faced an agonizing wait or long journeys out of province for complex diagnostic brain mapping. Pinpointing the exact millimeter where seizures originate requires placing fine depth electrodes through precise trajectories—a delicate procedure known as stereoelectroencephalography (SEEG).',
      'In March 2026, Royal University Hospital marked a watershed moment for Canadian prairie medicine by completing Saskatchewan’s first robotic-assisted epilepsy surgery using the ROSA stereotactic robotic system. Funded entirely through generous community philanthropy—including a landmark $700,000 lead gift from Merlis Belsher and family within a $1.2-million RUH Foundation campaign—the system acts like a high-precision GPS for neurosurgeons.',
      'Before a single incision is made, high-resolution MRI and angiographic scans are fused into a three-dimensional map of the patient’s cerebral anatomy. The robotic arm aligns automatically to each pre-planned trajectory while avoiding delicate blood vessels, allowing surgical teams to place multiple depth electrodes accurately in a fraction of traditional operative time.',
      'Shorter time under anaesthesia means gentler recovery, expanded surgical capacity for waiting patients, and an unmistakable signal to the next generation of neurosurgeons: world-leading clinical innovation belongs right here in Saskatoon.',
    ],
    sideNotes: [
      {
        ref: '01',
        text: 'Campaign Total: $1.2M raised through RUH Foundation donors, anchored by a $700,000 lead gift from Merlis Belsher and family.',
      },
      {
        ref: '02',
        text: 'Clinical Milestone: Completed March 23, 2026 at Royal University Hospital in Saskatoon, Saskatchewan.',
      },
      {
        ref: '03',
        text: 'Regional Reach: Serves adult and complex epilepsy referral patients across the entire province.',
      },
    ],
  },
  {
    slug: 'reclaiming-quiet-mornings-along-the-river',
    issueNumber: 'NO. 02',
    category: 'Patient',
    title: 'Reclaiming Quiet Mornings Along the South Saskatchewan',
    deck: 'Inside the golden-hour window of acute stroke intervention and the long, determined months of neuro-rehabilitation that follow.',
    date: 'Winter 2026',
    readTime: '5 min read',
    image: ASSETS.storyPatientResilience,
    imageCaption: 'Fig. 02 — Autumn light along the Saskatoon riverfront pathway. Representative editorial portrait.',
    pullQuote:
      'Nobody plans for a Tuesday morning to split their life into before and after. What stays with you is the calm speed of the people waiting when the ambulance doors open.',
    pullQuoteAttribution: 'Patient Recovery Reflection · RUH Acute Stroke Pathway',
    relatedAreaSlug: 'stroke',
    body: [
      'In acute neurology, clinicians repeat a stark axiom: time is brain. Every minute an artery remains blocked during an ischemic stroke, millions of neural connections hang in the balance. Across Saskatchewan’s vast geography, closing that distance demands synchronized speed from paramedics, emergency physicians, radiologists, and neuro-interventionists.',
      'At Royal University Hospital, donor-funded neuroimaging software and biplane endovascular suites compress diagnosis from hours into minutes. Within moments of arrival, perfusion imaging reveals exactly which vessels can be reopened and which regions of the brain remain viable.',
      'Yet the quietest heroism often happens weeks later inside rehabilitation studios bathed in morning light—relearning balance, cadence, and fine hand movements alongside physiotherapists and speech-language specialists. Philanthropy bridges both ends of that journey: the split-second intervention that saves a life, and the patient-centred recovery spaces that give that life back its rhythm.',
    ],
    sideNotes: [
      {
        ref: '01',
        text: 'Telestroke Network: Connects rural Saskatchewan emergency rooms directly to RUH stroke specialists.',
      },
      {
        ref: '02',
        text: 'Editorial Note: Portrait imagery represents the community spirit of recovery and does not depict a named individual patient.',
      },
    ],
  },
  {
    slug: 'why-a-prairie-family-endowed-diagnostic-discovery',
    issueNumber: 'NO. 03',
    category: 'Donor',
    title: 'Why Generations of Prairie Families Invest in Discovery',
    deck: 'Legacy philanthropy in Saskatchewan is rarely about buildings—it is about ensuring the neighbour down the road never has to leave home for extraordinary care.',
    date: 'Autumn 2025',
    readTime: '4 min read',
    image: ASSETS.storyDonorFamily,
    imageCaption: 'Fig. 03 — Multi-generational community walk overlooking the river valley. Representative editorial photography.',
    pullQuote:
      'We built our lives on this soil. Making sure Royal University Hospital has tomorrow’s diagnostics today is the most practical promise we can leave our grandchildren.',
    pullQuoteAttribution: 'RUH Foundation Legacy Circle Perspective',
    relatedAreaSlug: 'oncology',
    body: [
      'Across Saskatchewan, major breakthroughs inside Royal University Hospital share a familiar origin story: a kitchen-table conversation among family members asking how gratitude can outlive a single moment of care.',
      'Since 1983, more than $210 million has flowed through RUH Foundation—not from a single monolithic institution, but from thousands of monthly supporters, rural farm families, grateful patients, and transformational legacy estates. Together, those gifts close the gap between standard public operating budgets and the frontier equipment that defines a true academic medical centre.',
      'Legacy and endowment gifts play an irreplaceable architectural role in healthcare philanthropy. Because endowed funds generate dependable annual investment, clinical leaders can recruit sub-specialty physicians, fund multi-year oncology and genomics studies, and respond rapidly when next-generation medical technology emerges.',
    ],
    sideNotes: [
      {
        ref: '01',
        text: 'Since 1983: Over $210M invested by donors into RUH equipment, education, and clinical research.',
      },
      {
        ref: '02',
        text: 'Charitable Registration: 11927 9131 RR0001 — 100% dedicated to Royal University Hospital priorities.',
      },
    ],
  },
  {
    slug: 'thirty-years-at-the-edge-of-the-operating-table',
    issueNumber: 'NO. 04',
    category: 'Physician',
    title: 'Thirty Years at the Edge of the Operating Table',
    deck: 'A senior teaching clinician reflects on mentoring three decades of Saskatchewan surgeons—and why donor-funded tools keep academic medicine alive.',
    date: 'Autumn 2025',
    readTime: '7 min read',
    image: ASSETS.storyPhysicianPioneer,
    imageCaption: 'Fig. 04 — Senior academic clinician in hospital corridor light. Representative editorial portrait.',
    pullQuote:
      'A teaching hospital is a living chain of custody. Every instrument a donor places in our hands teaches twenty young clinicians how excellence feels.',
    pullQuoteAttribution: 'Academic Surgery & Teaching Perspective · RUH',
    relatedAreaSlug: 'research-education',
    body: [
      'Walk down the clinical corridors of Royal University Hospital at 6:30 a.m. and you feel the unmistakable cadence of a teaching hospital: residents reviewing overnight imaging, veteran nurses briefing incoming shifts, and sub-specialists preparing for cases referred from communities five hundred kilometres north.',
      'Over the past three decades, the physical footprint of surgery has shrunk dramatically while its visual clarity has multiplied. Procedures that once demanded week-long inpatient recoveries now leave incisions smaller than a postage stamp. That evolution never happens automatically—it arrives when clinicians, researchers, and community donors move in lockstep.',
      'When RUH Foundation funds a surgical fellowship, a high-definition endoscopic tower, or a clinical simulation suite, the return compounds exponentially. Trainees who master frontier medicine in Saskatoon choose to stay, build practices, and care for Saskatchewan families for the next thirty years.',
    ],
    sideNotes: [
      {
        ref: '01',
        text: 'Academic Anchor: Primary teaching partner with the University of Saskatchewan College of Medicine.',
      },
      {
        ref: '02',
        text: 'Editorial Note: Representative documentary photography illustrating academic clinical mentorship.',
      },
    ],
  },
  {
    slug: 'precision-optics-and-the-next-generation-theatre',
    issueNumber: 'NO. 05',
    category: 'Innovation',
    title: 'Precision Optics & The Next-Generation Operating Theatre',
    deck: 'Inside the micro-engineering revolution—fluorescence imaging, fiber-optic lasers, and hybrid surgical suites reshaping cardiac and surgical care.',
    date: 'Summer 2025',
    readTime: '5 min read',
    image: ASSETS.storyMedicalInnovation,
    imageCaption: 'Fig. 05 — Micro-surgical optical lenses and fiber-optic instrumentation study. Representative studio photography.',
    pullQuote:
      'Seeing two millimetres clearer inside a beating heart or fragile neural vessel changes everything about what a surgical team can safely achieve.',
    pullQuoteAttribution: 'RUH Surgical Innovation & Diagnostics Program',
    relatedAreaSlug: 'surgery',
    body: [
      'Modern medical breakthroughs are increasingly optical. By pairing near-infrared fluorescence dyes with ultra-high-definition surgical cameras, clinicians can watch blood perfusion glow in real time or trace microscopic tissue boundaries that remain invisible to the naked eye.',
      'Inside Royal University Hospital’s hybrid operating and catheterization suites, diagnostic imaging no longer lives down the hall from the surgical table—it lives directly overhead. Surgeons and interventional cardiologists can verify stent placement, valve alignment, or tumour margins mid-procedure without moving a vulnerable patient.',
      'Philanthropic investment ensures RUH stays ahead of this optical curve. Every dollar directed toward Medical Innovation unlocks faster diagnoses, gentler interventions, and fewer return visits for patients across Saskatchewan.',
    ],
    sideNotes: [
      {
        ref: '01',
        text: 'Hybrid Integration: Combines live angiographic imaging and minimally invasive surgical access in a single room.',
      },
      {
        ref: '02',
        text: 'Cross-Department Impact: Benefits Cardiology, Surgery, Neurology, and Trauma & Emergency.',
      },
    ],
  },
];

export interface GivingMethod {
  id: string;
  index: string;
  name: string;
  summary: string;
  detail: string;
  suggestedAmount: number;
  frequency: 'monthly' | 'once';
}

export const GIVING_METHODS: GivingMethod[] = [
  {
    id: 'monthly',
    index: '01',
    name: 'Monthly Giving',
    summary: 'Sustained, predictable momentum for urgent patient care priorities.',
    detail:
      'Join our community of monthly builders providing dependable year-round funding for life-saving equipment, nursing education, and clinical research.',
    suggestedAmount: 50,
    frequency: 'monthly',
  },
  {
    id: 'major',
    index: '02',
    name: 'Major Gifts',
    summary: 'Transformational capital investments that bring provincial firsts to RUH.',
    detail:
      'Partner directly with clinical chairs and foundation leadership to fund surgical robotics, imaging suites, and named innovation initiatives.',
    suggestedAmount: 10000,
    frequency: 'once',
  },
  {
    id: 'legacy',
    index: '03',
    name: 'Legacy Gifts',
    summary: 'Wills, estates, and endowments shaping Saskatchewan care for decades.',
    detail:
      'Leave a lasting imprint through a bequest, securities gift, or endowed fellowship—building permanence for future generations of patients.',
    suggestedAmount: 5000,
    frequency: 'once',
  },
  {
    id: 'tribute',
    index: '04',
    name: 'Tribute Gifts',
    summary: 'Honour a caregiver, celebrate a milestone, or remember someone deeply loved.',
    detail:
      'Recognize an RUH physician, nurse, or loved one with a personalized tribute notification while advancing patient care in their name.',
    suggestedAmount: 150,
    frequency: 'once',
  },
  {
    id: 'designated',
    index: '05',
    name: 'Designated Donations',
    summary: 'Direct 100% of your gift to the clinical department closest to your heart.',
    detail:
      'Choose any of RUH’s nine Areas of Care—from Cardiology and Neurology to Mental Health and Trauma & Emergency.',
    suggestedAmount: 250,
    frequency: 'once',
  },
];

export interface FoundationEvent {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  date: string;
  monthTag: string;
  location: string;
  category: string;
  benefitArea: string;
  ticketLabel: string;
  image: string;
  imageCaption: string;
  description: string;
  accentBg: 'cobalt' | 'lime' | 'ink';
}

export const EVENTS: FoundationEvent[] = [
  {
    id: 'greek-gourmet-feast',
    number: 'EVT. 01',
    title: 'Greek Gourmet Feast',
    subtitle: 'Hosted in partnership with Manos & Saskatoon’s culinary community',
    date: 'October 18, 2026',
    monthTag: 'OCT 18',
    location: 'Saskatoon Gallery Hall · Saskatoon, SK',
    category: 'Signature Culinary Benefit',
    benefitArea: 'Cardiology & Surgical Equipment',
    ticketLabel: '$175 per guest · Tables of 8 available',
    image: ASSETS.communityGalaFeast,
    imageCaption: 'Evening architectural long-table benefit gathering — Representative editorial photography.',
    description:
      'A beloved Saskatoon tradition bringing neighbours, physicians, and culinary artisans together around a shared table. Every seat funds high-priority diagnostic and surgical tools at Royal University Hospital.',
    accentBg: 'ink',
  },
  {
    id: 'riverfront-royal-run',
    number: 'EVT. 02',
    title: 'Riverfront Royal 10K & Walk',
    subtitle: 'Sunrise movement across Saskatoon’s South Saskatchewan bridges',
    date: 'September 13, 2026',
    monthTag: 'SEP 13',
    location: 'Meewasin Trail & University Bridge · Saskatoon, SK',
    category: 'Community Endurance Fundraiser',
    benefitArea: 'Trauma & Emergency Care',
    ticketLabel: '$45 registration · Team fundraising kits included',
    image: ASSETS.communityRiverRun,
    imageCaption: 'Morning runners crossing a Saskatoon riverfront bridge — Representative editorial photography.',
    description:
      'Runners, families, and hospital care teams gather at dawn along the river valley to raise vital funds for Saskatchewan’s Level 1 Trauma & Emergency Centre.',
    accentBg: 'lime',
  },
  {
    id: 'royal-autumn-symphony',
    number: 'EVT. 03',
    title: 'Royal Evening of Chamber Strings',
    subtitle: 'An architectural night of live classical performance for neuroscience',
    date: 'November 14, 2026',
    monthTag: 'NOV 14',
    location: 'TCU Place Studio Theatre · Saskatoon, SK',
    category: 'Arts & Philanthropy Evening',
    benefitArea: 'Neurology & Mental Health',
    ticketLabel: '$120 patron pass · Student seating $40',
    image: ASSETS.eventRoyalConcert,
    imageCaption: 'Chamber strings illuminated in minimalist concert lighting — Representative editorial photography.',
    description:
      'A stark, intimate evening of contemporary chamber music celebrating the intersection of human creativity, brain health, and transformative neurological research.',
    accentBg: 'cobalt',
  },
];

export const ABOUT_TIMELINE = [
  {
    year: '1983',
    title: 'Foundation Established',
    summary:
      'Community leaders and physicians incorporate Royal University Hospital Foundation in Saskatoon to mobilize private philanthropy for Saskatchewan’s teaching hospital.',
  },
  {
    year: '1998',
    title: 'Diagnostic Imaging Frontier',
    summary:
      'Donors unite to introduce next-generation MRI and cardiac diagnostics, dramatically reducing out-of-province travel for critical scans.',
  },
  {
    year: '2012',
    title: 'Trauma & Stroke Acceleration',
    summary:
      'Major capital investments expand acute stroke intervention, emergency resuscitation bays, and provincial air-ambulance trauma readiness.',
  },
  {
    year: '2021',
    title: 'Crossing $180M in Cumulative Impact',
    summary:
      'Decades of community generosity strengthen intensive care, mental health sanctuaries, surgical towers, and University of Saskatchewan medical fellowships.',
  },
  {
    year: '2026',
    title: '$210M+ & Saskatchewan’s First Robotic Epilepsy Surgery',
    summary:
      'Following a $1.2M donor campaign anchored by Merlis Belsher and family, RUH completes the province’s first stereotactic robotic epilepsy procedure.',
  },
];

export const IMPACT_ALLOCATIONS = [
  { area: 'Surgical & Interventional Technology', share: 34, amountMillions: 71.4, highlight: 'ROSA robotics, hybrid ORs, 4K laparoscopy' },
  { area: 'Diagnostic Imaging & Acute Stroke', share: 24, amountMillions: 50.4, highlight: '3T MRI suites, biplane angiography, AI perfusion' },
  { area: 'Clinical Research & Fellowships', share: 19, amountMillions: 39.9, highlight: '1,200+ trainees & translational seed grants' },
  { area: 'Patient Care Spaces & Mental Health', share: 14, amountMillions: 29.4, highlight: 'Sanctuary wards, rehabilitation studios, family rooms' },
  { area: 'Trauma & Emergency Readiness', share: 9, amountMillions: 18.9, highlight: 'Point-of-care ultrasound, rapid resuscitation bays' },
];

export const DECADE_GROWTH = [
  { label: '1983–1992', cumulative: 18 },
  { label: '1993–2002', cumulative: 54 },
  { label: '2003–2012', cumulative: 112 },
  { label: '2013–2020', cumulative: 168 },
  { label: '2021–2026', cumulative: 210 },
];

export const CONTACT_INFO = {
  organization: 'Royal University Hospital Foundation',
  addressLine1: '103 Hospital Drive (Main Mall)',
  addressLine2: 'Saskatoon, SK S7N 0W8, Canada',
  phone: '1.306.655.1984',
  email: 'info@ruhf.org',
  hours: 'Monday – Friday · 8:00 AM – 4:30 PM CST',
  charitableNumber: '11927 9131 RR0001',
  coordinates: '52.1324° N, 106.6406° W',
};

export interface CareerOpening {
  id: string;
  number: string;
  title: string;
  department: 'Philanthropy' | 'Operations' | 'Communications';
  type: string;
  location: string;
  summary: string;
  responsibilities: string[];
}

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: 'senior-philanthropy-officer',
    number: '01',
    title: 'Senior Philanthropy Officer — Major & Legacy Gifts',
    department: 'Philanthropy',
    type: 'Full-Time · Permanent',
    location: 'Saskatoon, SK · Main Mall Office',
    summary:
      'Partner with visionary donors, families, and clinical chairs to structure transformational gifts supporting Royal University Hospital priority campaigns.',
    responsibilities: [
      'Manage a dedicated portfolio of major gift and planned legacy donors across Saskatchewan.',
      'Collaborate with medical leadership in Cardiology, Neurology, and Trauma to frame funding cases.',
      'Lead bespoke stewardship reporting and donor recognition experiences.',
    ],
  },
  {
    id: 'annual-giving-specialist',
    number: '02',
    title: 'Annual Giving & Community Campaigns Specialist',
    department: 'Philanthropy',
    type: 'Full-Time · Permanent',
    location: 'Saskatoon, SK · Hybrid',
    summary:
      'Design and execute multi-channel donor appeals, grateful patient tributes, and community fundraising partnerships across the province.',
    responsibilities: [
      'Grow monthly donor retention and seasonal hospital giving campaigns.',
      'Support community organizers hosting runs, galas, and workplace drives.',
      'Analyze campaign conversion metrics and donor journey milestones.',
    ],
  },
  {
    id: 'editorial-communications-lead',
    number: '03',
    title: 'Editorial & Impact Communications Strategist',
    department: 'Communications',
    type: 'Full-Time · Permanent',
    location: 'Saskatoon, SK · Main Mall Office',
    summary:
      'Translate complex clinical breakthroughs and patient resilience stories into compelling editorial journalism, impact reports, and digital campaigns.',
    responsibilities: [
      'Interview physicians, clinician-scientists, and grateful patients for Foundation publications.',
      'Produce annual donor impact ledgers and campaign launch storytelling.',
      'Maintain cohesive visual and editorial standards across print and web.',
    ],
  },
  {
    id: 'donor-database-operations-coordinator',
    number: '04',
    title: 'Donor Systems & Gift Administration Coordinator',
    department: 'Operations',
    type: 'Full-Time · Permanent',
    location: 'Saskatoon, SK · Main Mall Office',
    summary:
      'Ensure precision gift processing, CRA charitable tax receipting, and financial reconciliation across all Foundation endowments and funds.',
    responsibilities: [
      'Oversee daily gift entry, tribute acknowledgments, and audit-ready CRM hygiene.',
      'Coordinate monthly donor pledges and corporate matching disbursements.',
      'Support Finance & Audit Committee reporting with transparent fund tracking.',
    ],
  },
];
