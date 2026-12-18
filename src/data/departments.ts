const fmcemail= 'info@fmcasaba.org';
const email= 'info@fmcasaba.org';

import defaultprofile from '../assets/images/profile.jpg';
import itTeamPhoto from '../assets/images/it_team.jpg';
import pubTeamPhoto from '../assets/images/pubTeamPhoto.jpg';
import nursTeamPhoto from '../assets/images/nursTeamPhoto.jpg';
import pharmTeamPhoto from '../assets/images/pharmTeamPhoto.jpg';
import anaTeamPhoto from '../assets/images/anaTeamPhoto.jpg';
import famTeamPhoto from '../assets/images/famTeamPhoto.jpg';
import intTeamPhoto from '../assets/images/intTeamPhoto.jpg';
import paedTeamPhoto from '../assets/images/paedTeamPhoto.jpg';
import nhiaTeamPhoto from '../assets/images/nhiaTeamPhoto.jpg';
import socTeamPhoto from '../assets/images/socTeamPhoto.jpg';
import orthoTeamPhoto from '../assets/images/orthoTeamPhoto.jpg';
import labTeamPhoto from '../assets/images/labTeamPhoto.jpg';
import finTeamPhoto from '../assets/images/finanaceTEAMPHOTO.jpeg';
import aePortrait from '../assets/images/A&E.jpg';
import cdcrPortrait from '../assets/images/CDC.jpg';
import anaPortrait from '../assets/images/Screenshot (16).png'
import denPortrait from '../assets/images/HOD dentistry.jpg';
import financePortrait from '../assets/images/DIRECTOR_financr.jpeg';
import heamPortrait from  '../assets/images/HOD haematology.jpg'
import recPortrait from '../assets/images/HOD_health_records.jpg'
import intPortrait from '../assets/images/HOD_internal_medicine.jpg'
import labPortrait from '../assets/images/HOD_medical_laboratory.png'
import microPortrait from '../assets/images/HOD_microbiology.jpg'
import opthaPortrait from '../assets/images/HOD_opthamology.jpg'
import orthoPortrait from '../assets/images/HOD_orthopedics.jpg'
import paedPortrait from '../assets/images/HOD_paediatrics.jpg'
import pathPortrait from '../assets/images/HOD_pathology.jpg'
import physioPortrait from '../assets/images/profile.jpg'
import pubPortrait from '../assets/images/HOD_public_health.jpg'
import radPortrait from '../assets/images/HOD_opthamology.jpg'
import surgPortrait from '../assets/images/HOD_surgery.jpg'
import famPortrait from '../assets/images/HOD_family_medicine.jpg'
import ictPortrait from '../assets/images/hod_ict.jpg'
import intaudPortrait from '../assets/images/HOD_opthamology.jpg'
import nhiaPortrait from '../assets/images/HOD_nhia.jpg'
import nursPortrait from '../assets/images/HOD_nursing.jpg'
import pharmPortrait from '../assets/images/HOD_pharmacy.jpg'
import seviPortrait from '../assets/images/HOD_social_welfare.jpg'
import audPortrait from '../assets/images/HOD_internal_audit.jpg'
import socialPortrait from '../assets/images/HOD_social_welfare.jpg'
import storePortrait from '../assets/images/HOD_stores.jpg'
import defaultTeamPhoto from '../assets/images/group_img.jpg'

export interface DepartmentService {
  title: string;
  description: string;
}

export interface Department {
  id: string;
  name: string;
  category: string;
  head: string;
  title: string;
}

export interface DepartmentContent {
  overview: string;
  introduction: string;
  vision: string;
  contactEmail: string;
  portrait: string;
  teamImage: string;
  services: DepartmentService[];
  stats: { value: string; label: string; accent?: boolean }[];
  clinicDays?: string;
}

export const DEPARTMENTS: Department[] = [
  { id: 'accident-emergency', name: 'Accident and Emergency', category: 'Emergency and acute care', head: 'Dr Chukwuemeka I. Chibuzo', title:'HOD Accident and Emergency | Consultant Orthopedic and Traumatology Surgeon' },
  { id: 'cdcr', name: 'Centre for Disease Control and Research (CDCR)', category: 'Disease control and research', head: 'Dr. Ugoeze Francis', title:'Director, CDCR' },
  { id: 'anaesthesia-intensive-care', name: 'Department of Anaesthesia and Intensive Care', category: 'Perioperative and critical care', head: 'Dr Onosolease Innocent Oyerior', title: '' },
  { id: 'dentistry', name: 'Department of Dentistry', category: 'Dental and oral health', head: 'Dr EMUALOSI PEDRO OSEGI', title: 'HEAD, DENTISTRY DEPT CONSULTANT, ORAL AND MAXILLOFACIAL SURGEON' },
  { id: 'finance-accounts', name: 'Department of Finance and Accounts', category: 'Financial management and revenue assurance', head: 'Mrs. Ndibe Rosemary Essogbuzie', title: 'Director of Finance & Accounts' },
  { id: 'haematology', name: 'Department of Haematology', category: 'Blood disorders and laboratory medicine', head: 'Dr. Charles E. Origbo (FMCPath)', title:'' },
  { id: 'health-records', name: 'Department of Health Records and Information Management', category: 'Health records and information management', head: 'Egli, Paul O. (RHRM)', title:'AD/HOD: Health Records & Information Mgt.' },
  { id: 'internal-medicine', name: 'Department of Internal Medicine', category: 'Adult medical care', head: 'Dr Kingsley Ehis Okocha', title: '' },
  { id: 'medical-laboratory-services', name: 'Medical Laboratory Services Department', category: 'Medical laboratory and diagnostic services', head: 'Mrs Mfonobong Edward Effiong', title: 'Deputy Director' },
  { id: 'medical-microbiology-parasitology', name: 'Medical Microbiology and Parasitology Department', category: 'Diagnostic laboratory services', head: 'Dr Olabisi Olatunde Felix', title: '' },
  { id: 'ophthalmology', name: 'Department of Ophthalmology', category: 'Eye care and vision services', head: 'Dr Akinyemi Adedeji', title:'HOD Ophthalmology' },
  { id: 'orthopaedics', name: 'Department of Orthopaedics', category: 'Orthopaedic and trauma care', head: 'Dr Chukwuemeka I Chibuzo', title: 'HOD Orthopedics' },
  { id: 'paediatrics', name: 'Department of Paediatrics', category: 'Child and adolescent health', head: 'Dr Ezinne Onyeka-Okite', title: 'HOD' },
  { id: 'pathology', name: 'Department of Pathology', category: 'Diagnostic laboratory services', head: 'Dr. Chukwuemeka Okoye', title:'' },
  { id: 'physiotherapy', name: 'Department of Physiotherapy', category: 'Rehabilitation and physical therapy', head: 'Dr Utomi', title:'' },
  { id: 'public-health', name: 'Department of Public Health', category: 'Population and preventive health', head: 'Dr Eghosa Omoruyi Eke', title: 'Consultant Public Health Physician' },
  { id: 'radiology', name: 'Department of Radiology', category: 'Diagnostic imaging', head: 'Dr Joseph Agabi', title: 'HOD Radioogy' },
  { id: 'surgery', name: 'Department of Surgery', category: 'Surgical care and procedures', head: 'Dr Fred Sunday Ige-Orhionkpaibima', title: '' },
  { id: 'family-medicine', name: 'Family Medicine Department', category: 'Comprehensive primary care', head: 'Dr Joseph Chukwunonso Okwuosa', title: 'MBBS, FMC (FM)' },
  { id: 'information-technology', name: 'Information Technology Department', category: 'Digital infrastructure and data systems', head: 'Benjamin Yakubu', title:'Head of Department, IT' },
  { id: 'internal-audit', name: 'Internal Audit Department', category: 'Governance and assurance', head: 'Mrs Rosemary Ofodile', title:'' },
  { id: 'nhia-unit', name: 'National Health Insurance Authority (NHIA) Unit', category: 'Health insurance and universal health coverage', head: 'Dr Geraldine Uzoma', title: 'Consultant Family Physician' },
  { id: 'nursing-services', name: 'Nursing Services Department', category: 'Patient care and nursing services', head: 'Mrs Agatha Ifeoma Moseri', title: 'DDNS(HNS)' },
  { id: 'pharmacy', name: 'Pharmacy Department', category: 'Medicines and pharmaceutical care', head: 'Dr Chris Ujomu', title: '' },
  { id: 'servicom', name: 'SERVICOM in FMC Asaba', category: 'Service quality and citizen relations', head: 'SERVICOM Nodal Officer', title:'' },
  { id: 'social-welfare', name: 'Medical Social Welfare Department', category: 'Patient support and social care', head: 'Mr Henry Ngozichukwuka Okonkwo', title: 'Deputy Director' },
  { id: 'stores-supplies', name: 'Stores and Supplies', category: 'Procurement and hospital logistics', head: 'Mr Olorunfunmi Ajesi', title:'Chief Store Officer, Head of Department' },
];

export const DEFAULT_DEPARTMENT = DEPARTMENTS.find(
  (department) => department.id === 'information-technology',
) ?? DEPARTMENTS[0];

/**
 * Independent content definition for every department in FMC Asaba.
 * Each department is an autonomous object with tailored overviews, services, contacts, and metrics.
 */
export const DEPARTMENT_CONTENT: Record<string, DepartmentContent> = {
 'accident-emergency': {
  overview: 'The Accident and Emergency is the heart and gate way into our hospital for infectious and non-infectious diseases. Accident and Emergency is the first point of contact for all external patients referred or admitted into the hospital. We have both the adult and pediatric wings in the same magnificent structure.',
  introduction: 'We are saddled with the responsibility of receiving, sorting(triaging), resuscitation and stabilization of all trauma and medical emergency patients. We have state of the art ambulance services, paramedics, well trained trauma nurses, orthopedic plaster technicians and doctors which form a team. We have a purpose-built functional unit with a dedicated pharmacy, laboratory, radiology unit and theatre which helps improve our efficiency in service delivery. We take pride in our unique role, staff support system and flexible service delivery.',
  vision: 'To provide gold-standard emergency and critical resuscitation services with minimal door-to-treatment intervals, compassionate care, and zero tolerance for preventable emergency delays.',
  contactEmail: fmcemail,
  portrait: aePortrait,
  teamImage: defaultTeamPhoto,
  services: [],
  stats: [
    { value: '24/7', label: 'Emergency Coverage' },
    { value: '< 10m', label: 'Triage Response', accent: true },
  ],
},

'cdcr': {
  overview: 'The Centre for Disease Control and Research (CDCR) at FMC Asaba is a specialized facility leading regional disease surveillance, outbreak containment, diagnostic testing, and clinical epidemiology.',
  introduction: 'CDCR partners with national and international health agencies to monitor infectious disease trends, run molecular diagnostics, and train healthcare workers in epidemic preparedness.',
  vision: 'To remain a leading sentinel hub for biomedical research, infectious disease vigilance, and evidence-based outbreak control in the South-South and across Nigeria.',
  contactEmail: 'cdcr@fmcasaba.org',
  portrait: cdcrPortrait,
  teamImage: defaultTeamPhoto,
  services: [
    { title: 'Infectious Disease Surveillance', description: 'Active tracking, data reporting, and epidemiological mapping of emerging communicable pathogens.' },
    { title: 'Molecular & PCR Diagnostics', description: 'High-precision viral and bacterial identification in accredited biosafety laboratories.' },
    { title: 'Epidemic Outbreak Response', description: 'Rapid deployment teams mobilized for community and hospital infectious containment.' },
    { title: 'Clinical Research & Field Trials', description: 'Bio-statistical investigations and translational studies in regional public health challenges.' },
    { title: 'Infection Prevention & Control (IPC)', description: 'Hospital-wide sterilization oversight, hand hygiene compliance audits, and biohazard controls.' },
  ],
  stats: [
    { value: 'Level 3', label: 'Biosafety Protocols' },
    { value: '100%', label: 'Active Surveillance', accent: true },
  ],
},

 'anaesthesia-intensive-care': {
  overview: 'The department was created in 2008 with Dr. Omo Ekeneam as the pioneer Head of Department. Other consultants that have served as heads, and thus contributed significantly to the growth and development of the department include Dr Omoifo Casmir, Dr Braimoh Francis, Dr Longway Fidelis, Dr Onyeoji Chinedu and Dr Oyewale Olayinka.\n\nThe department currently has 8 full time consultants, 1 visiting Professor of Anaesthesia, 10 senior registrars, 14 junior registrars, 9 nurse anaesthetists and 15 anaesthetic technicians.\n\nThe department provides anaesthesia and critical care services, and engages in research, teaching and training of resident doctors and other health workers.',
  introduction: 'The department, as created in the year 2008, is involved in the day to day provision of anaesthesia for all surgeries performed in the hospital.\n\nIt is also in charge of the Intensive Care Unit where critically ill patients with single or multiple organ dysfunction and failure are monitored, treated and cared for.\n\nResuscitative, sedative and pain management are as well provided to other departments and units in the hospital.',
  vision: 'To provide efficient, safe and prompt anaesthesia services, adequate pain relief services and high standard critical care and resuscitative services to our clients and patients.',
  contactEmail: 'lordoyerior2013@gmail.com',
  portrait: anaPortrait,
  teamImage: anaTeamPhoto,
  services: [],
  stats: [
    { value: '8', label: 'Full-Time Consultants' },
    { value: '2008', label: 'Year Created', accent: true },
  ],
},

'dentistry': {
  overview: 'The Department of Dentistry provides comprehensive oral and maxillofacial healthcare, preventive dental therapies, corrective orthodontics, and reconstructive facial-dental surgical procedures.',
  introduction: 'Equipped with modern dental operatories and digital oral radiology, the dental team caters to adults and children seeking routine hygiene, cosmetic dentistry, or complex oral surgery.',
  vision: 'To champion oral health literacy and provide painless, state-of-the-art dental and maxillofacial treatments that restore function, confidence, and smiles.',
  contactEmail: 'dentistry@fmcasaba.org',
  portrait: denPortrait,
  teamImage: defaultTeamPhoto,
  services: [
    { title: 'Oral & Maxillofacial Surgery', description: 'Surgical management of facial trauma, jaw tumors, impacted wisdom teeth, and facial reconstructions.' },
    { title: 'Conservative & Restorative Dentistry', description: 'Tooth-colored composite fillings, root canal endodontics, aesthetic crowns, and bridgework.' },
    { title: 'Preventive Dentistry & Periodontics', description: 'Ultrasonic scaling and polishing, periodontal disease treatment, and preventive oral education.' },
    { title: 'Orthodontic Correction', description: 'Correction of malocclusions and irregular teeth alignments using modern braces and retainers.' },
    { title: 'Paediatric Dental Services', description: 'Child-friendly dental care, preventive fissure sealants, and early dental development monitoring.' },
  ],
  stats: [
    { value: '5+', label: 'Specialist Operatories' },
    { value: '100%', label: 'Sterilization Standards', accent: true },
  ],
},

'finance-accounts': {
  overview: 'The Finance and Accounts Department is the strategic lifeblood of FMC Asaba’s operational ecosystem. Far beyond traditional accounting, the department acts as a visionary growth engine—orchestrating precision budget preparation and rigorous budgetary control, conducting deep financial analysis, maximizing revenue collections, and pioneering innovative strategies to expand the hospital\'s revenue base.\n\nThrough flawless financial reporting, airtight internal controls, and proactive asset monitoring and evaluation, the department ensures that every resource is optimized to support world-class patient care.',
  introduction: 'At the helm of this dynamic department stands Mrs. Ndibe Rosemary Essogbuzie, a visionary Director of Finance & Accounts whose leadership transforms financial administration into a catalyst for institutional growth. With a steadfast commitment to excellence, transparency, and operational brilliance, Mrs. Essogbuzie champions a culture of continuous staff development, mentorship, and professional empowerment—ensuring every team member is equipped to reach their highest potential.\n\nOperating with a lean, highly skilled, and collaborative leadership structure, the DFA is supported by:\n- 3 Deputy Directors of Finance & Accounts (DDFAs)\n- 2 Assistant Directors of Finance & Accounts (ADFAs)\n- 10 Chief Accountants (CAs)\n- A dedicated cadre of finance professionals\n\nThe department delivers its mandate through four specialized, high-performing units:',
  vision: 'To serve as the vibrant financial heartbeat of FMC Asaba, driving the mandate of qualitative, affordable, acceptable, and prompt healthcare services while securing robust funding for transformative training and research.\n\nUnder Mrs. Essogbuzie’s visionary stewardship, the Finance and Accounts Department is redefining what a support department can achieve. By combining fiscal rigor with an optimistic, growth-oriented mindset, the department does not merely manage funds—it actively builds the financial foundation that enables FMC Asaba to deliver compassionate, prompt, and cutting-edge medical care, while continuously investing in the future of medical training and research.',
  contactEmail: 'finance@fmcasaba.org',
  portrait: financePortrait,
  teamImage: finTeamPhoto,
  services: [
    { title: 'Revenue and Grants Unit', description: 'Optimizing cash flows and aggressively seeking sustainable funding opportunities.' },
    { title: 'Fiscal and Financial Reporting Unit', description: 'Ensuring absolute transparency, compliance, and real-time financial visibility.' },
    { title: 'Budget and Budgetary Control Unit', description: 'Exercising rigorous fiscal discipline to align spending with strategic institutional priorities.' },
    { title: 'Expenditure Unit', description: 'Managing capital allocation with speed, accountability, and precision.' },
  ],
  stats: [
    { value: '4', label: 'Specialized Units' },
    { value: '10', label: 'Chief Accountants', accent: true },
  ],
},

'haematology': {
  overview: 'The Department of Haematology and Blood Transfusion delivers clinical diagnosis and management of blood disorders, hemoglobinopathies, coagulopathies, and operates the hospital blood banking facility.',
  introduction: 'Working in close synergy with clinical units and laboratory medicine, haematology manages patients with sickle cell anaemia, leukaemia, and ensures safe voluntary blood donations.',
  vision: 'To be a centre of clinical excellence in non-malignant and malignant haematology, with reliable blood banking services and dedicated sickle cell comprehensive management.',
  contactEmail: 'haematology@fmcasaba.org',
  portrait: heamPortrait,
  teamImage: defaultTeamPhoto,
  services: [
    { title: 'Comprehensive Sickle Cell Care', description: 'Specialized adult and paediatric hemoglobinopathy clinics with proactive pain crisis prevention.' },
    { title: 'Blood Bank & Component Therapy', description: 'Voluntary donor screening, whole blood, packed red cells, fresh frozen plasma, and platelets.' },
    { title: 'Haematologic Oncology', description: 'Evaluation and therapeutic protocols for leukaemias, lymphomas, and multiple myeloma.' },
    { title: 'Coagulation & Thrombosis Clinic', description: 'Investigation of bleeding tendencies, hemophilia care, and deep vein thrombosis monitoring.' },
    { title: 'Bone Marrow Biopsy & Cytology', description: 'Diagnostic marrow aspiration and trephine biopsy analysis for complex hematologic conditions.' },
  ],
  stats: [
    { value: '100%', label: 'Screened Blood Supply' },
    { value: '24/7', label: 'Transfusion Ready', accent: true },
  ],
},

'health-records': {
  overview: 'The Department of Health Records and Information Management coordinates the collection, storage, confidentiality, statistical collation, and retrieval of all patient health information at FMC Asaba.',
  introduction: 'The department oversees electronic and hybrid medical records systems, ICD-10 medical coding, national health data reporting, and seamless patient registration across all clinics.',
  vision: 'To maintain an impregnable, digitized, patient-centric health information repository that ensures clinical continuity, absolute privacy, and robust epidemiological reporting.',
  contactEmail: 'healthrecords@fmcasaba.org',
  portrait: recPortrait,
  teamImage: defaultTeamPhoto,
  services: [
    { title: 'Central Patient Registration', description: 'Creation, indexing, and management of permanent electronic hospital medical record files.' },
    { title: 'Electronic Health Records (EHR) Support', description: 'Maintenance and smooth clinical access for electronic patient medical histories and case notes.' },
    { title: 'Clinical Coding & Disease Classification', description: 'Standardized disease and procedural coding according to the International Classification of Diseases (ICD-10).' },
    { title: 'Medical Statistics & Analytics', description: 'Monthly collation and publication of institutional morbidity, mortality, and clinical workload data.' },
    { title: 'Medicolegal Records Archiving', description: 'Confidential handling of insurance requests, medical reports, and legal documentation.' },
  ],
  stats: [
    { value: '100%', label: 'Confidentiality Compliance' },
    { value: '24/7', label: 'Record Accessibility', accent: true },
  ],
},

 'internal-medicine': {
  overview: 'Department of Internal Medicine federal medical center Asaba our watch word is prompt and excellent medical care by specialized expert that provides the best\npossible care giving the available resources.',
  introduction: 'Department of Internal Medicine comprises of 9units and each of these units are headed by consultants and other doctors including senior registrars, registrars and house officer.\nServices we offer include consultancy, specialized diagnostic investigations, admissions of patients in the ward and training of residents.',
  vision: 'Our vision is to improve patients care following international best standards and training and retraining of resident doctors',
  contactEmail: 'dadaehiskingsley@gmail.com',
  portrait: intPortrait,
  teamImage: intTeamPhoto,
  services: [],
  stats: [
    { value: '9', label: 'Units' },
    { value: '9am-4pm', label: 'Weekday Clinics', accent: true },
  ],
  clinicDays: 'Clinics usually Mondays to Fridays, 9am to 4pm, including call duty from Mondays to Sundays',
},

'ophthalmology': {
  overview: 'The Department of Ophthalmology is dedicated to the preservation and restoration of vision, offering medical, surgical, and optical interventions for anterior and posterior eye segment conditions.',
  introduction: 'Equipped with operating microscopes, phacoemulsification technology, optical coherence tomography (OCT), and refractor units, our eye care specialists treat cataracts, glaucoma, and retina disorders.',
  vision: 'To eliminate preventable blindness, advance accessible tertiary eye care, and champion community vision outreach across Delta State.',
  contactEmail: 'ophthalmology@fmcasaba.org',
  portrait: opthaPortrait,
  teamImage: defaultTeamPhoto,
  services: [
    { title: 'Micro-Surgical Cataract Surgery', description: 'Small-incision cataract surgery (SICS) and phacoemulsification with intraocular lens implantation.' },
    { title: 'Glaucoma Screening & Management', description: 'Applanation tonometry, visual field analysis, medical treatment, and surgical trabeculectomy.' },
    { title: 'Cornea & Ocular Surface Care', description: 'Treatment of severe corneal ulcers, ocular surface trauma, and pterygium excision.' },
    { title: 'Optometry & Low Vision Clinic', description: 'Computerized refractions, prescription spectacle dispensing, and low-vision aids.' },
    { title: 'Paediatric Eye Care', description: 'Screening for refractive errors, childhood cataract, and amblyopia therapy in young children.' },
  ],
  stats: [
    { value: '100%', label: 'Sight Restoration Focus' },
    { value: 'Daily', label: 'Eye Clinics & Surgeries', accent: true },
  ],
},

 'paediatrics': {
  overview: 'Department of Paediatrics comprises of different wards which are\n 1. Children Emergency Room (CHER)\n2. Neonatal Unit\n3. Children Outpatient Department( CHOP).\n4. Children Ward One ( for children above 5 years)\n5. Children Ward Two ( for children below 5 years).\nPresently we have 13 consultants and one  is on part time basis\nwe have 15 Senior registrars and 10 Junior Residents.\nOther doctors come to our unit for outside postings and we always have House officers rotating in our department on quarterly basis.\nWe have about 92 nurses. We have other staff like potters, secretaries. etc',
  introduction: 'We provide comprehensive, compassionate care for newborns, infants, children and adolescents, covering neonatology, general Paediatrics, emergency care, nutrition, and subspecialties. Our team of dedicated consultants, residents, nurses and allied staff work together to ensure every child receives safe, evidence-based and family-centered care. Beyond clinical service, we are passionate about training the next generation of paediatricians, advancing research, and engaging our community for healthier children. At FMC Asaba Paediatrics, every child matters, and every life counts.',
  vision: 'To provide excellent, compassionate, evidence-based care so every child in Asaba thrives and lives fully.',
  contactEmail: 'ezinneonyekaokite@fmc.asaba.org',
  portrait: paedPortrait,
  teamImage: paedTeamPhoto,
  services: [],
  stats: [
    { value: '13', label: 'Consultants' },
    { value: '~92', label: 'Nurses', accent: true },
  ],
  clinicDays: 'Monday: 8:00am Neonatology; 12 noon Nephrology\nTuesday: 8:00am Neurology\nWednesday: 8:00am Infectious Disease and Haematoncology\nThursday: 8:00am Endocrionology/Gastroenterology; 12:00 noon Cardiorespiratory\nFriday: 8:00am Neonatology',
},

'pathology': {
  overview: 'The Department of Pathology is the analytical engine of diagnostic medicine at FMC Asaba, comprising Histopathology, Chemical Pathology, and Medical Microbiology.',
  introduction: 'Pathology analyzes tissue biopsies, bodily fluids, and microbiological specimens to furnish clinicians with accurate, rapid, and definitive diagnostic reports that guide treatments.',
  vision: 'To be an internationally accredited diagnostic laboratory known for clinical precision, quality-assured turnaround times, and biomedical training.',
  contactEmail: 'pathology@fmcasaba.org',
  portrait: pathPortrait,
  teamImage: defaultTeamPhoto,
  services: [
    { title: 'Histopathology & Cytopathology', description: 'Surgical tissue biopsy analysis, FNAC, cancer grading, and diagnostic Pap smear screenings.' },
    { title: 'Clinical Chemistry & Toxicology', description: 'Automated electrolyte panels, organ function profiles, cardiac markers, and hormone assays.' },
    { title: 'Medical Microbiology & Parasitology', description: 'Bacterial culture, antimicrobial sensitivity testing, fungal and parasite microscopy.' },
    { title: 'Immunohistochemistry & Tumor Markers', description: 'Specialized molecular staining for accurate oncological staging and targeted cancer therapy.' },
    { title: 'Post-Mortem Pathology', description: 'Forensic investigations, diagnostic autopsies, and clinical mortality audits.' },
  ],
  stats: [
    { value: '100%', label: 'Quality Assured' },
    { value: '24/7', label: 'Urgent Lab Diagnostics', accent: true },
  ],
},

'physiotherapy': {
  overview: 'The Department of Physiotherapy delivers evidence-based physical rehabilitation to restore mobility, alleviate acute and chronic pain, and maximize functional independence after illness or injury.',
  introduction: 'Working with neurology, orthopaedics, paediatrics, and intensive care, our licensed physiotherapists employ manual therapy, electrotherapy, and targeted exercise regimens in modern gymnasiums.',
  vision: 'To empower patients to regain optimal functional capacity and physical dignity through skilled rehabilitation and compassionate therapeutic partnerships.',
  contactEmail: 'physiotherapy@fmcasaba.org',
  portrait: physioPortrait,
  teamImage: defaultTeamPhoto,
  services: [
    { title: 'Orthopaedic & Musculoskeletal Rehab', description: 'Post-fracture recovery, spinal rehabilitation, arthritis care, and joint replacement therapy.' },
    { title: 'Neuro-Rehabilitation Unit', description: 'Specialized stroke recovery, traumatic brain injury therapy, and nerve palsy rehabilitation.' },
    { title: 'Cardiopulmonary Physiotherapy', description: 'Chest airway clearance, ventilator weaning support, and cardiovascular fitness conditioning.' },
    { title: 'Paediatric Physical Therapy', description: 'Early motor milestone stimulation for cerebral palsy, Erb\'s palsy, and developmental delays.' },
    { title: 'Sports Injury & Ergonomics', description: 'Rehabilitation of ligamentous tears, athletic muscle strains, and workplace ergonomic consulting.' },
  ],
  stats: [
    { value: '100%', label: 'Personalized Plans' },
    { value: '5+', label: 'Rehab Specialties', accent: true },
  ],
},

 'public-health': {
  overview: 'The department of public health of the hospital is involved in public health activities which encompasses all its subspecialties including but not limited to activities such as HIV, STI, Tuberculosis, Viral hemorrhagic fevers, Occupational health, Immunization of children, and Residency training of Doctors',
  introduction: 'The department of public health is involved with the prevention and control of infectious and non infectious diseases in the primary, secondary, and tertiary hospitals through the use of a two way referral. There is also a collaborative effort with the community for their full participation in their health care.',
  vision: 'Effective coordination of the various service points in the Department.\nStrengthening of the community health centers.\nEffective operations of the Public Health Pathology laboratory.\nSeeking of accreditation of the National Postgraduate Medical College faculty of Public Health.',
  contactEmail: 'muscularis2017@gmail.com',
  portrait: pubPortrait,
  teamImage: pubTeamPhoto,
  services: [],
  stats: [
    { value: '2-Way', label: 'Referral System' },
    { value: 'Residency', label: 'Training of Doctors', accent: true },
  ],
},

 'radiology': {
  overview: 'The Department of Radiology is a core clinical support department providing comprehensive diagnostic imaging and image-guided interventional services.\n\nWe combine advanced imaging technology with expert clinical interpretation to deliver accurate, timely and patient-centered care. The department operates 24 hours a day, supporting emergency, inpatient, and outpatient services.\n\nOur service scope covers:\n- General Radiography\n- Ultrasonography & Doppler Studies\n- Computed Tomography (CT)\n- Mammography\n- Interventional Radiology Procedures\n\nWith a commitment to radiation safety, quality assurance, and continuous professional development, we ensure every image leads to a better clinical decision.',
  introduction: 'Welcome to the Department of Radiology.\n\nWe are a team of Consultant Radiologists, Radiographers, Medical Physicists and Support Staff dedicated to excellence in medical imaging.\n\nAs the "Eye of Medicine," we work in close collaboration with all clinical departments to confirm diagnoses, guide treatment plans, and monitor response to therapy.\n\nOur department is built on three pillars:\nAccuracy: Compassion : Technology.\n\nWe invest not just in machines, but in people — ensuring our staff are continuously trained in the latest imaging protocols, patient safety, and empathetic patient care. Patient comfort, dignity, and clear communication remain at the heart of our practice.',
  vision: 'To be a leading center of excellence in diagnostic and interventional radiology — recognized regionally for clinical accuracy, technological innovation, and patient-centered care.',
  contactEmail: 'triumphantjossy@yahoo.com',
  portrait: defaultprofile,
  teamImage: defaultTeamPhoto,
  services: [],
  stats: [
    { value: '5', label: 'Imaging Service Lines' },
    { value: '24/7', label: 'Diagnostic Imaging', accent: true },
  ],
  clinicDays: 'Monday - Sunday (24 hour service)',
},

 'surgery': {
  overview: 'The Department of Surgery, Federal Medical Centre Asaba is a multispecialist department consisting of seasoned surgeons and residents in training working together to deliver world class surgical care to our patients across surgical specialties. Specialties in the Department include Cardiothoracic Surgery, General Surgery/Surgical oncology, Neurosurgery, Paediatric Surgery, Plastic Surgery, and Urology. Our team of dedicated and well trained surgeons work 24/7 with other health professionals in the hospital to deliver surgical care to patients in the emergency room, surgical outpatients clinic, operating theatre, surgical wards and intensive care unit.',
  introduction: 'Staffed by seasoned consultant surgeons, surgical residents, and scrub nurses in multiple theatre suites, the department emphasizes safety checklists, laparoscopy, and swift recovery.',
  vision: 'To deliver standard and world class surgical services to our patients within the limits of available resources',
  contactEmail: 'drfredsunday@yahoo.com',
  portrait: surgPortrait,
  teamImage: defaultTeamPhoto,
  services: [],
  stats: [
    { value: '6', label: 'Surgical Specialties' },
    { value: '24/7', label: 'Surgical Care', accent: true },
  ],
  clinicDays: 'Monday\nPaediatric Surgery Clinic\n\nTuesday\n8am: General Surgery Clinic\n8am: Urology Clinic\n12pm: Plastic Surgery clinic\n\nWednesday\n8am Neurosurgery clinic\n\nThursday\n8am: General Surgery clinic\n8am: Urology Clinic\n8am: Cardiothoracic clinic\n\nFriday\n8AM: General Surgery clinic',
},

 'family-medicine': {
  overview: 'Overview of the History and present Family Medicine of FMC Asaba:\nIntroduction: Family Medicine is a medical specialty that provides comprehensive, continuous, coordinated and patient centered healthcare to individuals and families across all ages and genders. The specialty offers curative, promotive, preventive, rehabilitative and palliative services.\nThe department of Family Medicine in FMC Asaba is very pivotal in healthcare and postgraduate training services. She was the first department to start Resident training in the hospital, producing experts and academia since its establishment in 2010.\n2. Budding Stage (Pre-Accreditation Era Prior to 2010)\nThe Family Medicine Department at FMC Asaba emerged from what was initially known as the General Outpatient Department (GOPD). Prior to its transformation, it was run by four medical officers of varying cadres. A turning point came with the arrival of Dr. (Mrs.) Alabi A.N., who assumed duty as the first Consultant Family Physician on April 15, 2009.\nHer arrival marked the formal transition in nomenclature from General Outpatient Department to the Family Medicine Department. At that time, FMC Asaba did not have any established residency training programme in Family Medicine or any other specialty. However, several medical officers who had passed the primary examinations in Family Medicine were dispersed across the hospital. Despite the absence of a formal programme, these officers held a shared vision, eagerly anticipating the opportunity to be trained under a well-structured residency framework.\nA pivotal moment came in December 2009 when an internal memo, signed by the then Chairman Medical Advisory Committee (CMAC), Dr. (Mrs.) Udi J.C., formally posted a group of doctors to the department. This group was designated as the first set of residents-in-waiting, pending the accreditation of the training programme by the National Postgraduate Medical College and the West African College of Physicians.\nThe pioneer residents were:\nDr Ibuaku, James\nDr. Wilson Loiuse\nDr. (Mrs.) Chinweokwu Nneoma\nDr. (Mrs.) Ezemenahi\nDr. Ofili Roy\nDr. Osakue Eric\nDr. Okwuosa Joseph\nThis marked the beginning of structured preparations toward establishing a formal postgraduate training programme in Family Medicine at FMC Asaba.\n3. Founding of the Department:\nIn response to these needs and the growing interest, Dr. (Mrs.) Alabi was encouraged to develop and submit a proposal, leading to the establishment of the department in 2010. This achievement was driven by the visionary leadership of the then Chief Medical Director, Dr. Leo Erhunmwunsee, who was committed to transforming FMC Asaba into a postgraduate training centre. It was also made possible by the pioneering efforts of the department\'s founding fathers, Dr. Nwajei A.I. and Dr. Obazee E.M. Their goal was to create a Family Medicine training centre that would meet national standards and deliver high-quality patient care.\nDr. Alabi continued to be instrumental with her academic input and structural planning, playing a pivotal role in shaping the programme. Also contributing to the foundational structure was Dr. Owolabi A.O., whose involvement helped strengthen the clinical and training arms. In May 2011, Dr. (Mrs.) Owolabi M.O. joined the team, bringing the number of consultants to five. April/May 2010 witnessed the department\'s first accreditation from both the National Postgraduate Medical College of Nigeria and the West African College of Physicians, marking the beginning of its residency training programme.\n4. The Pioneering Phase (2010–2013):\nAt inception, the department had four consultants; Dr. (Mrs.) Alabi A.N.(HOD) and Dr. Owolabi A.O. were full-time on ground, while Drs. Nwajei A.I. and Obazee E.M. served as part-time consultants. In 2011, Dr. (Mrs.) Owolabi M.O. joined full-time, increasing the core team to three full-time consultants.\nThe first cohort of residents began training in 2010, comprising Drs. Ibuaku, Wilson, Osakue, Chinweokwu, Okwuosa, Omashor, Ezenwa, Ezemenahi (Mrs), and Ofili. They were joined by Dr. Ogunfowokan in 2011. Dr. Uzundu E.C., who was previously on training at the University of Benin Teaching Hospital, came back and joined the department in 2011 as a senior registrar and became a consultant later that year. Dr. Ezemenahi B.E., who had also just completed his training, joined the team as a consultant in 2013.\nWorthy of note are some of our veteran Medical Officers (MOs) who partially benefitted from training activities. These dedicated individuals include Dr. Modebe, the late Dr. Osuji, the late Dr. Afuba, and Dr. Mitchell Okonkwo, who continues to serve at the Federal Secretariat Clinic to this day.\nChallenges in the early years included limited space, minimal equipment, and shortage of staff. Clinics were initially compressed into a small area, and services focused primarily on adult and elderly outpatients.\n5. Growth and Development (2012–2016):\nBy October 2012, the first set of residents began writing their Part 1 examinations and within a period of one year about eight had successfully transitioned to Senior Registrar status, except one who eventually opted out of the programme. In 2013, the department welcomed a new batch of five junior residents. In 2015, the department once again secured accreditation from both the National and West African postgraduate colleges.\nIn 2016, with the continued support of the successive Chief Medical Director, Dr. Osiatuma Victor, the department celebrated a major milestone with the emergence of its first fully trained, home-grown consultants, producing the first fellows in the history of residency training in the whole hospital. Dr. Ibuaku J.C., being the first in April 2016, went on to become the Head of Department of Accident and Emergency Department from 2020–2022; also becoming the Deputy Head of Clinical Services/Training (DCMAC) from 2022 – 2026 and now the CMAC(2026 – Till Date). Dr. Chinweokwu N.U. was the second fellow produced by the department, finishing in October of the same year.\n6. Leadership Timeline:\nThe leadership of the department has rotated through several capable hands:\n2010–2014: Dr. (Mrs.) Alabi A.N.\n2014–2016: Dr. Owolabi A.O.\n2016–2018: Dr. (Mrs.) Owolabi M.O.\n2018–2020: Dr. Uzundu E.C.\n2020–2022: Dr. (Mrs.) Chinweokwu N.U.\n2022–2024: Dr. (Mrs.) Omashor P.U.\n2024– 2026: Dr. Osakue N.E.\n2026 – till Date: Dr  Owuosa\nEach Head of Department has contributed uniquely to expanding the programme, advocating for resources, and guiding residents through rigorous training.\n7. Milestones and Achievements:\nTo date, the department has trained over 60 residents, with 19 becoming fully qualified, home-grown consultants—8 from the pioneer set and 11 from subsequent cohorts.\nThe department is now nationally and regionally recognized, with some of its consultants serving as examiners and trainers for the National Postgraduate Medical College of Nigeria and the West African College of Physicians. All accreditation exercises to date have been successful, and the department maintains a commendable success rate in postgraduate examinations.\n8. Current Status of the Department:\nThe department has grown significantly in capacity, currently staffed with 17 consultants (15 full-time, 2 part-time), 17 Senior Registrars, and 16 Registrars, 2 CMOs supported by nurses, health assistants, and administrative personnel.\nHealthcare Services rendered are in the Staff Clinic, National Health Insurance Authority (NHIA) Clinic, Delta State Health Insurance Clinic, Federal Secretariat Staff Clinic, Retainership Clinic, Children\'s and Adolescent Clinics, Lifestyle clinic, Adult and care of the elderly Clinics. The department also boasts a Skill Acquisition Room and a Procedure Rooms to enhance hands-on training.\nAcademic activities include bi-weekly clinical meetings where residents present curriculum-based topics for peer review and continuous learning, clerkship, journal review club, as well as rotational postings in the various departments.\n9. Challenges and Prospects:\nDespite its progress, the department continues to face space constraints, limiting its ability to expand fully. Another challenge has been resident attrition. Many have left while in training, often due to the ‘Japa syndrome’ in search of better opportunities abroad. Nevertheless, the department remains focused on its mission to produce competent Family Physicians and to improve retention and training continuity.',
  introduction: 'The Department of Family Medicine at FMC Asaba is one of vision, dedication, and steady advancement. From our Consultants and Residents, it has grown into a globally, West African and nationally recognized centre for Family Medicine training.\nWith strong foundations, a committed team, and an enduring vision, the department is poised to continue shaping the future of Family Medicine in Nigeria and beyond.\nMission of the Department:\nTo produce Family Physicians in Nigeria, who are of international standards, and are equipped with the knowledge, skills and attitudes needed to practice, teach, and conduct research competently, and play key leadership roles in providing comprehensive health services that meet the needs of individuals and families within the context of the communities they serve.',
  vision: 'Vision of the Department:\nThe vision of the Faculty of Family Medicine of the National Postgraduate Medical College of Nigeria is to achieve improved health and quality of life of the Nigerian people through fostering and maintaining high standards in Family Medicine training, practice, and research.',
  contactEmail: 'josephokwuosa@yahoo.com',
  portrait: famPortrait,
  teamImage: famTeamPhoto,
  services: [],
  stats: [
    { value: '17', label: 'Consultants' },
    { value: '60+', label: 'Residents Trained', accent: true },
  ],
  clinicDays: 'Our clinics are the Children/Adolescent Outpatient (CHOP), Lifestyle, General Adult outpatient, Care of the Elderly, NHIA (Staff Clinic, National Health Insurance Authority (NHIA), Delta State Health Insurance, Retainership Clinic,) and the Federal Secretariat Clinics.\nAll the clinics open everyday (from Mondays to Fridays) by 8am till 4pm and thereafter the calls begin from 4pm till 8pm in the GOPC.\nEvery other clinic is collapsed into the GOPC on weekends for calls from 8am till 8pm (for Saturdays and Sundays).',
},

'information-technology': {
  overview: 'The Information Technology Department of FMC Asaba maintains the servers housing patient data, the physical network, and the computer-related infrastructure of the hospital.',
  introduction: 'The department also develops and manages digital services and application software that run across the FMC Asaba local area network.',
  vision: 'With a vision to evolve through current technology, the IT department is poised to grow while efficiently and cost-effectively sustaining everything digital in FMC Asaba.',
  contactEmail: 'benjaminyakubu@fmcasaba.org',
  portrait: ictPortrait,
  teamImage: itTeamPhoto,
  services: [
    { title: 'Digital Attendance', description: 'A flexible attendance system that runs on all devices, especially smartphones, with facial capture.' },
    { title: 'Digital Federal ID Card Processing', description: 'Image capture, digitized signatures, and one-click reprints in collaboration with PRO.' },
    { title: 'Store Manager', description: 'A digital store inventory system that makes requisitioning more secure and efficient.' },
    { title: 'Official email requests', description: 'Support for official fmcasaba.org and local fmcasaba.wifi addresses.' },
    { title: 'Web design and development', description: 'In-house design and development for FMC Asaba digital services.' },
    { title: 'FMC Asaba Meet', description: 'An internal video meeting service for hospital teams without mobile data.' },
    { title: 'Wireless and CCTV services', description: 'Secure campus networking and in-house CCTV deployments.' },
  ],
  stats: [
    { value: '100%', label: 'In-House Built' },
    { value: '24/7', label: 'Server Uptime', accent: true },
  ],
},

'internal-audit': {
  overview: 'The Internal Audit Department delivers independent, objective assurance and consulting services to enhance financial accountability, risk governance, and statutory compliance.',
  introduction: 'The audit unit continually assesses accounting procedures, revenue streams, procurement compliance, and inventory systems to protect institutional assets and uphold transparency.',
  vision: 'To foster an institution-wide culture of fiscal integrity, operational transparency, and proactive risk mitigation aligned with federal public sector governance standards.',
  contactEmail: 'internalaudit@fmcasaba.org',
  portrait: audPortrait,
  teamImage: defaultTeamPhoto,
  services: [
    { title: 'Financial & Pre-Payment Auditing', description: 'Systematic vetting and compliance verification of procurement vouchers and hospital disbursements.' },
    { title: 'Revenue Assurance & Remittance Vetting', description: 'Real-time auditing of hospital billing, collections, electronic receipts, and treasury remittances.' },
    { title: 'Inventory & Physical Asset Verification', description: 'Periodic stock audits and asset register reconciliations for clinical equipment and stores.' },
    { title: 'Risk Governance & Internal Controls', description: 'Evaluating internal workflow risks and recommending fortified fiduciary control safeguards.' },
    { title: 'Statutory Compliance Monitoring', description: 'Ensuring strict compliance with Federal Financial Regulations, public procurement, and auditing guidelines.' },
  ],
  stats: [
    { value: '100%', label: 'Statutory Compliance' },
    { value: 'Zero', label: 'Unvetted Disbursals', accent: true },
  ],
},

 'nursing-services': {
  overview: '1. INTRODUCTION\nThe Department of Nursing Services is the largest clinical department in FMC Asaba and the engine room of patient care. The department operates 24 hours daily and provides holistic, safe, and quality nursing care to all patients in line with global best practices and Nursing and Midwifery Council of Nigeria standards.\n\n2. LEADERSHIP STRUCTURE\n\n- Head of Nursing Services (HNS): Mrs. Moseri Agatha - Overall head, policy making, representation at Top Management\n- Deputy Directors of Nursing (DDNS): In charge of zones/clusters\n- Assistant Directors of Nursing (ADNS): Supervision of units, discipline, quality assurance\n- Chief Nursing Officers (CNOs) / Principal Nursing Officers: Ward Managers\n- Senior Nursing Officers / Nursing Officers: Direct bedside care\n- Nursing Superintendents: Supportive role\n\n3. STAFFING & ORGANOGRAM\n\nHNS\n→ DDNS (Administration, Clinical Services, Education & Training)\n→ ADNS (Medical, Surgical, Paediatrics, O&G, A&E, Special Units)\n→ CNOs - Ward/Unit Heads\n\nUnits under Nursing:\n\nA. Medical Cluster:\n- Male Medical Ward, Female Medical Ward, Cardiology, Neurology, Nephrology/Dialysis, Isolation/CDCR\n\nB. Surgical Cluster:\n- Male Surgical, Female Surgical, Orthopaedic, Burns & Plastic, Urology, ENT, Ophthalmology, Cardiothoracic\n\nC. Maternal & Child Cluster:\n- Labour Ward, Antenatal Ward, Postnatal Ward, Gynaecology Ward, SCBU/NICU, Paediatrics Ward, Children Emergency\n\nD. Critical & Special Units:\n- Accident & Emergency, ICU, Operating Theatre, Anaesthesia Recovery, Endoscopy, Oncology, NHIS Clinic, Family Planning, Public Health/Community Outreach\n\n4. CORE FUNCTIONS\n\n1.  Patient Care: Implementation of Nursing Process - Assessment, Diagnosis, Planning, Implementation, Evaluation\n2.  Infection Prevention & Control: Ensures hand hygiene, PPE use, sterilization compliance\n3.  Clinical Education: Training and mentorship of Student Nurses, Intern Nurses, and newly employed nurses. Our College of Nursing Sciences was inaugurated May 2024\n4.  Administration: Rostering, deployment, ward management, documentation\n5.  Research & Quality Improvement: Nursing audits, mortality reviews, quality assurance\n6.  Health Education: Patient, family and community education\n7.  Advocacy: Patient advocate and link between patient, family and multidisciplinary team\n\n5. NURSING SPECIALTIES AVAILABLE IN FMC ASABA\n\n- Cardiothoracic Nursing\n- Orthopaedic Nursing\n- Nephrology/Renal Nursing\n- Ophthalmic Nursing\n- Peri-Operative Nursing\n- Critical Care Nursing\n- Paediatric Nursing\n- Accident & Emergency Nursing\n- Oncology Nursing\n- Public Health Nursing\n- Anaesthetic Nursing\n\n6. COLLABORATION\n\nWorks closely with:\n- Medical Doctors, Pharmacists, Laboratory Scientists, Physiotherapists, Health Records, Social Welfare, Dietetics\n\n7. CURRENT PRIORITIES UNDER HNS MOSERI:\n\n- Strengthening IPC and Ebola/El Nino preparedness (as ongoing campaign)\n- Continuous Professional Development for all nurses\n- Zero tolerance to negligence and absenteeism\n- Proper documentation and handover\n- Improved patient satisfaction and staff welfare',
  introduction: 'The Department of Nursing Services is the largest and most critical clinical department in the Federal Medical Centre, Asaba, established alongside the hospital on 12th August, 1998.\n\nNursing is the heart of the hospital. We are the first to receive the patient and the last to release them. The department operates 24 hours a day, 7 days a week, providing continuous, holistic, and compassionate care to patients and their families.\n\nOur nurses are deployed across all clinical areas - from Accident & Emergency, through the Wards, Operating Theatre, Intensive Care Unit, Labour Ward, Special Care Baby Unit, to the Centre for Disease Control and Research (CDCR) isolation unit.\n\nThe department is led by the Head of Nursing Services (HNS), Mrs. Moseri Agatha, who oversees over 300 nurses ranging from Nursing Officers to Deputy Directors, all united by one goal: Safe, Quality and Patient-Centred Care.\n\nWe are guided by the core values of Professionalism, Integrity, Teamwork, Compassion, and Excellence, and we operate strictly in accordance with the standards of the Nursing and Midwifery Council of Nigeria (NMCN) and the Federal Ministry of Health.\n\nIn May 2024, the department achieved a major milestone with the inauguration of the College of Nursing Sciences, FMC Asaba, expanding our mandate from service delivery to training of future nurses for Delta State and Nigeria at large.',
  vision: 'VISION FOR NURSING DEPARTMENT\n\nTo provide excellent, patient-centred nursing care that is evidence-based, compassionate and meets international standards, and to be a model nursing department in Nigeria.\n\nMOTTO:Care with Compassion and Competence',
  contactEmail: 'moseriagatha@fmcasaba.org',
  portrait: nursPortrait,
  teamImage: nursTeamPhoto,
  services: [],
  stats: [
    { value: '300+', label: 'Nurses' },
    { value: '24/7', label: 'Continuous Nursing Care', accent: true },
  ],
},

 'pharmacy': {
  overview: 'The Department of Pharmacy is a core clinical and support department within the hospital responsible for the safe, effective, and efficient management of medicines throughout the facility. It oversees the entire medication-use process—from selection, procurement, storage, and dispensing to compounding, administration support, monitoring, and patient education—while ensuring compliance with regulatory standards and promoting rational, evidence-based drug therapy.',
  introduction: 'The hospital pharmacy provides safe effective and patient centered pharmaceutical services; from medication procurement and dispensing to clinical support and medication safety... working closely with healthcare team to optimize treatment outcomes and improve patient health.',
  vision: 'Advancing patient health through safe, effective and compassionate medication management',
  contactEmail: 'christopherujomu55@gmail.com',
  portrait: pharmPortrait,
  teamImage: pharmTeamPhoto,
  services: [],
  stats: [
    { value: '24/7', label: 'Pharmacy Service' },
    { value: 'Daily', label: 'Every Day of the Week', accent: true },
  ],
  clinicDays: '24/7.  Every Day of the week',
},

'servicom': {
  overview: 'The SERVICOM Directorate (Service Compact With All Nigerians) at FMC Asaba is dedicated to championing customer satisfaction, patient rights, and institutional service excellence.',
  introduction: 'SERVICOM monitors clinic waiting times, conducts patient satisfaction surveys, facilitates grievance redress, and fosters a culture of prompt, respectful service throughout the hospital.',
  vision: 'To make FMC Asaba the most responsive, patient-friendly, and accountable healthcare institution in Nigeria where every citizen receives prompt and courteous service.',
  contactEmail: 'servicom@fmcasaba.org',
  portrait: seviPortrait,
  teamImage: defaultTeamPhoto,
  services: [
    { title: 'Customer Care & Hospital Helpdesks', description: 'Frontline guidance, patient wayfinding assistance, and compassionate enquiry resolution.' },
    { title: 'Complaints & Grievance Investigation', description: 'Impartial, transparent investigation and swift redress of patient service grievances.' },
    { title: 'Service Delivery Charter Oversight', description: 'Monitoring departmental turnaround times and enforcing public service standards.' },
    { title: 'Patient Feedback & Satisfaction Audits', description: 'Regular gathering and analysis of patient evaluations to drive hospital-wide improvements.' },
    { title: 'Staff Courtesy & Ethics Sensitization', description: 'Continuous workshops for staff on patient dignity, empathy, communication, and ethics.' },
  ],
  stats: [
    { value: '100%', label: 'Charter Enforcement' },
    { value: '< 24h', label: 'Grievance Resolution', accent: true },
  ],
},

 'social-welfare': {
  overview: 'Our mission is geared towards addressing the total well-being of patients in aspects that relate to their psycho social, emotional and financial disposition',
  introduction: 'The Social Welfare Department performs services that are geared towards improving the total health care delivery of patients and these include\n1) Counselling and Social Investigation\n2) Child Welfare/Abandoned babies\n3) Follow up after care and home visits\n4) Rehabilitation/Repatriation of patients\n5) Advocating for assistance for indigent patients from individuals, corporate bodies and church organizations\n6)Liasing with State Social Welfare for child welfare/abandoned babies.\n7) Information dissemination to patients\n8) Liasing with local government people,the police and Pathology department for the disposal of abandoned corpses.',
  vision: 'Our vision is to create an enabling environment for the patients that will enhance their psycho social stability before during and after treatment,thus bringing about a holistic health care delivery.',
  contactEmail: 'hsacs4real@gmail.com',
  portrait: socialPortrait,
  teamImage: socTeamPhoto,
  services: [],
  stats: [
    { value: '8', label: 'Core Service Areas' },
    { value: 'Daily', label: 'Ward Rounds All Week', accent: true },
  ],
  clinicDays: 'All week ward rounds',
},

'stores-supplies': {
  overview: 'The Department of Stores and Supplies manages the strategic warehousing, inventory control, requisitioning, and logistics of medical consumables, equipment, and general supplies.',
  introduction: 'Leveraging digital stock tracking tools in coordination with IT and procurement, the department ensures unbroken supply chains for surgical theatres, clinics, and administrative units.',
  vision: 'To maintain an efficient, transparent, and resilient hospital supply chain with zero stock-outs of vital medical consumables and accountable asset tracking.',
  contactEmail: 'stores@fmcasaba.org',
  portrait: storePortrait,
  teamImage: defaultTeamPhoto,
  services: [
    { title: 'Medical Consumables Warehousing', description: 'Secure, climate-controlled warehousing of surgical dressings, syringes, and clinical consumables.' },
    { title: 'Digital Inventory & Stock Requisitions', description: 'Streamlined digital requests, automated order approvals, and electronic inventory tracking.' },
    { title: 'Batch Tracking & Expiry Date Auditing', description: 'Strict First-In, First-Out (FIFO) stock rotation protocols to eliminate expired consumables.' },
    { title: 'Emergency Hospital Supplies Dispatch', description: '24/7 emergency supply packs mobilized for theatres, intensive care, and resuscitation units.' },
    { title: 'Fixed Assets & Capital Inventory', description: 'Systematic receiving, barcoding, tagging, and custody tracking of hospital capital equipment.' },
  ],
  stats: [
    { value: '100%', label: 'Digital Inventory Tracked' },
    { value: 'Zero', label: 'Stock-Out Tolerance', accent: true },
  ],
},

 'medical-microbiology-parasitology': {
  overview: 'A department still trying to get up and running. Structures, equipments and personel not yet in place.',
  introduction: 'Medical Microbiology and Parasitology is established to cater to various microbiological investigations to help clinicians to make accurate and timely diagnosis to help patient care.',
  vision: 'To build a laboratory capacity that is reliable, efficient and that can stand the test of time and rise up to the challenges of emerging and re-emerging infectious diseases.',
  contactEmail: 'dokkiola@yahoo.com',
  portrait: microPortrait,
  teamImage: defaultTeamPhoto,
  services: [],
  stats: [
    { value: 'Setup', label: 'Structures, Equipment & Personnel in Progress' },
    { value: 'Diagnostic', label: 'Microbiological Investigations', accent: true },
  ],
},

 'nhia-unit': {
  overview: 'The NHIA seeks to achieve universal health coverage to all Nigerians',
  introduction: 'The NHIA is a Federal government funded program which seeks to mobilize and pool resources for strategic purchasing of quality health  care for all Nigerians through its various NHIA programes',
  vision: 'NHIA is committed to achieve financial access to quality health care for  all Nigerians',
  contactEmail: 'geraldineuzoma4@gmail.com',
  portrait: nhiaPortrait,
  teamImage: defaultTeamPhoto,
  services: [],
  stats: [
    { value: '24/7', label: 'Service, Monday to Sunday' },
    { value: 'UHC', label: 'Universal Health Coverage', accent: true },
  ],
  clinicDays: 'NHIA provides 24 hours service, Monday to sunday',
},

 'orthopaedics': {
  overview: 'Orthopaedic department was created in 2021. It is a  versatile and dynamic department comprising of 6 subspecialties namely orthopaedics and trauma, paediatric orthopaedics, orthopaedics spine, arthroplasty and deformity correction.\nThere are 6 consultants involved in residency training and research. The department is fully accredited for part 1 and partially accredited for part 2 in both West African and National colleges. We provide standard care comparable with many high volume centres.',
  introduction: '',
  vision: 'Our vision is to provide quality services comparable with international standards. Our diversity is our pride and patient satisfaction is where our strength lies',
  contactEmail: 'chuckizligit@yahoo.com',
  portrait: orthoPortrait,
  teamImage: defaultTeamPhoto,
  services: [],
  stats: [
    { value: '2021', label: 'Year Created' },
    { value: '6', label: 'Consultants', accent: true },
  ],
  clinicDays: 'Monday 8 am Ortho clinic ( orthopedic unit 1 )\nMonday 12pm Ortho spine\nTuesday 8am club foot\nTuesday 12 pm paediatric orthopedic clinic\nWednesday 8am Ortho clinic ( orthopaedic unit 2)\nWednesday 12pm arthroplasty clinic',
},

 'medical-laboratory-services': {
  overview: 'The Medical Laboratory Services, Federal Medical Centre (FMC), Asaba plays a vital role as conferred on her by the laws of the Federal Republic of Nigeria on the health of patient in analyzing and examining body fluids and tissues, efficiently and quickly to assist physicians in the diagnosis of patients condition.\nAs an innovative driven team, we are able to offer ranges of quality services from routine assays to molecular diagnostic testing and research. The team comprise of qualified Medical Laboratory Scientists, Medical Laboratory Technicians, Medical Laboratory Assistant and other complementary staff. The Medical Laboratory Services also work in collaboration with Nigeria Centre for Disease Control (NCDC), Excellence Community Education Welfare Scheme (ECWES), Koninklijke Nederlandse Chemische Vereniging (KNCV) through Presidential Emergency Program For AIDS Relief (PEPFAR) fund to provide diagnostic services for infectious diseases & control.\nHours of Services: The Federal Medical Centre, Asaba Medical Laboratory is opened for operation from Monday to Sunday (public holidays inclusive), and between the hours of 8.00am to 4.00pm. The antiretroviral therapy (ART) Lab operates only during working days.\nOn Call Services: Call duty hours is from 2.00pm - 8.00am, Mondays to Sundays. During this hour, Medical Laboratory Scientists, Technicians and assistants are available for consultation or assistance after office hour.',
  introduction: 'The Medical Laboratory Services, Federal Medical Centre, Asaba started operation in August 1998 consequence upon the establishment of Federal Medical Centre, Asaba by the Federal Government of Nigeria. The Medical Laboratory Services department, provides diagnostic testing and research services in accordance with the applicable standards to satisfy the expectation of customers and the requirements of accrediting and authorized body from within and outsides Federal Medical Centre, Asaba.\nThe Medical Laboratory Services also provides consultative services in various aspect of laboratory to relevant health staff of Federal Medical Centre, Asaba, patients, as well as those from referring facilities.\nThe Medical Laboratory Services also provides training and mentoring in technical skills to laboratory personnel, staff and students. The department is staffed with highly trained Medical Laboratory Scientists with diverse specialties and other non Scientists as well. There are eight different divisions under the department with each headed by a divisional head who is responsible to the Director/HOD,  Medical Laboratory Services. These divisions/specialties include but not limited to Haematology & Blood Bank Services, Medical Microbiology, Parasitology, Chemical Pathology, Histopathology, Molecular Biology, Public Health and Accident & Emergency Laboratories. The department is endowed with the state of the art equipment to perform her duties.',
  vision: 'Our Vision:\nTo be an outstanding Medical Laboratory in the delivery of qualitative and affordable Medical Laboratory Services, development of skilled manpower through training and research.',
  contactEmail: 'mfon.effiong@fmcasaba.org',
  portrait: labPortrait,
  teamImage: defaultTeamPhoto,
  services: [],
  stats: [
    { value: '8', label: 'Laboratory Divisions' },
    { value: '1998', label: 'Operating Since', accent: true },
  ],
  clinicDays: '24hr Service',
},
};

/**
 * Array export containing all departments paired with their independent content,
 * for convenient array-based iteration, filtering, and mapping.
 */
export const DEPARTMENT_CONTENT_LIST: { department: Department; content: DepartmentContent }[] = DEPARTMENTS.map(
  (department) => ({
    department,
    content: DEPARTMENT_CONTENT[department.id] ?? DEPARTMENT_CONTENT['information-technology'],
  })
);

export function getDepartmentContent(departmentId: string): DepartmentContent {
  return DEPARTMENT_CONTENT[departmentId] ?? DEPARTMENT_CONTENT['information-technology'];
}
