export type Source = { label: string; publisher: string; url: string; kind: 'Official' | 'Rights group' | 'Media' | 'Court record' }
export type Case = {
  id: string; name: string; age?: number; date: string; place: string; county: string; wave: string;
  status: 'Confirmed death' | 'Death confirmed · responsibility alleged' | 'Disputed circumstances';
  summary: string; facts: string[]; allegation?: string; official: string; investigation: string; sources: Source[]
}

const HRW23 = 'https://www.hrw.org/report/2024/11/25/unchecked-injustice/kenyas-suppression-2023-anti-government-protests'
const KNCHR24 = 'https://www.knchr.org/Articles/ArtMID/2432/ArticleID/1200/Update-on-the-Status-of-Human-Rights-in-Kenya-during-the-Anti-Finance-Bill-Protests-Monday-1st-July-2024'
const HRW24 = 'https://www.hrw.org/news/2024/11/05/kenya-security-forces-abducted-killed-protesters'
const AMN25 = 'https://www.amnestykenya.org/june-2025-issue-of-the-amnesty-kenya-gazette-2/'

export const cases: Case[] = [
  {
    id:'robert-ochieng', name:'Robert Ochieng', age:19, date:'2023-03-20', place:'Maseno, Kisumu', county:'Kisumu', wave:'2023 cost-of-living protests',
    status:'Death confirmed · responsibility alleged', summary:'A university student fatally shot during demonstrations near Maseno University.',
    facts:['Human Rights Watch and Amnesty documented his death during the 20 March demonstrations.','Witness accounts collected by rights groups described police firing live ammunition.'],
    allegation:'Rights investigators alleged an officer shot Ochieng. The archive has not located a final judicial finding assigning responsibility.',
    official:'IPOA told HRW and Amnesty it opened investigations into deaths connected to the 2023 protests.',
    investigation:'Investigation reported; no public prosecution outcome located.',
    sources:[{label:'Unchecked Injustice — 2023 protests',publisher:'Human Rights Watch',url:HRW23,kind:'Rights group'}]
  },
  {
    id:'douglas-kalasinga', name:'Douglas Kalasinga (“Sinko”)', age:28, date:'2023-07-20', place:'Kawangware, Nairobi', county:'Nairobi', wave:'2023 cost-of-living protests',
    status:'Death confirmed · responsibility alleged', summary:'A motorcycle operator and online creator killed in Kawangware during a protest crackdown.',
    facts:['HRW identified Kalasinga by name and interviewed a witness to the shooting.','The incident occurred during the July 2023 anti-government protests.'],
    allegation:'A witness told HRW police shot him. No final court determination is cited.',
    official:'IPOA said it investigated 67 deaths from the March–July 2023 protests.',
    investigation:'Investigation reported; accountability outcome not publicly established.',
    sources:[{label:'Unchecked Injustice — case evidence',publisher:'Human Rights Watch',url:HRW23,kind:'Rights group'}]
  },
  {
    id:'rex-masai', name:'Rex Kanyike Masai', age:29, date:'2024-06-20', place:'Moi Avenue, Nairobi', county:'Nairobi', wave:'2024 Finance Bill protests',
    status:'Death confirmed · responsibility alleged', summary:'The first widely documented fatality of the 2024 anti-Finance Bill demonstrations.',
    facts:['His death on 20 June was publicly documented by rights groups and later named in Kenya’s National Assembly.','Reporting and video evidence placed the shooting during demonstrations in central Nairobi.'],
    allegation:'Witnesses and rights groups attribute the fatal shot to police. Responsibility remains a matter for the investigative and judicial process.',
    official:'IPOA opened an investigation; the National Police Service said the circumstances would be investigated.',
    investigation:'IPOA investigation reported; no final judgment located.',
    sources:[
      {label:'Finance Bill 2024: end repression',publisher:'Kenya Human Rights Commission',url:'https://khrc.or.ke/press-release/finance-bill-2024-ruto-regime-must-end-repression-of-peaceful-protesters/page/2/',kind:'Rights group'},
      {label:'National Assembly Hansard, 6 Aug 2024',publisher:'Parliament of Kenya',url:'https://www.parliament.go.ke/sites/default/files/2024-08/Hansard%20Report%20-%20Tuesday%2C%206th%20August%202024%20%28P%29.pdf',kind:'Official'}
    ]
  },
  {
    id:'evans-kiratu', name:'Evans Kiratu', age:21, date:'2024-06-21', place:'Kenyatta National Hospital, Nairobi', county:'Nairobi', wave:'2024 Finance Bill protests',
    status:'Disputed circumstances', summary:'Died in hospital after being found injured during the demonstrations.',
    facts:['KHRC documented his death and linked it to injuries sustained during the protests.','His name appears in the National Assembly record memorialising protest victims.'],
    allegation:'KHRC reported that witnesses said a tear-gas canister struck him before officers assaulted him. This account is an allegation, not a court finding.',
    official:'Named in parliamentary debate; no specific police account located in the cited record.',
    investigation:'No publicly reported case-specific outcome located.',
    sources:[
      {label:'Finance Bill 2024: end repression',publisher:'Kenya Human Rights Commission',url:'https://khrc.or.ke/press-release/finance-bill-2024-ruto-regime-must-end-repression-of-peaceful-protesters/page/2/',kind:'Rights group'},
      {label:'National Assembly Hansard',publisher:'Parliament of Kenya',url:'https://www.parliament.go.ke/sites/default/files/2024-08/Hansard%20Report%20-%20Tuesday%2C%206th%20August%202024%20%28P%29.pdf',kind:'Official'}
    ]
  },
  {
    id:'kennedy-onyango', name:'Kennedy Onyango Ouma', age:12, date:'2024-06-27', place:'Ongata Rongai, Kajiado', county:'Kajiado', wave:'2024 Finance Bill protests',
    status:'Death confirmed · responsibility alleged', summary:'A 12-year-old killed by gunfire in Ongata Rongai during anti-Finance Bill unrest.',
    facts:['Missing Voices records his age, location, date and manner of death.','KNCHR counted 39 protest-related deaths nationally by 1 July 2024.'],
    allegation:'Public reporting attributes the shot to police action during the protests; no final judicial finding is cited here.',
    official:'KNCHR included deaths and injuries from the nationwide protests in its monitoring.',
    investigation:'No public case-specific prosecution outcome located.',
    sources:[
      {label:'Verified victim record',publisher:'Missing Voices Coalition',url:'https://www.missingvoices.or.ke/index.php/voices?order=field_date_of_incident&page=14&search=&sort=desc',kind:'Rights group'},
      {label:'Status of human rights, 1 July 2024',publisher:'KNCHR',url:KNCHR24,kind:'Official'}
    ]
  },
  {
    id:'albert-ojwang', name:'Albert Ojwang', age:31, date:'2025-06-08', place:'Central Police Station, Nairobi', county:'Nairobi', wave:'2025 accountability protests',
    status:'Confirmed death', summary:'A teacher and online commentator who died while held at Central Police Station.',
    facts:['Ojwang was arrested in Homa Bay and transferred to Nairobi, where he died in police custody.','A post-mortem reported head injuries, neck compression and multiple soft-tissue injuries, contradicting the initial police suicide account.'],
    allegation:'Prosecutors allege officers and civilians murdered Ojwang. The accused have pleaded not guilty; guilt has not been determined.',
    official:'The Inspector-General acknowledged the initial police account was incorrect. Six accused were later charged with murder.',
    investigation:'Active criminal case; accused pleaded not guilty.',
    sources:[
      {label:'Statement on death in custody',publisher:'Amnesty International Kenya',url:'https://www.amnestykenya.org/statement-on-the-death-of-albert-ojwang-in-police-custody-in-kenya/',kind:'Rights group'},
      {label:'June 2025 Gazette — case update',publisher:'Amnesty International Kenya',url:AMN25,kind:'Rights group'}
    ]
  },
  {
    id:'boniface-kariuki', name:'Boniface Mwangi Kariuki', age:22, date:'2025-06-30', place:'Kenyatta National Hospital, Nairobi', county:'Nairobi', wave:'2025 accountability protests',
    status:'Confirmed death · responsibility alleged', summary:'A mask vendor shot at close range during 17 June demonstrations; he died in hospital two weeks later.',
    facts:['Video documented a police officer shooting Kariuki in the head at close range.','He was treated at Kenyatta National Hospital and died on 30 June.'],
    allegation:'Two officers were arrested and arraigned in connection with the shooting. Criminal responsibility is for the court to determine.',
    official:'Authorities arrested two police officers after the shooting.',
    investigation:'Court proceedings reported; final outcome not located.',
    sources:[{label:'June 2025 Gazette — Boniface Kariuki',publisher:'Amnesty International Kenya',url:AMN25,kind:'Rights group'}]
  },
  {
    id:'bridget-njoki', name:'Bridget Njoki', age:12, date:'2025-07-07', place:'Ndumberi, Kiambu', county:'Kiambu', wave:'2025 Saba Saba protests',
    status:'Death confirmed · responsibility alleged', summary:'A child killed by a bullet while watching television inside her family home during Saba Saba protests.',
    facts:['A coalition of Kenyan rights organisations named Bridget and documented her death.','The coalition reported nationwide fatalities in at least nine counties.'],
    allegation:'The source links her death to lethal force during the protests. The origin of the bullet requires a conclusive forensic or judicial finding.',
    official:'The cited joint statement called for independent investigations and accountability.',
    investigation:'Publicly unresolved in the cited record.',
    sources:[{label:'Aftermath of Saba Saba demonstrations',publisher:'Police Reforms Working Group',url:'https://www.amnestykenya.org/joint-statement-on-the-aftermath-of-the-saba-saba-demonstrations-and-ngong-investigative-findings/',kind:'Rights group'}]
  }
]

export const waves = [
  {year:'2023',title:'Cost-of-living protests',count:'67 deaths investigated',detail:'Opposition-led demonstrations ran from March through July. IPOA told HRW and Amnesty it had investigated 67 deaths; the rights groups documented alleged unlawful police force and found no prosecutions by late 2024.',source:HRW23},
  {year:'2024',title:'Reject Finance Bill',count:'39 deaths by 1 July',detail:'Youth-led demonstrations began on 18 June. After Parliament passed the bill on 25 June, crowds entered Parliament and police used lethal force. President Ruto later declined assent.',source:KNCHR24},
  {year:'2025',title:'Accountability & Saba Saba',count:'38 deaths by 11 July',detail:'Protests after Albert Ojwang’s death, the 25 June anniversary and Saba Saba spread nationwide. A rights coalition reported 38 deaths and more than 500 injuries by 11 July.',source:'https://www.amnestykenya.org/joint-statement-on-the-aftermath-of-the-saba-saba-demonstrations-and-ngong-investigative-findings/'}
]

export const sourceCount = new Set(cases.flatMap(c => c.sources.map(s => s.url))).size
