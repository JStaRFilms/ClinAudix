export interface ChecklistItem {
  id: string;
  name: string;
  description: string;
  type: 'binary' | 'scale';
  guidance: string;
}

export interface Domain {
  id: string;
  name: string;
  items: ChecklistItem[];
}

export interface Unit {
  id: string;
  name: string;
  domains: Domain[];
}

export const CHECKLISTS: Record<string, Unit> = {
  ae: {
    id: 'ae',
    name: 'Accident & Emergency (A&E)',
    domains: [
      {
        id: 'ae-triage',
        name: '1. Triage and Patient Flow',
        items: [
          {
            id: 'ae-triage-protocol',
            name: 'Standardized Triage Protocol',
            description: 'A standardized, validated triage system (e.g., ESI, SATS, MTS) is actively utilized and consistently applied.',
            type: 'binary',
            guidance: 'Verify that a recognized triage tool is written in the logs and posters are visible. Ask staff to explain the priority levels.'
          },
          {
            id: 'ae-triage-time',
            name: 'Targeted Assessment Times',
            description: 'Red/Priority 1 (immediate resuscitation) and Orange/Priority 2 (urgent) patients are identified and moved to clinical areas within targeted timeframes (e.g., 0 mins and <10 mins).',
            type: 'binary',
            guidance: 'Check the last 10 triage logs to ensure Red patients had 0 mins delay and Orange had less than 10 mins.'
          },
          {
            id: 'ae-triage-waiting',
            name: 'Waiting Room Monitoring',
            description: 'A designated staff member monitors the waiting area to detect patients whose conditions deteriorate while waiting.',
            type: 'binary',
            guidance: 'Ensure there is a nurse or clinical aid physically stationed or regularly sweeping the waiting hall.'
          },
          {
            id: 'ae-triage-handoff',
            name: 'Standardized Patient Handoff',
            description: 'A standardized communication tool (e.g., SBAR) is used during shift changes and when transferring patients to inpatient wards.',
            type: 'binary',
            guidance: 'Audit the transfer notes and shift handover log. Look for structured Situation, Background, Assessment, Recommendation format.'
          },
          {
            id: 'ae-triage-overcrowd',
            name: 'Overcrowding & Escalation Plan',
            description: 'An active surge capacity or escalation plan is triggered when the A&E exceeds its safe bed limit.',
            type: 'binary',
            guidance: 'Verify the presence of a written surge capacity policy and ask the shift lead what trigger counts are.'
          }
        ]
      },
      {
        id: 'ae-resuscitation',
        name: '2. Resuscitation and Clinical Readiness',
        items: [
          {
            id: 'ae-resus-crash-cart',
            name: 'Crash Cart Readiness',
            description: 'Resuscitation trolleys checked daily, signed off, and restocked immediately after use. All emergency medications are unexpired.',
            type: 'scale',
            guidance: 'Score 5: Checked daily, log 100% complete, no expired items, fully stocked.\nScore 4: Checked daily, log has 1-2 missing signatures, or 1 non-critical item missing.\nScore 3: Checked weekly, 2-3 minor items missing, no expired critical items.\nScore 2: Checked sporadically, key drugs missing, or expired minor items present.\nScore 1: No daily checks, critical resuscitation meds missing or expired.'
          },
          {
            id: 'ae-resus-defib',
            name: 'Defibrillator Functionality',
            description: 'Daily functional checks of defibrillators performed and logged, including pacing capability.',
            type: 'scale',
            guidance: 'Score 5: Daily logs complete, battery tested, pacing functional, shock test logged.\nScore 3: Device works but logs are incomplete (missing >3 days), or pacing not tested.\nScore 1: Not functional, or battery is dead, or no logs maintained.'
          },
          {
            id: 'ae-resus-airway',
            name: 'Difficult Airway Management',
            description: 'Difficult airway cart is accessible, fully stocked (laryngoscopes, varied blade sizes, supraglottic devices, bougies), and organized.',
            type: 'scale',
            guidance: 'Score 5: All sizes of blades/tubes present, scope is clean and working, backup blades ready.\nScore 3: Cart exists but missing 1-2 tube/blade sizes or battery in laryngoscope is weak.\nScore 1: No airway cart, or laryngoscope light fails, or essential tubes are missing.'
          },
          {
            id: 'ae-resus-pathways',
            name: 'Clinical Pathway Adherence',
            description: 'Evidence-based protocols visible and actively used for time-critical emergencies (e.g., ACS/STEMI, Stroke, Sepsis, Major Trauma).',
            type: 'scale',
            guidance: 'Score 5: Pathways laminated/posted, charts audited for compliance, staff fully aware.\nScore 3: Pathways exist in folders but not readily visible; staff recall is partial.\nScore 1: No standardized pathways in use, clinical decisions are arbitrary.'
          },
          {
            id: 'ae-resus-testing',
            name: 'Point-of-Care Testing (POCT)',
            description: 'Essential diagnostics (glucometers, ECG machines, ABG analyzers) are functional, calibrated, and readily available in the unit.',
            type: 'scale',
            guidance: 'Score 5: All devices functional, calibrated daily, test strips stocked, results integrated.\nScore 3: Devices work but calibrations are overdue or strips are low.\nScore 1: Devices broken, no testing possible within the unit.'
          }
        ]
      },
      {
        id: 'ae-ipc',
        name: '3. Infection Prevention and Control (IPC)',
        items: [
          {
            id: 'ae-ipc-hand',
            name: 'Hand Hygiene Infrastructure',
            description: 'Handwashing stations equipped with soap and disposable towels; alcohol-based hand rub dispensers functional at every bedside.',
            type: 'scale',
            guidance: 'Score 5: 100% beds have sanitizer; sinks have soap/towels and working taps.\nScore 3: >50% beds have sanitizer; minor shortage of paper towels.\nScore 1: Sinks broken, no soap, no sanitizer available at bedsides.'
          },
          {
            id: 'ae-ipc-isolation',
            name: 'Isolation Capabilities',
            description: 'Clear, immediate pathway for isolating patients presenting with highly infectious respiratory or contact diseases.',
            type: 'scale',
            guidance: 'Score 5: Dedicated negative pressure room or closed isolation area; clear warning signage.\nScore 3: Isolation room exists but is used for storage; pathway known but slow to execute.\nScore 1: No isolation capability, infectious patients wait in main triage hall.'
          },
          {
            id: 'ae-ipc-ppe',
            name: 'PPE Availability & Usage',
            description: 'Appropriate Personal Protective Equipment (gloves, N95/FFP2 masks, gowns, eye protection) fully stocked and utilized correctly by staff.',
            type: 'scale',
            guidance: 'Score 5: All sizes of gloves, masks, gowns available; staff observed using appropriate PPE.\nScore 3: Gloves/surgical masks available, but N95 or gowns short; staff compliance is inconsistent.\nScore 1: Critical PPE out of stock; staff performing high-risk procedures unprotected.'
          },
          {
            id: 'ae-ipc-sharps',
            name: 'Sharps & Waste Management',
            description: 'Sharps containers properly utilized (not overfilled past fill line); biohazardous waste segregated correctly.',
            type: 'scale',
            guidance: 'Score 5: Containers <75% full, placed safely; yellow/black bags used correctly.\nScore 3: Sharps container full but not sealed; occasional incorrect sorting in waste bins.\nScore 1: Sharps overflowing, containers on floor; clinical waste mixed with domestic.'
          },
          {
            id: 'ae-ipc-cleaning',
            name: 'Environmental Cleaning',
            description: 'Beds, monitors, and high-touch surfaces are decontaminated between every patient encounter.',
            type: 'scale',
            guidance: 'Score 5: Dedicated cleaning logs, surfaces wiped down between patients; auditor observed wipes in use.\nScore 3: Wiped down daily but not between patient changes due to rush.\nScore 1: Beds visibly soiled; no cleaning routine between patients.'
          }
        ]
      },
      {
        id: 'ae-medication',
        name: '4. Medication Safety',
        items: [
          {
            id: 'ae-med-high-alert',
            name: 'High-Alert Medications Storage',
            description: 'High-risk drugs (e.g., concentrated electrolytes, insulin, heparin) are stored securely with distinct labeling to prevent mix-ups.',
            type: 'scale',
            guidance: 'Score 5: Stored in double-locked drawer, marked with red "High Alert" stickers, separated by drug type.\nScore 3: Stored securely but lacking distinct warning labels or mixed with general drugs.\nScore 1: High-alert meds left unlocked on counter; high risk of administration error.'
          },
          {
            id: 'ae-med-controlled',
            name: 'Controlled Substances Registry',
            description: 'Narcotics register meticulously maintained with dual-signatures for administration and wastage.',
            type: 'scale',
            guidance: 'Score 5: Locked cabinet, register up to date with zero discrepancies, dual signatures present.\nScore 3: Registry maintained but has 1-2 missing signatures or minor balance mismatch.\nScore 1: Registry missing, unlocked drugs, or undocumented usage.'
          },
          {
            id: 'ae-med-verbal',
            name: 'Verbal Order Read-Back Protocol',
            description: 'The "read-back" protocol is consistently practiced when verbal orders are given during active resuscitations.',
            type: 'scale',
            guidance: 'Score 5: Team leader speaks clearly, receiver repeats order and dose back, verbal confirmation recorded.\nScore 3: Orders repeated occasionally but omitted during high-stress moments.\nScore 1: No read-back; verbal orders acted on immediately without double-checking.'
          },
          {
            id: 'ae-med-allergy',
            name: 'Allergy Documentation Check',
            description: 'Patient allergies systematically documented and double-checked prior to medication administration.',
            type: 'scale',
            guidance: 'Score 5: All drug charts have allergy box filled, red wristbands on allergic patients.\nScore 3: Allergy box blank on <10% charts; wristbands inconsistently applied.\nScore 1: Allergy status not checked or recorded before giving drugs.'
          }
        ]
      },
      {
        id: 'ae-staffing',
        name: '5. Staffing, Competency, and Support',
        items: [
          {
            id: 'ae-staff-certs',
            name: 'Life Support Certifications Tracker',
            description: 'Tracker maintained to ensure all rostered clinical staff have up-to-date BLS, ACLS, PALS, and ATLS (or local equivalents).',
            type: 'scale',
            guidance: 'Score 5: 100% staff certified and tracker updated monthly; copies of certs in folder.\nScore 3: >80% staff certified; tracker out of date by 2 months.\nScore 1: No tracker, or >50% staff have expired certifications.'
          },
          {
            id: 'ae-staff-mix',
            name: 'Safe Shift Skill Mix',
            description: 'The current shift roster maintains a safe ratio of senior/experienced A&E staff to junior staff and trainees.',
            type: 'scale',
            guidance: 'Score 5: Roster always has at least one senior registrar/consultant and senior nurse on duty.\nScore 3: Seniors on call but not physically on the floor during peak hours.\nScore 1: Shift run entirely by junior officers/interns without senior supervision.'
          },
          {
            id: 'ae-staff-security',
            name: 'Staff Physical Safety',
            description: 'Active and effective security protocols are in place to protect staff from violence or aggression by patients or relatives.',
            type: 'scale',
            guidance: 'Score 5: Security guard posted at A&E entrance; panic buttons functional; de-escalation protocol trained.\nScore 3: Guards present in hospital but not in A&E; response time to calls is slow (>5 mins).\nScore 1: No security presence; staff report feeling unsafe; recent unhandled aggressive events.'
          }
        ]
      },
      {
        id: 'ae-experience',
        name: '6. Patient Experience and Dignity',
        items: [
          {
            id: 'ae-exp-pain',
            name: 'Systemic Pain Management',
            description: 'Pain is assessed at triage using a standardized scale, and timely analgesia is administered and reassessed.',
            type: 'scale',
            guidance: 'Score 5: Numeric/visual pain scores in logs; analgesia given within 20 mins for severe pain; re-evaluated.\nScore 3: Pain assessed at triage but medication delayed or re-evaluation not documented.\nScore 1: Pain not assessed; analgesia only given after formal medical clerkship hours later.'
          },
          {
            id: 'ae-exp-privacy',
            name: 'Modesty and Privacy Protection',
            description: 'Privacy curtains or screens are utilized effectively during physical examinations and procedures.',
            type: 'scale',
            guidance: 'Score 5: Curtains fully closed; doors shut; staff knock before entering cubicles.\nScore 3: Curtains present but often left partially open during examinations.\nScore 1: Procedures or examinations conducted in open view of other patients/visitors.'
          },
          {
            id: 'ae-exp-comms',
            name: 'Patient and Family Updates',
            description: 'Patients and families are updated regularly regarding wait times, delays in test results, and the overall care plan.',
            type: 'scale',
            guidance: 'Score 5: Scheduled updates; wait-time digital board or regular clerk rounds; families report high satisfaction.\nScore 3: Updates given only when families ask; wait-time info is vague.\nScore 1: Families left uninformed for hours; clerk refuses to give estimated times.'
          },
          {
            id: 'ae-exp-vulnerable',
            name: 'Vulnerable Population Protocols',
            description: 'Clear protocols exist for managing pediatric, elderly, psychiatric emergencies, and cases of suspected abuse.',
            type: 'scale',
            guidance: 'Score 5: Dedicated pediatric section; psychiatric safe room; clear child/elder abuse reporting forms.\nScore 3: Protocols exist but physical space lacks segregation (e.g. psychiatric patient in main hall).\nScore 1: No special protocols or safe rooms; vulnerable patients managed like general cases.'
          }
        ]
      },
      {
        id: 'ae-documentation',
        name: '7. Documentation and Incident Reporting',
        items: [
          {
            id: 'ae-doc-charting',
            name: 'Timestamp & Charting Accuracy',
            description: 'Patient files reflect clear timestamps for triage, doctor assessment, medication administration, and disposition.',
            type: 'scale',
            guidance: 'Score 5: 100% of reviewed charts have complete, legible timestamps matching logbooks.\nScore 3: Timestamps present but have omissions in 10-20% of files (e.g. missing triage-to-doctor time).\nScore 1: Chronology cannot be determined; timestamps missing or retrospectively guessed.'
          },
          {
            id: 'ae-doc-consent',
            name: 'Informed Consent Documentation',
            description: 'Informed consent is properly documented for invasive procedures (e.g., chest tube, central lines) unless in life-saving emergencies.',
            type: 'scale',
            guidance: 'Score 5: Standard consent forms signed, dated, and witnessed in all non-emergent invasive cases.\nScore 3: Consent obtained verbally but forms missing in 10% of records; poorly completed forms.\nScore 1: Invasive procedures performed routinely without signed or witnessed consent forms.'
          },
          {
            id: 'ae-doc-incidents',
            name: 'Incident and Near-Miss Reporting',
            description: 'Staff actively utilize the hospital\'s incident reporting system; evidence of a "no-blame" culture that encourages reporting.',
            type: 'scale',
            guidance: 'Score 5: Monthly incident logs reviewed; staff report high trust in the system; QI logs show actions taken.\nScore 3: Reporting system exists but staff rarely submit; fear of reprimand exists but is minor.\nScore 1: No incident reports filed; staff state they do not report near-misses for fear of punishment.'
          }
        ]
      }
    ]
  },
  labour: {
    id: 'labour',
    name: 'Labour Ward Unit',
    domains: [
      {
        id: 'labour-monitoring',
        name: '1. Admission, Triage, and Monitoring',
        items: [
          {
            id: 'labour-mon-triage',
            name: 'High-Risk Triage Assessment',
            description: 'Standardized process to rapidly identify and triage high-risk pregnancies (e.g., pre-eclampsia, previous classical CS, reduced fetal movements).',
            type: 'binary',
            guidance: 'Ensure there is a standard obstetric triage checklist at admission and staff check risk indicators.'
          },
          {
            id: 'labour-mon-partograph',
            name: 'Partograph Utilization',
            description: 'WHO Partograph is initiated correctly for every woman in active labor, and actionable thresholds (alert/action lines) are adhered to.',
            type: 'binary',
            guidance: 'Review 5-10 charts of delivered patients. Check if dilation, descent, and vitals were plotted hourly, not retrospectively.'
          },
          {
            id: 'labour-mon-fetal',
            name: 'Fetal Heart Rate (FHR) Monitoring',
            description: 'Dopplers, Pinard horns, or CTG machines are functional and readily available. Auscultation is documented per protocol.',
            type: 'binary',
            guidance: 'Verify CTG paper stock and functional transducer. Check if intermittent auscultation is recorded every 15-30 mins in active labor.'
          },
          {
            id: 'labour-mon-maternal',
            name: 'Maternal Vital Signs Monitoring',
            description: 'Maternal vital signs (BP, temperature, pulse) are systematically monitored and recorded to detect sepsis or hypertensive crises.',
            type: 'binary',
            guidance: 'Verify that maternal BP and pulse are documented in the partograph/charts at the correct clinical intervals.'
          }
        ]
      },
      {
        id: 'labour-emergencies',
        name: '2. Obstetric & Neonatal Emergency Readiness',
        items: [
          {
            id: 'labour-em-pph',
            name: 'Postpartum Hemorrhage (PPH) Box',
            description: 'Dedicated PPH Trolley or Box is immediately accessible, containing unexpired uterotonics (oxytocin, misoprostol), IV fluids, Bakri balloon, and suture kits.',
            type: 'scale',
            guidance: 'Score 5: Locked box, complete seal, all uterotonics refrigerated/stocked, Bakri balloon inside.\nScore 3: Box exists but is missing 1 medication or sutures; no Bakri balloon.\nScore 1: No PPH trolley/box, or medicines are expired/out of stock.'
          },
          {
            id: 'labour-em-eclampsia',
            name: 'Pre-Eclampsia/Eclampsia Box',
            description: 'Eclampsia Box available with Magnesium Sulfate, calcium gluconate (antidote), antihypertensives, and clear dosage algorithms.',
            type: 'scale',
            guidance: 'Score 5: Complete box with Mag Sulfate, calcium gluconate, syringes, and clinical chart visible.\nScore 3: Box exists but lacking calcium gluconate or dosing charts.\nScore 1: No eclampsia kit; search for Mag Sulfate takes >5 minutes.'
          },
          {
            id: 'labour-em-neonatal',
            name: 'Neonatal Resuscitation Corner',
            description: 'Neonatal resuscitation corner is fully equipped, checked daily, and pre-warmed. Ambu bags (correct size) and suction functional.',
            type: 'scale',
            guidance: 'Score 5: Radiant warmer pre-heated, size 0 & 1 masks with functional bag, working suction device.\nScore 3: Resus corner exists but radiant warmer is slow, or suction tip is missing.\nScore 1: Resuscitation equipment broken or missing; corner is cold.'
          },
          {
            id: 'labour-em-theater',
            name: 'Operating Theater Access',
            description: 'Clear, immediate pathway to the operating theater for emergency cesarean sections (Category 1 CS within 30 minutes).',
            type: 'scale',
            guidance: 'Score 5: Pathway tested; theater notified; standard transfer checklist takes <5 mins; target <30 mins met.\nScore 3: Theater can perform CS but communication delays exist; average time is 45-60 mins.\nScore 1: Severe delays (>60 mins) due to porter shortage, locked doors, or no sterile sets.'
          }
        ]
      },
      {
        id: 'labour-ipc',
        name: '3. Infection Prevention and Control (IPC)',
        items: [
          {
            id: 'labour-ipc-packs',
            name: 'Sterile Delivery Packs',
            description: 'Sterile, unexpired delivery packs are continuously available and opened only immediately prior to the second stage.',
            type: 'scale',
            guidance: 'Score 5: Multiple sealed autoclave-dated packs ready; observed opening only at crowning.\nScore 3: Sterile packs available but autoclave indicator tape is faint or date is old.\nScore 1: Packs unsterile, open early in labor, or shortage forcing non-sterile instrument reuse.'
          },
          {
            id: 'labour-ipc-cord',
            name: 'Clean Cord Care Protocol',
            description: 'Protocol for clean cord cutting and tying is strictly observed; sterile blades and clamps are utilized.',
            type: 'scale',
            guidance: 'Score 5: Sterile disposable cord clamp and sterile blade used for all babies; chlorhexidine applied.\nScore 3: Clean blades used but cord tied with non-standard strings due to clamp stock-outs.\nScore 1: Non-sterile scissors or clamps used; high neonatal tetanus/sepsis risk.'
          },
          {
            id: 'labour-ipc-ppe',
            name: 'Elbow-Length Sterile Gloves & Aprons',
            description: 'Staff consistently wash hands and use appropriate PPE (elbow-length sterile gloves, aprons, eye protection) during vaginal exams and deliveries.',
            type: 'scale',
            guidance: 'Score 5: Elbow-length gloves available and used for all deliveries; fluid-resistant aprons in place.\nScore 3: Sterile standard gloves used but elbow-length unavailable; aprons worn occasionally.\nScore 1: Shortage of sterile gloves; staff performing vaginal exams with clean/non-sterile gloves.'
          },
          {
            id: 'labour-ipc-placenta',
            name: 'Placenta and Waste Segregation',
            description: 'Placentas disposed of according to hospital protocol and local sanitary regulations; biohazardous waste segregated.',
            type: 'scale',
            guidance: 'Score 5: Placentas placed in leak-proof red bags and sent to incinerator; waste sorted immediately.\nScore 3: Placentas handled cleanly but storage area is disorganized or biohazard bin has general trash.\nScore 1: Placentas left uncovered; open bins; blood/fluids on floor.'
          }
        ]
      },
      {
        id: 'labour-medication',
        name: '4. Medication Safety and Blood Supply',
        items: [
          {
            id: 'labour-med-cold',
            name: 'Oxytocin Cold Chain Maintenance',
            description: 'Oxytocin is stored correctly in a dedicated, temperature-monitored refrigerator (not a general ward fridge).',
            type: 'scale',
            guidance: 'Score 5: Dedicated fridge, temperature log checked twice daily (2-8°C), backup power connected.\nScore 3: Fridge is general storage, temperature fluctuates, or logs are incomplete.\nScore 1: Oxytocin stored at room temperature on shelves; drug degradation risk.'
          },
          {
            id: 'labour-med-double',
            name: 'Double-Checking High-Alert Infusions',
            description: 'High-alert medications (e.g., magnesium sulfate, insulin, oxytocin infusions) are double-checked by two clinicians.',
            type: 'scale',
            guidance: 'Score 5: Two signatures on medication charts for all high-alert infusions; independent calculation verified.\nScore 3: Double check performed verbally but missing the second signature on the chart.\nScore 1: Single nurse prepares and runs Mag Sulfate/Oxytocin without verification.'
          },
          {
            id: 'labour-med-blood',
            name: 'Rapid-Release O-Negative Blood',
            description: 'A rapid-release protocol for uncrossmatched O-negative blood is active for massive obstetric hemorrhage.',
            type: 'scale',
            guidance: 'Score 5: Written protocol; dispatch takes <10 mins from blood bank; staff know the code word.\nScore 3: O-negative is available but release requires hospital director signature, causing delays.\nScore 1: No O-negative stored, or blood bank requires standard 1-hour crossmatching.'
          }
        ]
      },
      {
        id: 'labour-staffing',
        name: '5. Staffing, Competency, and Teamwork',
        items: [
          {
            id: 'labour-staff-drills',
            name: 'Obstetric Emergency Fire Drills',
            description: 'Documented evidence of routine, multidisciplinary "fire drills" for obstetrical emergencies (e.g., shoulder dystocia, maternal collapse).',
            type: 'scale',
            guidance: 'Score 5: Drill logs show quarterly simulations with participation of obstetricians, midwives, and anesthesia.\nScore 3: Drills happen but only once a year; junior staff have not participated.\nScore 1: No drills performed; staff unable to describe roles during eclampsia code.'
          },
          {
            id: 'labour-staff-certs',
            name: 'ALSO and NRP Certifications',
            description: 'Rostered midwives and doctors hold current certifications in NRP (Neonatal Resuscitation) and ALSO (Advanced Life Support in Obstetrics).',
            type: 'scale',
            guidance: 'Score 5: >90% rostered staff have active NRP and ALSO certifications; tracker verified.\nScore 3: 50-89% staff certified; some certifications expired within the last 6 months.\nScore 1: <50% certified; shift has no certified NRP provider on the floor.'
          },
          {
            id: 'labour-staff-handover',
            name: 'Bedside Handovers using SBAR',
            description: 'Shift handovers are conducted at the bedside using SBAR, explicitly flagging high-risk patients.',
            type: 'scale',
            guidance: 'Score 5: Handovers physically occur at bedside; partographs reviewed jointly; SBAR template used.\nScore 3: Handover is in the nursing room, not bedside; high-risk patients flagged verbally but unstructured.\nScore 1: Handover is just a signed register; incoming team does not review patient status.'
          }
        ]
      },
      {
        id: 'labour-rmc',
        name: '6. People-Centered and Respectful Maternity Care (RMC)',
        items: [
          {
            id: 'labour-rmc-companion',
            name: 'Birth Companions Policy',
            description: 'Active policies allow the laboring woman to have a chosen birth companion present during labor and delivery.',
            type: 'scale',
            guidance: 'Score 5: Policy documented, displayed in lobby; companions observed in delivery rooms; feedback positive.\nScore 3: Companion allowed only in early labor, excluded from delivery room due to ward design.\nScore 1: Companions strictly forbidden; mother delivers completely isolated.'
          },
          {
            id: 'labour-rmc-privacy',
            name: 'Modesty and Physical Privacy',
            description: 'Physical barriers (curtains, closed doors) are utilized during exams and the birthing process to protect modesty.',
            type: 'scale',
            guidance: 'Score 5: Individual delivery rooms or solid partitions; doors remain closed; modesty gowns provided.\nScore 3: Curtains exist but are flimsy, or staff leave doors open during examinations.\nScore 1: Multi-bed ward; women deliver side-by-side with no screen barriers.'
          },
          {
            id: 'labour-rmc-consent',
            name: 'Informed Consent for Procedures',
            description: 'Procedures (e.g., ARM, episiotomy) are explained in local languages, and verbal/written consent is obtained before proceeding.',
            type: 'scale',
            guidance: 'Score 5: Midwives explain the need for episiotomy/ARM; patients confirm verbal consent was sought.\nScore 3: Consent is assumed; midwives explain what they are doing while performing it, rather than before.\nScore 1: Episiotomy or ARM performed without informing the patient or obtaining consent.'
          },
          {
            id: 'labour-rmc-pain',
            name: 'Structured Pain Management',
            description: 'Non-pharmacological (mobilization, breathing) and pharmacological pain relief options are routinely offered.',
            type: 'scale',
            guidance: 'Score 5: Breathing exercises guided; birthing balls available; pharmacological relief (e.g. Entonox, Pethidine) available.\nScore 3: Pharmacological relief available but only given if patient pleads; non-pharm methods not taught.\nScore 1: No pain relief offered; women told to tolerate pain without support.'
          }
        ]
      },
      {
        id: 'labour-docs',
        name: '7. Documentation and Quality Monitoring',
        items: [
          {
            id: 'labour-doc-register',
            name: 'Completeness of Birth Register',
            description: 'Ward birth register is completely filled out for every delivery, including Apgar scores, birth weight, and maternal outcomes.',
            type: 'scale',
            guidance: 'Score 5: Register audited; 100% fields filled out; no blank columns for the last 50 entries.\nScore 3: Register has 5-10% missing fields (usually Apgar at 5 mins or maternal blood loss estimate).\nScore 1: Massive gaps; register is back-filled weekly from memory; inaccurate records.'
          },
          {
            id: 'labour-doc-nearmiss',
            name: 'Near-Miss RCA Reviews',
            description: 'Maternal near-misses (e.g., severe PPH, uterine rupture) are systematically reported, investigated via RCA, and reviewed.',
            type: 'scale',
            guidance: 'Score 5: Audits show RCA report files for all severe morbidity; action plans implemented; monthly review meetings.\nScore 3: Incident reported but RCA meeting delayed >2 months; minor feedback to staff.\nScore 1: Near-misses not reported or dismissed; no clinical audits or review meetings.'
          }
        ]
      }
    ]
  },
  theatre: {
    id: 'theatre',
    name: 'Operating Theatre Unit',
    domains: [
      {
        id: 'theatre-infra',
        name: '1. Infrastructure and Environmental Resilience',
        items: [
          {
            id: 'theatre-inf-ups',
            name: 'UPS Power Redundancy',
            description: 'Uninterruptible Power Supply (UPS) systems are functional on all anesthesia machines and patient monitors.',
            type: 'binary',
            guidance: 'Unplug anesthesia monitor from wall to verify it stays powered on battery. Check the backup generator test logs.'
          },
          {
            id: 'theatre-inf-oxygen',
            name: 'Backup Oxygen Cylinders',
            description: 'Backup oxygen cylinders are attached to every anesthesia machine, full, and equipped with a wrench.',
            type: 'binary',
            guidance: 'Inspect the cylinder gauge to ensure pressure is >100 bar. Verify a cylinder key/wrench is physically chained to the cart.'
          },
          {
            id: 'theatre-inf-suction',
            name: 'Portable Backup Suction',
            description: 'A functional, portable, battery-operated suction machine is available in case central vacuum fails.',
            type: 'binary',
            guidance: 'Locate the portable suction unit, test the power switch, check that the battery is charged, and confirm tubing is clean.'
          },
          {
            id: 'theatre-inf-lights',
            name: 'Backup Surgical Lighting',
            description: 'Backup battery packs for the overhead surgical lights are functional.',
            type: 'binary',
            guidance: 'Turn off the main light switch to verify the emergency battery lighting activates automatically within 5 seconds.'
          }
        ]
      },
      {
        id: 'theatre-airway',
        name: '2. Anesthesia and Airway Crisis Readiness',
        items: [
          {
            id: 'theatre-air-check',
            name: 'Anesthesia Machine Checklist',
            description: 'Documented evidence that the anesthesia machine is fully tested (leak tests, alarms) at the start of every day/case.',
            type: 'scale',
            guidance: 'Score 5: Completed checklist signed for every machine daily; electronic logs checked.\nScore 3: Checks performed but logs missing signatures on 3-4 days this month.\nScore 1: Machine used without verification checks; no logbook found.'
          },
          {
            id: 'theatre-air-cart',
            name: 'Difficult Airway Cart',
            description: 'Dedicated difficult airway cart present, fully stocked (video laryngoscope, bougies, LMA, surgical airway kit), and checked daily.',
            type: 'scale',
            guidance: 'Score 5: Organized, sealed cart, daily signature log, all sizes of LMAs and bougies, surgical cricothyroidotomy kit.\nScore 3: Cart exists but lacks video laryngoscope or 1 size of LMA; checks are weekly.\nScore 1: No difficult airway cart; airway supplies scattered in general cabinets.'
          },
          {
            id: 'theatre-air-mh',
            name: 'Malignant Hyperthermia (MH) Kit',
            description: 'MH kit containing unexpired Dantrolene, sterile water for reconstitution, cold saline, and treatment algorithm is accessible.',
            type: 'scale',
            guidance: 'Score 5: Designated MH container in fridge/cabinet; >12 vials of Dantrolene, sterile water, cold saline ready; algorithm attached.\nScore 3: Dantrolene present but count is low (<6 vials), or reconstitution water is in central pharmacy.\nScore 1: No Dantrolene in stock, or expired, or staff unaware of what MH kit is.'
          },
          {
            id: 'theatre-air-reversal',
            name: 'Emergency Reversal Agents',
            description: 'Emergency reversal agents (e.g., naloxone, flumazenil, sugammadex) are immediately available in the drug cabinet.',
            type: 'scale',
            guidance: 'Score 5: Fully stocked reversal drawer in the OT suite, distinct labelling, unexpired.\nScore 3: Agents available but must be fetched from central storage, causing >5 mins delay.\nScore 1: Reversal agents out of stock; patients remain on long-term sedation/paralysis.'
          }
        ]
      },
      {
        id: 'theatre-resuscitation',
        name: '3. Resuscitation and Massive Hemorrhage',
        items: [
          {
            id: 'theatre-res-crash',
            name: 'Crash Cart and Defibrillator',
            description: 'Fully stocked crash cart positioned in common area; adult and pediatric pads present; checked daily.',
            type: 'scale',
            guidance: 'Score 5: Daily check log complete, pediatric/adult electrodes present, adrenaline/amiodarone unexpired.\nScore 3: Cart present but logs incomplete; missing pediatric pads (only adult available).\nScore 1: Cart locked with missing keys, expired meds, or defibrillator battery fails test.'
          },
          {
            id: 'theatre-res-mtp',
            name: 'Massive Transfusion Protocol (MTP)',
            description: 'MTP algorithm displayed; rapid infuser system available; protocol for O-negative release known.',
            type: 'scale',
            guidance: 'Score 5: Poster visible, rapid blood infuser warmed and tested, staff can explain O-negative emergency retrieval.\nScore 3: Protocol known, but rapid infuser is in another department, causing delay.\nScore 1: No MTP protocol; blood release takes >30 mins during catastrophic bleed.'
          },
          {
            id: 'theatre-res-hemo',
            name: 'Emergency Surgical Hemostats',
            description: 'Emergency surgical hemostats (e.g., bone wax, surgical surgicel, topical thrombin) are adequately stocked and unexpired.',
            type: 'scale',
            guidance: 'Score 5: Full drawer of diverse hemostatics in the scrub room; expire dates checked monthly.\nScore 3: Stock is low (only 1 packet of Surgicel left), or bone wax expired.\nScore 1: No hemostatic agents available; surgical team relies entirely on sutures/diathermy.'
          }
        ]
      },
      {
        id: 'theatre-checklist',
        name: '4. The WHO Surgical Safety Checklist',
        items: [
          {
            id: 'theatre-wh-signin',
            name: 'Sign-In Protocol Compliance',
            description: 'Before anesthesia induction: Patient identity, surgical site (marked), and allergy status verbally confirmed by nurse and anesthetist.',
            type: 'scale',
            guidance: 'Score 5: Observed sign-in executed verbally with patient alert; details recorded on checklist.\nScore 3: Details checked but in silence (not verbal between nurse and anesthetist); form signed retrospectively.\nScore 1: No check performed; patient induced without confirmation of site marker.'
          },
          {
            id: 'theatre-wh-timeout',
            name: 'Time-Out Protocol Compliance',
            description: 'Before skin incision: Entire team pauses to introduce themselves, confirm procedure, and discuss anticipated critical events.',
            type: 'scale',
            guidance: 'Score 5: Entire team (surgeon, nurse, anesthetist) stops work, listens, surgeon states blood loss, anesthetist states airway risk.\nScore 3: Verbal pause happens but is rushed; surgeon does not detail blood loss or critical steps.\nScore 1: No time-out performed; surgeon cuts skin while team is organizing instruments.'
          },
          {
            id: 'theatre-wh-signout',
            name: 'Sign-Out Protocol Compliance',
            description: 'Before patient leaves room: Instrument, sponge, and needle counts verbally confirmed; specimen labeled.',
            type: 'scale',
            guidance: 'Score 5: Nurse and surgeon count aloud; counts match; specimen name verified; post-op plan summarized.\nScore 3: Count performed but not verbalized aloud; specimen labeled but without double check.\nScore 1: Counts omitted or performed after patient leaves; specimen mismatch risk.'
          },
          {
            id: 'theatre-wh-culture',
            name: 'Checklist Culture and Use',
            description: 'Checklist used as an interactive communication tool, not just a "tick-box" exercise completed by one person.',
            type: 'scale',
            guidance: 'Score 5: Team actively communicates, eye contact, non-punitive speaking up encouraged.\nScore 3: Tool is used but treated as administrative chore; staff show disinterest.\nScore 1: Forms are checked off by a nurse sitting in the corner, without talking to the surgeon.'
          }
        ]
      },
      {
        id: 'theatre-ipc',
        name: '5. Infection Prevention and Sterility Breakdown',
        items: [
          {
            id: 'theatre-ipc-indicator',
            name: 'Sterilization Indicator Verification',
            description: 'Chemical indicator strips checked and verified before any sterile instrument tray is placed on the back table.',
            type: 'scale',
            guidance: 'Score 5: Scrub nurse verifies color change on external tape and internal strip, showing to surgeon.\nScore 3: Strips are in pack but sometimes thrown away without active check; minor logs missing.\nScore 1: Trays opened without verifying chemical indicator color; wet packs observed.'
          },
          {
            id: 'theatre-ipc-flash',
            name: 'Immediate-Use Sterilization (IUSS)',
            description: 'IUSS (Flash Sterilization) is restricted strictly to dropped, one-of-a-kind instruments, not used routinely.',
            type: 'scale',
            guidance: 'Score 5: Flash sterilizer logs show <1 use per month; multiple standard sets exist.\nScore 3: Flash sterilization used 2-3 times a week due to set shortage, but logs are complete.\nScore 1: Flash sterilization used routinely for entire cases due to set stock-outs; high infection risk.'
          },
          {
            id: 'theatre-ipc-traffic',
            name: 'Traffic and Door Control',
            description: 'Doors are kept closed during procedures; foot traffic in/out of the operating room is strictly minimized.',
            type: 'scale',
            guidance: 'Score 5: Automated sliding doors; doors remain shut; visitors limited; air flow pressure positive.\nScore 3: Swing doors; doors left propped open during setup; minor traffic of observers.\nScore 1: Doors open and shut >20 times per case; positive pressure lost; high traffic.'
          }
        ]
      },
      {
        id: 'theatre-competency',
        name: '6. Staff Competency and Crisis Communication',
        items: [
          {
            id: 'theatre-comp-drills',
            name: 'Crisis Simulation Drills',
            description: 'Documented evidence of routine drills for OR crises (e.g., cardiac arrest in prone position, LAST, OR fire).',
            type: 'scale',
            guidance: 'Score 5: Simulation logs show bi-annual drills with full team; fire exits clear and keys available.\nScore 3: Fire drill done but clinical crisis simulation (LAST or prone CPR) omitted.\nScore 1: No simulation logs; staff cannot locate emergency gas shut-off valves.'
          },
          {
            id: 'theatre-comp-certs',
            name: 'Staff ACLS/PALS Certifications',
            description: 'Rostered nursing and anesthesia staff hold current BLS and ACLS/PALS certifications.',
            type: 'scale',
            guidance: 'Score 5: 100% staff have active ACLS/BLS; training records folder complete.\nScore 3: 80-99% staff certified; some renewals overdue by <3 months.\nScore 1: <80% certified; anesthetist on duty has expired ACLS.'
          },
          {
            id: 'theatre-comp-handoff',
            name: 'PACU Handover Protocol',
            description: 'Standardized handover tool (e.g., SBAR) used when transferring patients to the recovery room (PACU) or ICU.',
            type: 'scale',
            guidance: 'Score 5: Anesthetist and scrub nurse accompany patient; verbal SBAR report given; PACU nurse signs handover sheet.\nScore 3: Report given verbally but unstructured; PACU nurse does not co-sign immediately.\nScore 1: Patient wheeled to PACU by porter alone; no formal clinical report transferred.'
          }
        ]
      }
    ]
  },
  neonatal: {
    id: 'neonatal',
    name: 'Neonatal Unit (NICU/SCBU)',
    domains: [
      {
        id: 'neonatal-airway',
        name: '1. Airway and Respiratory Resuscitation',
        items: [
          {
            id: 'neonatal-air-neopuff',
            name: 'T-Piece Resuscitation Devices',
            description: 'T-piece resuscitators (e.g., Neopuff) or neonatal self-inflating bags are readily available at every resuscitation station.',
            type: 'binary',
            guidance: 'Verify that Neopuff is connected to gas source, PIP/PEEP pressures calibrated (20/5 cmH2O), and bag is flexible.'
          },
          {
            id: 'neonatal-air-masks',
            name: 'Appropriate Mask Sizing',
            description: 'Appropriately sized masks (micro-premature, premature, and term sizes) are stocked and easily identifiable.',
            type: 'binary',
            guidance: 'Check resuscitation tray. Confirm presence of round silicone masks size 00, 0, and 1. Inspect for cracks.'
          },
          {
            id: 'neonatal-air-blenders',
            name: 'Oxygen Blending Availability',
            description: 'Air/oxygen blenders are functional to ensure neonates receive titrated oxygen concentrations, rather than 100% O2.',
            type: 'binary',
            guidance: 'Check that blenders are working. Verify that target oxygen saturation curves are posted above the cots.'
          },
          {
            id: 'neonatal-air-suction',
            name: 'Safe Suction Settings',
            description: 'Mechanical suction units are set to safe neonatal pressures (80-100 mmHg) to prevent mucosal trauma.',
            type: 'binary',
            guidance: 'Occlude suction tube and read the regulator gauge. Ensure it is set between 80 and 100 mmHg (never exceeds 100).'
          },
          {
            id: 'neonatal-air-surfactant',
            name: 'Surfactant Accessibility',
            description: 'Exogenous surfactant is stored appropriately (refrigerated) and administration catheters are immediately available.',
            type: 'binary',
            guidance: 'Check the pharmacy fridge for surfactant vials. Ensure expiration dates are current and catheter sets are sterile.'
          }
        ]
      },
      {
        id: 'neonatal-thermo',
        name: '2. Thermoregulation and Emergency Transport',
        items: [
          {
            id: 'neonatal-th-warmers',
            name: 'Radiant Warmers Calibration',
            description: 'Resuscitation beds/radiant warmers are pre-warmed and equipped with functional, calibrated skin temperature probes.',
            type: 'scale',
            guidance: 'Score 5: Radiant warmers heat quickly; skin probes present and calibrated; alarms tested.\nScore 3: Warmers functional but skin probes are missing, forcing manual power adjustment.\nScore 1: Warmers broken, unable to maintain stable infant temperature; no pre-heating done.'
          },
          {
            id: 'neonatal-th-premie',
            name: 'VLBW Hypothermia Prevention Pack',
            description: 'Food-grade polyethylene bags/wraps and knitted hats are stocked at the resuscitation trolley for VLBW infants.',
            type: 'scale',
            guidance: 'Score 5: Clean plastic wraps and thermal hats physically present in the resuscitation drawer.\nScore 3: Hats available but wrap is standard thin plastic, or wraps present but no hats.\nScore 1: No hypothermia prevention supplies; premature babies dried with towels only.'
          },
          {
            id: 'neonatal-th-transport',
            name: 'Functional Transport Incubator',
            description: 'Fully functional, battery-operated transport incubator is ready for immediate transfer of deteriorating neonates.',
            type: 'scale',
            guidance: 'Score 5: Transport incubator battery holds charge (>2 hours); heating works; oxygen cylinder attached.\nScore 3: Incubator works on AC power but battery is weak (holds <15 mins), causing transport risk.\nScore 1: Transport incubator broken, out of order, or missing.'
          }
        ]
      },
      {
        id: 'neonatal-fluids',
        name: '3. Medication, Fluid Safety, and Hypoglycemia',
        items: [
          {
            id: 'neonatal-fl-d10',
            name: 'Dextrose 10% Availability',
            description: '10% Dextrose (D10W) is readily available for immediate administration, and bedside glucometers are calibrated.',
            type: 'scale',
            guidance: 'Score 5: D10W bags in ward stock; glucometer tested with control solution; lancets and strips available.\nScore 3: D10W available but glucometer strips out of stock, causing delay in testing.\nScore 1: No D10W on ward; glucometer broken; hypoglycemia treatment delayed.'
          },
          {
            id: 'neonatal-fl-pumps',
            name: 'Micro-infusion Pumps',
            description: 'Functional syringe drivers and micro-infusion pumps are available to deliver precise, slow IV fluids and inotropes.',
            type: 'scale',
            guidance: 'Score 5: Multiple functional syringe pumps calibrated for low-volume flow (0.1 ml/hr); cords intact.\nScore 3: Pumps available but cords frayed, or alarms fail to trigger on occlusion.\nScore 1: No micro-pumps; neonatal fluids run via standard gravity lines (extremely high fluid overload risk).'
          },
          {
            id: 'neonatal-fl-charts',
            name: 'Weight-Based Adrenaline Charts',
            description: 'Adrenaline 1:10,000 is stocked, unexpired, and accompanied by a neonatal weight-based dosing chart on the wall/cart.',
            type: 'scale',
            guidance: 'Score 5: Adrenaline 1:10,000 vials present; color-coded weight-based dose chart pinned directly to resus cart.\nScore 3: Adrenaline present but chart is in a binder, requiring search during code.\nScore 1: Adrenaline 1:10,000 missing (only 1:1000 adult dose available), or no dosing chart.'
          },
          {
            id: 'neonatal-fl-umbilical',
            name: 'Umbilical Access Trays (UVC/UAC)',
            description: 'Sterile UVC and UAC trays are fully stocked and ready for immediate central access if peripheral IVs fail.',
            type: 'scale',
            guidance: 'Score 5: Two sterile umbilical catheter insertion packs in the unit; catheter sizes 3.5F and 5F present.\nScore 3: Packs sterile but missing specific suture types or catheter sizes.\nScore 1: No umbilical catheter packs; staff unable to achieve emergency central access.'
          }
        ]
      },
      {
        id: 'neonatal-ipc',
        name: '4. Infection Prevention and Control (IPC)',
        items: [
          {
            id: 'neonatal-ipc-hand',
            name: 'Bare Below Elbows & Handwashing',
            description: 'Strict "bare below elbows" policy; sinks dedicated to handwashing with elbow/foot-operated taps and soap.',
            type: 'scale',
            guidance: 'Score 5: 100% staff comply with bare-elbows; working elbow-taps; chlorhexidine soap; disposable towels.\nScore 3: Handwashing done but staff wear wristwatches/rings; towels occasionally run out.\nScore 1: Handwash sinks used for washing milk bottles; no soap; taps operated by hand; rings/bracelets worn.'
          },
          {
            id: 'neonatal-ipc-dedicated',
            name: 'Patient-Dedicated Equipment',
            description: 'Each incubator or cot has its own dedicated stethoscope, thermometer, and measuring tape to prevent cross-contamination.',
            type: 'scale',
            guidance: 'Score 5: Stethoscope and thermometer physically placed inside each cot; no sharing observed.\nScore 3: Thermometers shared but wiped with alcohol between babies; stethoscopes shared.\nScore 1: Single stethoscope used for the entire ward without cleaning; thermometers shared freely.'
          },
          {
            id: 'neonatal-ipc-cleaning',
            name: 'Incubator Decontamination Log',
            description: 'Strict, documented cleaning log for incubators and warmers between patients, using neonatal-safe disinfectants.',
            type: 'scale',
            guidance: 'Score 5: Weekly and between-patient cleaning logs signed and pasted on each incubator; safe wipes used.\nScore 3: Incubators cleaned but log sheets incomplete or missing dates.\nScore 1: No cleaning logs; incubators visibly dusty/dirty inside; general toxic bleach used.'
          },
          {
            id: 'neonatal-ipc-isolation',
            name: 'Infectious Neonatal Isolation',
            description: 'Physical space or operational protocol to isolate neonates admitted from outside facilities or with multi-drug resistant infections.',
            type: 'scale',
            guidance: 'Score 5: Dedicated isolation cot/room with independent nurse allocation; contact precaution signs.\nScore 3: Isolation room exists but no staff segregation; outborn babies placed near inborn babies.\nScore 1: Outborn and septic babies mixed directly with premature inborn babies in main nursery.'
          }
        ]
      },
      {
        id: 'neonatal-power',
        name: '5. Power Redundancy and Infrastructure',
        items: [
          {
            id: 'neonatal-pow-ups',
            name: 'Syringe Pump & CPAP UPS',
            description: 'All ventilators, CPAP, incubators, and syringe pumps are plugged into red UPS sockets.',
            type: 'scale',
            guidance: 'Score 5: 100% life-support devices plugged into functional red UPS outlets; backup battery tested.\nScore 3: Sockets exist but some non-critical items occupy UPS slots, or some CPAPs on general power.\nScore 1: Critical ventilators/incubators plugged into general power; power cuts shut off heaters/CPAP.'
          },
          {
            id: 'neonatal-pow-alarms',
            name: 'Physiological Monitor Alarm Settings',
            description: 'Physiological monitors have alarm limits set appropriately for neonates, and alarm fatigue is managed.',
            type: 'scale',
            guidance: 'Score 5: Alarms turned on; SpO2 limits set to 88-95% for prems; heart rate limits 100-180 bpm.\nScore 3: Alarms enabled but limits set too wide (e.g. SpO2 70-100%), or alarm volume muted.\nScore 1: Alarms disabled or silenced permanently; monitor flashes red but no sound is generated.'
          }
        ]
      },
      {
        id: 'neonatal-staffing',
        name: '6. Staffing, Competency, and Teamwork',
        items: [
          {
            id: 'neonatal-st-nrp',
            name: 'Rostered NRP Certified Providers',
            description: 'Rostered nurses and doctors hold current, verified certification in NRP (Neonatal Resuscitation Program).',
            type: 'scale',
            guidance: 'Score 5: Clinical registry verifies 100% of duty staff are NRP certified; certificates on file.\nScore 3: >75% staff certified; some night shifts have only 1 certified nurse for 20 babies.\nScore 1: <50% staff certified; no one on shift has active NRP or HBB training.'
          },
          {
            id: 'neonatal-st-drills',
            name: 'Neonatal Code Simulations',
            description: 'Documented log of recent multidisciplinary simulation drills (e.g., extubation, CPAP failure, resuscitation).',
            type: 'scale',
            guidance: 'Score 5: Monthly simulation drills logged; attendance roster includes pediatricians and nurses.\nScore 3: Drills happen but only once a year; logs missing details on debrief.\nScore 1: No drills performed; staff panic or show confusion during respiratory emergency.'
          },
          {
            id: 'neonatal-st-escalation',
            name: 'Pediatrician Escalation Roster',
            description: 'Clear, visible duty roster detailing pediatricians/neonatologists on call, with direct emergency numbers.',
            type: 'scale',
            guidance: 'Score 5: Roster laminated and posted at nursing desk; direct phone numbers work; backup contact listed.\nScore 3: Roster exists but numbers are out of date, forcing staff to call switchboard.\nScore 1: No visible roster; staff spend >10 mins searching for call list during crisis.'
          }
        ]
      },
      {
        id: 'neonatal-family',
        name: '7. Family Integration in Crisis',
        items: [
          {
            id: 'neonatal-fam-update',
            name: 'Crisis Family Communications',
            description: 'Structured approach to update parents rapidly when a neonate\'s condition suddenly deteriorates.',
            type: 'scale',
            guidance: 'Score 5: Doctor updates parents in a quiet room within 30 mins of code; mother allowed to see baby.\nScore 3: Updates given but in corridors; parents report feeling excluded or ignored during resuscitation.\nScore 1: Parents left in waiting room for hours without updates; child expires before family is informed.'
          },
          {
            id: 'neonatal-fam-consent',
            name: 'Emergency Intervention Consents',
            description: 'Streamlined consent processes in place for emergency procedures (blood transfusions, UVC) maintaining ethical standards.',
            type: 'scale',
            guidance: 'Score 5: Standard emergency consent forms pre-signed at admission or quickly processed.\nScore 3: Verbal consent obtained but documentation delayed, or consent form is confusing.\nScore 1: Emergency procedures delayed due to rigid, non-streamlined consent protocols.'
          },
          {
            id: 'neonatal-fam-bereavement',
            name: 'Bereavement Support Protocol',
            description: 'Designated quiet room and clear protocols for providing emotional support/privacy to grieving families.',
            type: 'scale',
            guidance: 'Score 5: Quiet counseling room; memory box offered; private time with deceased infant; counseling leaflet.\nScore 3: Quiet room available but occupied; staff support is warm but unstructured.\nScore 1: Parents told of death at nursing counter; body wrapped in front of other mothers; no privacy.'
          }
        ]
      }
    ]
  },
  paediatric: {
    id: 'paediatric',
    name: 'Paediatric General Ward',
    domains: [
      {
        id: 'paediatric-early',
        name: '1. Early Recognition and Deterioration Monitoring',
        items: [
          {
            id: 'paediatric-ear-pews',
            name: 'PEWS Chart Utilization',
            description: 'Validated, age-specific PEWS (Paediatric Early Warning Score) chart utilized for every patient.',
            type: 'binary',
            guidance: 'Verify that charts match the child\'s age group. Check if scores are calculated correctly from heart rate, respiratory rate, and distress.'
          },
          {
            id: 'paediatric-ear-escalation',
            name: 'PEWS Escalation Pathways',
            description: 'Documented, visible escalation protocol when a PEWS score reaches an alert threshold.',
            type: 'binary',
            guidance: 'Look at the chart footer or wall posters. Confirm that PEWS score of 3 triggers resident review; 5 triggers rapid response.'
          },
          {
            id: 'paediatric-ear-parent',
            name: 'Parental Concern Integration',
            description: 'Parental concern is explicitly included as a scoring/escalation criterion on the observation chart.',
            type: 'binary',
            guidance: 'Check if there is a check-box for "Parent concerned" on the PEWS chart that automatically triggers clinical review.'
          }
        ]
      },
      {
        id: 'paediatric-resuscitation',
        name: '2. Resuscitation and Weight-Based Readiness',
        items: [
          {
            id: 'paediatric-res-broselow',
            name: 'Color-Coded Resuscitation Tape',
            description: 'Pediatric crash cart is strictly organized using a color-coded, length-based resuscitation tape (e.g., Broselow).',
            type: 'scale',
            guidance: 'Score 5: Cart drawers color-coded; Broselow tape clean and on top; staff can find size immediately.\nScore 3: Broselow tape present, but drawers are not color-coded, leading to search delays.\nScore 1: No length-based tape; equipment not organized by size/weight.'
          },
          {
            id: 'paediatric-res-sizes',
            name: 'Complete Equipment Sizing Spectrum',
            description: 'Resuscitation trolley contains a full spectrum of equipment sizes (infant to adolescent) for airways, cuffs, and cannulas.',
            type: 'scale',
            guidance: 'Score 5: All sizes of bag-valve-masks, BP cuffs, and IV cannulas (24G to 18G) verified and stocked.\nScore 3: Infant and school-age sizes present, but adolescent or neonate sizes out of stock.\nScore 1: Severe equipment sizing gaps; only adult sizes found in the ward emergency box.'
          },
          {
            id: 'paediatric-res-io',
            name: 'Intraosseous (IO) Access Readiness',
            description: 'Pediatric IO needles and a functional IO drill/driver are immediately available in the crash cart.',
            type: 'scale',
            guidance: 'Score 5: IO driver in case; needles of sizes 15mm, 25mm, 45mm sealed and unexpired; gel pads ready.\nScore 3: IO needles present but manual driver only (no drill), or drill battery low.\nScore 1: No IO access equipment; staff rely solely on difficult peripheral IV access.'
          },
          {
            id: 'paediatric-res-defib',
            name: 'Pediatric Defibrillation Electrodes',
            description: 'Defibrillator has pediatric pads present; staff trained on weight-based joule settings.',
            type: 'scale',
            guidance: 'Score 5: Pediatric paddle adaptors or sealed pediatric pads present; dosing sticker on device.\nScore 3: Pads present but close to expiry, or staff show hesitation on choosing pediatric energy doses.\nScore 1: Only adult pads present; defibrillator cannot safely shock infants.'
          }
        ]
      },
      {
        id: 'paediatric-respiratory',
        name: '3. Respiratory & Sepsis Emergency Management',
        items: [
          {
            id: 'paediatric-resp-flow',
            name: 'Bedside Oxygen & Nebulizer Access',
            description: 'Functional oxygen flowmeters, correct-sized nasal cannulas, non-rebreathers, and nebulizers are readily available.',
            type: 'scale',
            guidance: 'Score 5: Working wall flowmeter; paediatric masks/nasal prongs at bedside; nebulizer kit sterile.\nScore 3: Oxygen working but only adult masks available, or nebulizer must be shared between wards.\nScore 1: Flowmeters broken; no oxygen cylinders; non-rebreather masks missing.'
          },
          {
            id: 'paediatric-resp-asthma',
            name: 'Asthma and Croup Pathways',
            description: 'Clear, step-wise pathways for acute severe asthma and croup visible, with rapid access to bronchodilators/corticosteroids.',
            type: 'scale',
            guidance: 'Score 5: Printed algorithms at nursing desk; spacer devices (e.g. Volumatic) and drugs (salbutamol, dexamethasone) stocked.\nScore 3: Pathways known, but spacer devices out of stock, forcing face-mask nebulization.\nScore 1: No standardized asthma/croup pathway; severe delays in administering steroids.'
          },
          {
            id: 'paediatric-resp-sepsis',
            name: 'Pediatric Sepsis Six Protocol',
            description: 'Active protocol for recognizing pediatric sepsis, ensuring IV antibiotics and fluid resuscitation within the golden hour.',
            type: 'scale',
            guidance: 'Score 5: Written Sepsis Six checklist; emergency antibiotic drawer; standard fluid bolus guides (20ml/kg).\nScore 3: Sepsis protocol exists but bolus calculation leads to hesitation; antibiotic administration takes >2 hours.\nScore 1: Sepsis not recognized early; no emergency antibiotic access; fluid boluses calculated incorrectly.'
          }
        ]
      },
      {
        id: 'paediatric-fluids',
        name: '4. Medication and Fluid Safety',
        items: [
          {
            id: 'paediatric-fl-weight',
            name: 'Admission Weight Verification',
            description: 'Every child weighed on admission using calibrated scales; weight recorded in kilograms prominently on charts.',
            type: 'scale',
            guidance: 'Score 5: Calibration log of scales complete; 100% of drug charts have weight in kg written in red ink.\nScore 3: Children weighed, but weight written in pounds or missing on 10% of charts.\nScore 1: No scales on ward; weights estimated verbally; medications prescribed without weight verification.'
          },
          {
            id: 'paediatric-fl-double',
            name: 'Dual-Clinician Verification',
            description: 'Strict adherence to dual-clinician independent verification for all high-risk medications, IV fluids, and weight-based doses.',
            type: 'scale',
            guidance: 'Score 5: Two signatures required and verified on all pediatric drug sheets; calculation worksheets attached.\nScore 3: Verbal check done, but second signature missing on >20% of administrations.\nScore 1: Nurses calculate and administer medications (e.g., gentamycin, insulin) completely alone.'
          },
          {
            id: 'paediatric-fl-buretrol',
            name: 'Pediatric Infusion Sets (Buretrol)',
            description: 'Pediatric-specific IV fluid bags (500ml) or Buretrol/burette sets utilized to prevent accidental fluid overload.',
            type: 'scale',
            guidance: 'Score 5: 100% pediatric IV lines run through Buretrol chambers or microbore infusion pumps.\nScore 3: Buretrols available but occasionally bypassed, running directly from 1000ml bags.\nScore 1: No Buretrols or micro-pumps; children run on adult 1000ml gravity sets (danger of volume crash).'
          }
        ]
      },
      {
        id: 'paediatric-safeguarding',
        name: '5. Safeguarding and Ward Security',
        items: [
          {
            id: 'paediatric-saf-pink',
            name: 'Child Abduction Protocol (Code Pink)',
            description: 'Clear, rehearsed protocol for responding to suspected child abduction, including immediate exit lockdown.',
            type: 'scale',
            guidance: 'Score 5: Written Code Pink protocol; ward doors lock instantly; staff can describe roles during drills.\nScore 3: Protocol exists but exits do not lock automatically; drills have not occurred in 12 months.\nScore 1: No abduction policy; anyone can walk out with a child; security has no instructions.'
          },
          {
            id: 'paediatric-saf-access',
            name: 'Access Control and Visitor Logs',
            description: 'Ward doors secured (keypad/buzzer); strict visitor logging system in place.',
            type: 'scale',
            guidance: 'Score 5: Keypad entry working; ward doors locked 24/7; visitor badges verified; single entry point.\nScore 3: Locked door buzzer works but code is written on the wall; visitor book exists but columns blank.\nScore 1: Ward doors left propped open; visitors enter freely without check or registry.'
          },
          {
            id: 'paediatric-saf-protection',
            name: 'Child Protection Reporting Pathway',
            description: 'Staff trained to recognize Non-Accidental Injury (NAI) or abuse; clear reporting pathway to safeguarding lead.',
            type: 'scale',
            guidance: 'Score 5: Safeguarding flowchart visible; referral forms stocked; staff know NAI indicators (e.g. cigarette burns).\nScore 3: Staff know pathway but referral forms out of stock; safeguarding lead contact number incorrect.\nScore 1: No safeguarding training; staff ignore suspected abuse, claiming it is a family matter.'
          }
        ]
      },
      {
        id: 'paediatric-ipc',
        name: '6. Infection Prevention and Control (IPC)',
        items: [
          {
            id: 'paediatric-ipc-isolation',
            name: 'Viral Outbreak Isolation Capacity',
            description: 'Designated isolation rooms with independent ventilation or strict contact precautions for contagious illnesses (measles, RSV).',
            type: 'scale',
            guidance: 'Score 5: Isolation rooms with negative pressure or anterooms; visual alert cards on door; dedicated PPE cart.\nScore 3: Room exists but has shared bathroom; contact precaution signs are handwritten/incomplete.\nScore 1: Septic/measles children mixed in open ward with post-op/immunosuppressed children.'
          },
          {
            id: 'paediatric-ipc-toys',
            name: 'Communal Toy Decontamination Log',
            description: 'Strict cleaning schedule for the playroom and communal toys using non-toxic disinfectants.',
            type: 'scale',
            guidance: 'Score 5: Daily cleaning log signed by cleaning supervisor; play coordinator confirms toys sanitized after use.\nScore 3: Playroom cleaned weekly; toys wiped but no logbook maintained.\nScore 1: Toys dirty, sticky; playroom has no cleaning routine; high cross-infection risk.'
          },
          {
            id: 'paediatric-ipc-vax',
            name: 'Immunization Screening on Admission',
            description: 'Vaccination status checked and documented for every child to identify vaccine-preventable outbreaks.',
            type: 'scale',
            guidance: 'Score 5: "Immunization Status" check box filled on 100% of charts; catch-up clinics referral working.\nScore 3: Immunization checked verbally but card not reviewed or documented.\nScore 1: Vaccination history ignored; measles status unknown during outbreak season.'
          }
        ]
      },
      {
        id: 'paediatric-competency',
        name: '7. Staff Competency and Team Dynamics',
        items: [
          {
            id: 'paediatric-comp-pals',
            name: 'PALS Certified Shift Coverage',
            description: 'Shift roster ensures at least one staff member on every shift holds current PALS or EPALS certification.',
            type: 'scale',
            guidance: 'Score 5: Duty rota shows highlight of PALS certified lead; 100% shifts covered; certificates posted.\nScore 3: PALS coverage at 80% (some weekend night shifts lack PALS nurse; pediatrician on call).\nScore 1: Roster doesn\'t track PALS; shifts frequently run without any certified pediatric resuscitation provider.'
          },
          {
            id: 'paediatric-comp-mock',
            name: 'Pediatric Mock Code Drills',
            description: 'Log of regular, unannounced pediatric simulation drills on the ward (seizure, anaphylaxis, choking).',
            type: 'scale',
            guidance: 'Score 5: Monthly surprise drills run by QI lead; debriefing logs show timing and performance.\nScore 3: Drills run twice a year; only morning shift staff participate; no formal log.\nScore 1: No drills performed; staff report feeling unprepared for a choking or seizing child.'
          }
        ]
      }
    ]
  }
};
