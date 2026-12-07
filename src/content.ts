/**
 * All text on the site lives here.
 *
 * - `site` holds facts that are the same in every language (address, phone, email, URLs).
 * - `clinicalData` holds the study numbers (language-independent); labels are in the dictionaries.
 * - `dictionaries` holds the copy per language: `en`, `hy` (Armenian), `ru` (Russian).
 *   `satisfies Dictionary` makes TypeScript flag any missing key.
 * - The language comes from the URL: `/` = English, `/hy/` = Armenian, `/ru/` = Russian.
 *   The build writes `hy/index.html` and `ru/index.html` with translated meta tags (vite.config.ts).
 *
 * Product facts come from the manufacturer's catalogue (Masport.pdf in the project folder).
 */

export const site = {
  /** Public URL of the deployed site. Used for absolute Open Graph and hreflang links. Leave empty for relative links. */
  url: 'https://esteline.am/',
  company: 'Esteline LLC',
  address: ['25, 11A building, Kievyan street', 'Arabkir 0028, Yerevan, Armenia'],
  phone: { display: '+374 93 899524', href: 'tel:+37493899524' },
  email: 'info@esteline.am',
  year: 2026,
  /**
   * Contact form delivery. The site is static, so a form service sends the messages by email.
   * Formspree: endpoint 'https://formspree.io/f/<id>', accessKey ''.
   * Web3Forms:  endpoint 'https://api.web3forms.com/submit', accessKey '<key>'.
   * Left empty, the form opens the visitor's mail app with the message filled in.
   */
  form: { endpoint: '', accessKey: '' },
} as const

/** Phase III trial vs Dysport®: responders (%) by day, and adverse effects (% of patients). */
export const clinicalData = {
  days: [30, 60, 90, 120],
  medport: [85.45, 80, 80, 65.57],
  dysport: [85.68, 84.12, 80.92, 68.86],
  /** [Medport %, Dysport %], same order as `clinical.phase3.safetyRows`. */
  adverse: [
    [8.15, 8.57],
    [2.22, 1.9],
    [2.96, 2.86],
    [1.48, 1.9],
    [1.48, 2.86],
    [0.74, 0],
  ],
  pValue: '0.91',
} as const

/** Reconstitution table, same order in every language. */
export const dosingData = [
  { strength: '500', solvent: 2.5, conc: 20 },
  { strength: '300', solvent: 1.5, conc: 20 },
  { strength: '150', solvent: 1, conc: 15 },
] as const

const en = {
  meta: {
    title: 'Medport® botulinum toxin type A | Esteline',
    description:
      'Medport® is a freeze-dried botulinum toxin type A in 150, 300 and 500 unit vials from Esteline LLC, Yerevan, Armenia. Indications, dosing, clinical data and safety information for healthcare professionals.',
    ogImageAlt: 'The Medport® 500 box',
  },
  nav: {
    home: 'Esteline home',
    main: 'Main',
    links: [
      { href: '#products', label: 'Products' },
      { href: 'medical/', label: 'Medical information' },
      { href: 'about/', label: 'About us' },
    ],
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
  },
  gate: {
    title: 'For healthcare professionals',
    body: 'This website contains information about Medport®, a prescription-only medicine. It is intended for doctors, pharmacists and other healthcare professionals.',
    question: 'Are you a healthcare professional?',
    yes: 'Yes, I am a healthcare professional',
    no: 'No',
    deniedTitle: 'This information is not intended for you',
    denied: 'Medport® is a prescription-only medicine. Please talk to your doctor about treatment options.',
    back: 'Back',
  },
  hero: {
    wordmark: 'Medport',
    pill: 'Clostridium botulinum toxin type A',
    lede: 'Freeze-dried botulinum toxin type A in 150, 300 and 500 unit vials, from Esteline in Yerevan.',
    primary: { href: '#products', label: 'See the products' },
    secondary: { href: 'contact/', label: 'Order now' },
    note: 'Prescription-only medicine. The information on this site is for healthcare professionals.',
    cue: 'Scroll to open the box',
  },
  inside: {
    title: 'Inside every box',
    body: 'One vial of Medport as a sterile freeze-dried powder, and one vial of preservative-free sodium chloride 0.9% to reconstitute it.',
    specs: [
      ['Form', 'Lyophilized powder for solution for injection'],
      ['Solvent', 'Sodium chloride 0.9%, one vial'],
      ['Route', 'Intramuscular injection'],
    ],
  },
  vial: {
    title: 'The vial',
    body: 'A sterile, highly purified botulinum toxin type A–haemagglutinin complex, with no antimicrobial preservative.',
    specs: [
      ['Active ingredient', 'Clostridium botulinum toxin type A'],
      ['Excipients', 'Human albumin, lactose'],
      ['Strengths', '150, 300 or 500 units per vial'],
    ],
  },
  products: {
    title: 'Our products',
    body: 'Medport comes in three strengths, each with its own color. Pick one and open the box.',
    listLabel: 'Choose a product',
    items: [
      { name: 'Medport®', units: '150 units per vial' },
      { name: 'Medport®', units: '300 units per vial' },
      { name: 'Medport®', units: '500 units per vial' },
    ],
    selected: 'Selected',
    view: 'View',
    open: 'Open the box',
    close: 'Close the box',
    turnLeft: 'Turn box left',
    turnRight: 'Turn box right',
    prev: 'Previous product',
    next: 'Next product',
    hintDrag: 'You can also drag the box to turn it.',
    hintSwipe: 'Swipe the box to switch product.',
    hintNo3d: '3D view is not available in this browser.',
    status: (strength: string, open: boolean) => `Medport® ${strength} selected. Box ${open ? 'open' : 'closed'}.`,
  },
  handling: {
    title: 'Storage and handling',
    items: [
      { icon: 'thermo', value: '2–8 °C', text: 'Store in a refrigerator' },
      { icon: 'drop', value: 'NaCl 0.9%', text: 'Solvent supplied in the box' },
      { icon: 'clock', value: '8 h', text: 'Use within 8 hours of reconstitution' },
      { icon: 'shield', value: 'Rx', text: 'Prescription-only medicine' },
    ],
    note: 'Keep out of the reach of children. Always follow the package leaflet.',
  },
  info: {
    meta: {
      title: 'Medical information | Medport®',
      description:
        'Medport® indications, dosing and reconstitution, onset and duration, clinical studies and safety information for healthcare professionals.',
    },
    title: 'Medical information',
    lede: 'Everything a prescriber needs about Medport®, one topic at a time.',
    tabsLabel: 'Topics',
    tabs: ['Indications', 'Dosing', 'Onset', 'Clinical data', 'Safety'],
    kicker: 'Medical information for healthcare professionals',
    indications: {
      title: 'Indications',
      body: 'Medport® is an acetylcholine release inhibitor and neuromuscular blocking agent, used to treat disorders caused by muscle spasm.',
      groups: [
        { title: 'Aesthetics', items: ['Glabellar lines'] },
        {
          title: 'Neurology',
          items: [
            'Cervical dystonia',
            'Blepharospasm and hemifacial spasm',
            'Upper limb spasticity: flexed elbow, clenched fist, flexed wrist',
            'Lower limb spasticity: equinovarus foot, plantar flexed foot and ankle, flexed toes',
          ],
        },
        { title: 'Dermatology and urology', items: ['Primary hyperhidrosis', 'Urinary incontinence'] },
      ],
      mechanismTitle: 'Mechanism of action',
      mechanism:
        'Botulinum toxin type A blocks cholinergic transmission at the neuromuscular junction by preventing the release of acetylcholine. It binds rapidly and with high affinity to the presynaptic nerve membrane. At therapeutic doses, intramuscular injection produces a partial chemical denervation and a localized reduction in muscle activity.',
    },
    dosing: {
      title: 'Dosage and administration',
      body: 'Reconstitute each vial with preservative-free sodium chloride 0.9%. Volumes and final concentrations recommended by the manufacturer:',
      cols: ['Presentation', 'Solvent per vial', 'Final concentration'],
      ml: 'mL',
      per: 'U / 0.1 mL',
    },
    onset: {
      title: 'Onset and duration',
      body: 'The effect begins about 1 week after injection and reaches its peak at about 4 weeks. It lasts about 4–6 months.',
      steps: [
        { when: 'Day 1', text: 'Injection' },
        { when: 'Week 1', text: 'Effect begins' },
        { when: 'Weeks 2–3', text: 'Follow-up visit to evaluate the result' },
        { when: 'Week 4', text: 'Peak effect' },
        { when: 'Week 12+', text: 'Another dose can be given if needed' },
      ],
    },
    clinical: {
      title: 'Clinical studies',
      body: 'Botulinum toxin type A in this formulation was studied in preclinical, phase I/II and phase III trials at Razi Hospital, a dermatology reference hospital.',
      phase3: {
        title: 'Phase III: glabellar lines, compared with Dysport®',
        text: 'Double-blind, randomized, comparative trial, June–September 2013. Patients with moderate to severe glabellar lines received 50 units of Medport® or Dysport® (abobotulinumtoxinA) as 5 injections of 10 units into the procerus and corrugator muscles.',
        facts: [
          ['Patients', '301 screened, 262 enrolled (127 Medport®, 135 Dysport®)'],
          ['Mean age', '38 ± 8.9 years (Medport®), 40 ± 9.7 years (Dysport®); about 81% women'],
          ['Responder', 'Improvement of at least 2 grades on both investigator and patient assessment'],
        ],
        chartTitle: 'Responders by day after injection',
        day: 'Day',
        legend: ['Medport®', 'Dysport®'],
        safetyTitle: 'Adverse effects (% of patients)',
        safetyCols: ['Adverse effect', 'Medport®', 'Dysport®'],
        safetyRows: [
          'Headache',
          'Drowsiness',
          'Drooping eyelids',
          'Rhinorrhea',
          'Headache with rhinorrhea',
          'Headache with drooping eyelids',
        ],
        pValue: 'P value',
        conclusion:
          'At 50 units, Medport® was as effective and as safe as Dysport®. Side effects were mild and transient and needed no treatment.',
      },
      phase12: {
        title: 'Phase I/II: healthy volunteers',
        text: 'Safety and efficacy of intramuscular injection at 10, 20, 40 and 60 units, 3 to 5 injection sites, assessed on the Glabellar Line Severity Scale (registration IRCT201201154536N2).',
        points: [
          'A therapeutic effect was seen at all four doses. The effect was dose-dependent, with the most complete response at 60 units.',
          'No serious adverse events. Reported events (1 headache, 1 injection-site pain in 12 subjects) were transient.',
        ],
      },
      preclinical: {
        title: 'Preclinical study',
        text: 'Efficacy and safety after parenteral administration in rabbits (3 groups) and rats (6 groups) raised no concern for studies in humans.',
      },
    },
    safety: {
      title: 'Safety information',
      contraTitle: 'Contraindications',
      contra: [
        'Known allergy to any botulinum toxin product, such as Myobloc®, Dysport® or Botox®',
        'Allergy to cow’s milk protein or to any component of Medport®',
        'Neuromuscular, cardiac or pulmonary disorders',
        'Infection at the proposed injection site',
      ],
      populationsTitle: 'Use in specific populations',
      populations: [
        {
          title: 'Pregnancy',
          text: 'There are no adequate studies in pregnant women. Use only if the potential benefit justifies the potential risk to the fetus.',
        },
        {
          title: 'Breastfeeding',
          text: 'There are no data on the presence of botulinum toxin in human milk, or on its effects on the breastfed child or on milk production.',
        },
        {
          title: 'Children',
          text: 'Not recommended under 18 years for cervical dystonia, glabellar lines, blepharospasm, hemifacial spasm, primary hyperhidrosis and urinary incontinence, or under 2 years for limb spasticity.',
        },
      ],
      note: 'This summary does not replace the package leaflet. Read the full prescribing information before use.',
    },
  },
  company: {
    title: 'Esteline',
    body: 'Esteline has produced biotechnology medicines and vaccines since 2007. Medport is made in facilities built to GMP and GLP standards, and Esteline LLC in Yerevan holds its marketing authorization.',
    specs: [
      ['Since', '2007'],
      ['Standards', 'GMP, GLP and biosafety'],
      ['Office', 'Yerevan, Armenia'],
    ],
  },
  contact: {
    meta: {
      title: 'Contact Esteline | Medport®',
      description: 'Order Medport® or ask about distribution and products. Esteline LLC, Yerevan, Armenia.',
    },
    kicker: 'Orders and questions',
    title: 'Contact',
    body: 'For orders, distribution and product questions, get in touch with our team.',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    write: 'Write to us',
  },
  form: {
    title: 'Send us a message',
    body: 'We usually reply within one working day.',
    name: 'Full name',
    org: 'Clinic or company',
    email: 'Email',
    phone: 'Phone (optional)',
    message: 'Message',
    consent: 'I agree that Esteline may use this information to answer my request.',
    submit: 'Send message',
    sending: 'Sending…',
    sent: 'Thank you. Your message has been sent.',
    mailOpened: 'Your email app should now open with the message. Press send there to finish.',
    error: 'Sorry, the message could not be sent. Please email us at',
    required: 'required',
    subject: 'Website enquiry',
  },
  about: {
    meta: {
      title: 'About Esteline | Medport®',
      description:
        'Esteline LLC is a biotechnology company in Yerevan, Armenia, producing medicines and vaccines since 2007, and the marketing authorization holder for Medport®.',
    },
    kicker: 'About us',
    title: 'Esteline',
    lede: 'A biotechnology company in Yerevan, producing medicines and vaccines since 2007.',
    facts: [
      { value: '2007', label: 'Founded in Yerevan' },
      { value: 'GMP · GLP', label: 'Quality standards' },
      { value: '3', label: 'Medport® strengths: 150, 300 and 500 U' },
      { value: 'Rx', label: 'For healthcare professionals' },
    ],
    sections: [
      {
        title: 'Who we are',
        text: [
          'Esteline LLC is a biotechnology company based in Yerevan, Armenia. Since 2007 we have produced biotechnology medicines and vaccines.',
          'Esteline holds the marketing authorization for Medport®, a freeze-dried botulinum toxin type A for healthcare professionals.',
        ],
      },
      {
        title: 'Quality',
        text: [
          'Medport® is made in facilities built to GMP and GLP standards, with biosafety requirements in place.',
          'Every box comes with its own solvent vial and full product information.',
        ],
      },
    ],
    offerTitle: 'What we offer',
    offer: [
      'Medport® in 150, 300 and 500 unit vials',
      'Product information for doctors and pharmacists',
      'Supply for clinics, pharmacies and distributors',
    ],
    cta: {
      title: 'Work with us',
      text: 'For orders, distribution and product questions, contact our team.',
      order: 'Order now',
      products: 'See the products',
    },
  },
  footer: {
    rx: 'Medport® is a prescription-only medicine. Information on this site is intended for healthcare professionals.',
    copyright: (year: number, company: string) => `© ${year} ${company}`,
  },
  fallbackAlt: 'The Medport® 500 box',
}

export type Dictionary = typeof en

const hy = {
  meta: {
    title: 'Medport® A տիպի բոտուլինային տոքսին | Esteline',
    description:
      'Medport®-ը լիոֆիլիզացված A տիպի բոտուլինային տոքսին է՝ 150, 300 և 500 միավոր սրվակներով, Esteline ՍՊԸ, Երևան։ Ցուցումներ, դեղաչափ, կլինիկական տվյալներ և անվտանգության տեղեկատվություն բուժաշխատողների համար։',
    ogImageAlt: 'Medport® 500 տուփը',
  },
  nav: {
    home: 'Esteline գլխավոր էջ',
    main: 'Գլխավոր',
    links: [
      { href: '#products', label: 'Արտադրանք' },
      { href: 'medical/', label: 'Բժշկական տեղեկատվություն' },
      { href: 'about/', label: 'Մեր մասին' },
    ],
    contact: 'Կապ',
    openMenu: 'Բացել ընտրացանկը',
    closeMenu: 'Փակել ընտրացանկը',
    language: 'Լեզու',
  },
  gate: {
    title: 'Բուժաշխատողների համար',
    body: 'Այս կայքը պարունակում է տեղեկատվություն Medport®-ի մասին, որը դեղատոմսով բաց թողնվող դեղ է։ Այն նախատեսված է բժիշկների, դեղագործների և այլ բուժաշխատողների համար։',
    question: 'Դուք բուժաշխատո՞ղ եք։',
    yes: 'Այո, ես բուժաշխատող եմ',
    no: 'Ոչ',
    deniedTitle: 'Այս տեղեկատվությունը նախատեսված չէ Ձեզ համար',
    denied: 'Medport®-ը դեղատոմսով բաց թողնվող դեղ է։ Բուժման տարբերակների մասին խնդրում ենք խորհրդակցել Ձեր բժշկի հետ։',
    back: 'Հետ',
  },
  hero: {
    wordmark: 'Medport',
    pill: 'Clostridium botulinum toxin type A',
    lede: 'Լիոֆիլիզացված A տիպի բոտուլինային տոքսին՝ 150, 300 և 500 միավոր սրվակներով, Esteline-ից, Երևան։',
    primary: { href: '#products', label: 'Տեսնել արտադրանքը' },
    secondary: { href: 'contact/', label: 'Պատվիրել հիմա' },
    note: 'Դեղատոմսով բաց թողնվող դեղ։ Կայքի տեղեկատվությունը նախատեսված է բուժաշխատողների համար։',
    cue: 'Ոլորեք՝ տուփը բացելու համար',
  },
  inside: {
    title: 'Յուրաքանչյուր տուփում',
    body: 'Մեկ սրվակ Medport՝ ստերիլ լիոֆիլիզացված փոշու տեսքով, և մեկ սրվակ առանց կոնսերվանտի նատրիումի քլորիդ 0,9%՝ այն լուծելու համար։',
    specs: [
      ['Ձև', 'Լիոֆիլիզացված փոշի ներարկման լուծույթի համար'],
      ['Լուծիչ', 'Նատրիումի քլորիդ 0,9%, մեկ սրվակ'],
      ['Ներմուծման ուղի', 'Միջմկանային ներարկում'],
    ],
  },
  vial: {
    title: 'Սրվակը',
    body: 'Ստերիլ, բարձր մաքրված A տիպի բոտուլինային տոքսին–հեմագլյուտինին համալիր՝ առանց հակամանրէային կոնսերվանտի։',
    specs: [
      ['Ակտիվ նյութ', 'Clostridium botulinum toxin type A'],
      ['Օժանդակ նյութեր', 'Մարդու ալբումին, լակտոզ'],
      ['Չափաբաժիններ', '150, 300 կամ 500 միավոր մեկ սրվակում'],
    ],
  },
  products: {
    title: 'Մեր արտադրանքը',
    body: 'Medport-ը թողարկվում է երեք չափաբաժնով, յուրաքանչյուրն իր գույնով։ Ընտրեք մեկը և բացեք տուփը։',
    listLabel: 'Ընտրեք արտադրանքը',
    items: [
      { name: 'Medport®', units: '150 միավոր մեկ սրվակում' },
      { name: 'Medport®', units: '300 միավոր մեկ սրվակում' },
      { name: 'Medport®', units: '500 միավոր մեկ սրվակում' },
    ],
    selected: 'Ընտրված',
    view: 'Դիտել',
    open: 'Բացել տուփը',
    close: 'Փակել տուփը',
    turnLeft: 'Պտտել տուփը ձախ',
    turnRight: 'Պտտել տուփը աջ',
    prev: 'Նախորդ արտադրանքը',
    next: 'Հաջորդ արտադրանքը',
    hintDrag: 'Տուփը կարող եք նաև պտտել՝ քաշելով։',
    hintSwipe: 'Սահեցրեք տուփը՝ արտադրանքը փոխելու համար։',
    hintNo3d: '3D դիտումը հասանելի չէ այս դիտարկիչում։',
    status: (strength: string, open: boolean) => `Ընտրված է Medport® ${strength}։ Տուփը ${open ? 'բաց է' : 'փակ է'}։`,
  },
  handling: {
    title: 'Պահպանում և օգտագործում',
    items: [
      { icon: 'thermo', value: '2–8 °C', text: 'Պահել սառնարանում' },
      { icon: 'drop', value: 'NaCl 0,9%', text: 'Լուծիչը տուփում է' },
      { icon: 'clock', value: '8 ժ', text: 'Լուծելուց հետո՝ 8 ժամում' },
      { icon: 'shield', value: 'Rx', text: 'Միայն դեղատոմսով' },
    ],
    note: 'Պահել երեխաների համար անհասանելի վայրում։ Միշտ հետևեք ներդիր թերթիկին։',
  },
  info: {
    meta: {
      title: 'Բժշկական տեղեկատվություն | Medport®',
      description:
        'Medport®-ի ցուցումները, դեղաչափը, ազդեցության սկիզբը, կլինիկական հետազոտությունները և անվտանգության տեղեկատվությունը բուժաշխատողների համար։',
    },
    title: 'Բժշկական տեղեկատվություն',
    lede: 'Այն ամենը, ինչ բժշկին պետք է իմանալ Medport®-ի մասին՝ թեմա առ թեմա։',
    tabsLabel: 'Թեմաներ',
    tabs: ['Ցուցումներ', 'Դեղաչափ', 'Ազդեցություն', 'Կլինիկական տվյալներ', 'Անվտանգություն'],
    kicker: 'Բժշկական տեղեկատվություն բուժաշխատողների համար',
    indications: {
      title: 'Ցուցումներ',
      body: 'Medport®-ը ացետիլխոլինի արտազատման արգելակիչ և նյարդամկանային փոխանցումը շրջափակող միջոց է, որն օգտագործվում է մկանային սպազմով պայմանավորված խանգարումների բուժման համար։',
      groups: [
        { title: 'Գեղագիտական բժշկություն', items: ['Միջհոնքային կնճիռներ'] },
        {
          title: 'Նյարդաբանություն',
          items: [
            'Պարանոցային դիստոնիա',
            'Բլեֆարոսպազմ և կիսադեմային սպազմ',
            'Վերին վերջույթի սպաստիկություն՝ ծալված արմունկ, սեղմված բռունցք, ծալված դաստակ',
            'Ստորին վերջույթի սպաստիկություն՝ էկվինովարուսային ոտնաթաթ, ներբանային ծալված ոտնաթաթ և կոճ, ծալված ոտնամատներ',
          ],
        },
        { title: 'Մաշկաբանություն և ուրոլոգիա', items: ['Առաջնային հիպերհիդրոզ', 'Մեզի անզսպություն'] },
      ],
      mechanismTitle: 'Ազդեցության մեխանիզմ',
      mechanism:
        'A տիպի բոտուլինային տոքսինը շրջափակում է խոլիներգիկ փոխանցումը նյարդամկանային սինապսում՝ կանխելով ացետիլխոլինի արտազատումը։ Այն արագ և բարձր խնամակցությամբ կապվում է նախասինապսային նյարդային թաղանթին։ Թերապևտիկ դեղաչափերով միջմկանային ներարկումը առաջացնում է մասնակի քիմիական դեներվացիա և մկանային ակտիվության տեղային նվազում։',
    },
    dosing: {
      title: 'Դեղաչափ և կիրառման եղանակ',
      body: 'Յուրաքանչյուր սրվակ լուծեք առանց կոնսերվանտի նատրիումի քլորիդ 0,9%-ով։ Արտադրողի կողմից առաջարկվող ծավալներ և վերջնական խտություններ՝',
      cols: ['Թողարկման ձև', 'Լուծիչ մեկ սրվակի համար', 'Վերջնական խտություն'],
      ml: 'մլ',
      per: 'Մ / 0,1 մլ',
    },
    onset: {
      title: 'Ազդեցության սկիզբ և տևողություն',
      body: 'Ազդեցությունը սկսվում է ներարկումից մոտ 1 շաբաթ անց և առավելագույնին հասնում մոտ 4 շաբաթում։ Այն տևում է մոտ 4–6 ամիս։',
      steps: [
        { when: '1-ին օր', text: 'Ներարկում' },
        { when: '1-ին շաբաթ', text: 'Ազդեցության սկիզբ' },
        { when: '2–3-րդ շաբաթ', text: 'Հսկիչ այց՝ արդյունքը գնահատելու համար' },
        { when: '4-րդ շաբաթ', text: 'Առավելագույն ազդեցություն' },
        { when: '12+ շաբաթ', text: 'Անհրաժեշտության դեպքում կարելի է կրկնել դեղաչափը' },
      ],
    },
    clinical: {
      title: 'Կլինիկական հետազոտություններ',
      body: 'Այս դեղաձևով A տիպի բոտուլինային տոքսինը հետազոտվել է նախակլինիկական, I/II և III փուլի փորձարկումներում Ռազի հիվանդանոցում՝ մաշկաբանական ռեֆերենս հիվանդանոցում։',
      phase3: {
        title: 'III փուլ. միջհոնքային կնճիռներ՝ համեմատած Dysport®-ի հետ',
        text: 'Կրկնակի կույր, պատահականացված, համեմատական հետազոտություն, 2013 թ. հունիս–սեպտեմբեր։ Չափավոր և արտահայտված միջհոնքային կնճիռներով պացիենտները ստացել են 50 միավոր Medport® կամ Dysport® (աբոբոտուլինումտոքսին A)՝ 10 միավորանոց 5 ներարկումով հպարտության և հոնքակնճռող մկաններում։',
        facts: [
          ['Պացիենտներ', '301 սքրինինգ, 262 ընդգրկված (127 Medport®, 135 Dysport®)'],
          ['Միջին տարիք', '38 ± 8,9 տարի (Medport®), 40 ± 9,7 տարի (Dysport®), մոտ 81%-ը կանայք'],
          ['Արձագանքող', 'Առնվազն 2 աստիճանով բարելավում՝ և՛ հետազոտողի, և՛ պացիենտի գնահատմամբ'],
        ],
        chartTitle: 'Արձագանքողներն ըստ ներարկումից հետո օրերի',
        day: 'Օր',
        legend: ['Medport®', 'Dysport®'],
        safetyTitle: 'Կողմնակի ազդեցություններ (% պացիենտներ)',
        safetyCols: ['Կողմնակի ազդեցություն', 'Medport®', 'Dysport®'],
        safetyRows: [
          'Գլխացավ',
          'Քնկոտություն',
          'Կոպերի կախվածություն',
          'Քթահոսություն',
          'Գլխացավ քթահոսության հետ',
          'Գլխացավ կոպերի կախվածության հետ',
        ],
        pValue: 'P արժեք',
        conclusion:
          '50 միավոր դեղաչափով Medport®-ը նույնքան արդյունավետ և անվտանգ էր, որքան Dysport®-ը։ Կողմնակի ազդեցությունները թեթև էին, անցողիկ և բուժում չէին պահանջում։',
      },
      phase12: {
        title: 'I/II փուլ. առողջ կամավորներ',
        text: 'Միջմկանային ներարկման անվտանգություն և արդյունավետություն 10, 20, 40 և 60 միավոր դեղաչափերով, 3–5 ներարկման կետ, գնահատված միջհոնքային կնճիռների ծանրության սանդղակով (գրանցում IRCT201201154536N2)։',
        points: [
          'Թերապևտիկ ազդեցություն դիտվել է բոլոր չորս դեղաչափերով։ Ազդեցությունը կախված էր դեղաչափից, առավել ամբողջական պատասխանը՝ 60 միավորի դեպքում։',
          'Լուրջ կողմնակի երևույթներ չեն գրանցվել։ Գրանցված երևույթները (12 մասնակցից 1 գլխացավ, 1 ցավ ներարկման տեղում) անցողիկ էին։',
        ],
      },
      preclinical: {
        title: 'Նախակլինիկական հետազոտություն',
        text: 'Ճագարների (3 խումբ) և առնետների (6 խումբ) մոտ պարէնտերալ ներմուծումից հետո արդյունավետության և անվտանգության գնահատումը մարդկանց մոտ հետազոտության համար մտահոգություն չի առաջացրել։',
      },
    },
    safety: {
      title: 'Անվտանգության տեղեկատվություն',
      contraTitle: 'Հակացուցումներ',
      contra: [
        'Հայտնի ալերգիա ցանկացած բոտուլինային տոքսինի նկատմամբ, օրինակ՝ Myobloc®, Dysport® կամ Botox®',
        'Ալերգիա կովի կաթի սպիտակուցի կամ Medport®-ի ցանկացած բաղադրիչի նկատմամբ',
        'Նյարդամկանային, սրտային կամ թոքային հիվանդություններ',
        'Վարակ ենթադրյալ ներարկման տեղում',
      ],
      populationsTitle: 'Կիրառումը հատուկ խմբերում',
      populations: [
        {
          title: 'Հղիություն',
          text: 'Հղի կանանց մոտ համապատասխան հետազոտություններ չկան։ Կիրառել միայն այն դեպքում, երբ հնարավոր օգուտը արդարացնում է պտղի համար հնարավոր ռիսկը։',
        },
        {
          title: 'Կրծքով կերակրում',
          text: 'Տվյալներ չկան մայրական կաթում բոտուլինային տոքսինի առկայության, կրծքով սնվող երեխայի վրա կամ կաթնարտադրության վրա ազդեցության մասին։',
        },
        {
          title: 'Երեխաներ',
          text: 'Խորհուրդ չի տրվում մինչև 18 տարեկանում՝ պարանոցային դիստոնիայի, միջհոնքային կնճիռների, բլեֆարոսպազմի, կիսադեմային սպազմի, առաջնային հիպերհիդրոզի և մեզի անզսպության դեպքում, և մինչև 2 տարեկանում՝ վերջույթների սպաստիկության դեպքում։',
        },
      ],
      note: 'Այս ամփոփումը չի փոխարինում ներդիր թերթիկին։ Կիրառելուց առաջ կարդացեք դեղի ամբողջական նկարագիրը։',
    },
  },
  company: {
    title: 'Esteline',
    body: 'Esteline-ը 2007 թվականից արտադրում է կենսատեխնոլոգիական դեղեր և պատվաստանյութեր։ Medport-ն արտադրվում է GMP և GLP ստանդարտներին համապատասխան հաստատություններում, իսկ գրանցման հավաստագիրը պատկանում է Esteline ՍՊԸ-ին, Երևան։',
    specs: [
      ['Հիմնադրվել է', '2007'],
      ['Ստանդարտներ', 'GMP, GLP և կենսաանվտանգություն'],
      ['Գրասենյակ', 'Երևան, Հայաստան'],
    ],
  },
  contact: {
    meta: {
      title: 'Կապ Esteline-ի հետ | Medport®',
      description: 'Պատվիրեք Medport® կամ հարցրեք դիստրիբուցիայի և արտադրանքի մասին։ Esteline ՍՊԸ, Երևան։',
    },
    kicker: 'Պատվերներ և հարցեր',
    title: 'Կապ',
    body: 'Պատվերների, դիստրիբուցիայի և արտադրանքի վերաբերյալ հարցերի համար կապվեք մեր թիմի հետ։',
    phoneLabel: 'Հեռախոս',
    emailLabel: 'Էլ. փոստ',
    write: 'Գրել մեզ',
  },
  form: {
    title: 'Ուղարկեք մեզ հաղորդագրություն',
    body: 'Սովորաբար պատասխանում ենք մեկ աշխատանքային օրվա ընթացքում։',
    name: 'Անուն, ազգանուն',
    org: 'Կլինիկա կամ ընկերություն',
    email: 'Էլ. փոստ',
    phone: 'Հեռախոս (ըստ ցանկության)',
    message: 'Հաղորդագրություն',
    consent: 'Համաձայն եմ, որ Esteline-ն օգտագործի այս տեղեկատվությունը՝ իմ հարցմանը պատասխանելու համար։',
    submit: 'Ուղարկել',
    sending: 'Ուղարկվում է…',
    sent: 'Շնորհակալություն։ Ձեր հաղորդագրությունն ուղարկված է։',
    mailOpened: 'Ձեր էլ. փոստի ծրագիրը պետք է բացվի հաղորդագրությամբ։ Ավարտելու համար սեղմեք «Ուղարկել»։',
    error: 'Ներողություն, հաղորդագրությունը չհաջողվեց ուղարկել։ Խնդրում ենք գրել',
    required: 'պարտադիր',
    subject: 'Հարցում կայքից',
  },
  about: {
    meta: {
      title: 'Esteline-ի մասին | Medport®',
      description:
        'Esteline ՍՊԸ-ն կենսատեխնոլոգիական ընկերություն է Երևանում, որը 2007 թվականից արտադրում է դեղեր և պատվաստանյութեր և Medport®-ի գրանցման հավաստագրի իրավատերն է։',
    },
    kicker: 'Մեր մասին',
    title: 'Esteline',
    lede: 'Կենսատեխնոլոգիական ընկերություն Երևանում, որը 2007 թվականից արտադրում է դեղեր և պատվաստանյութեր։',
    facts: [
      { value: '2007', label: 'Հիմնադրվել է Երևանում' },
      { value: 'GMP · GLP', label: 'Որակի ստանդարտներ' },
      { value: '3', label: 'Medport®-ի չափաբաժիններ՝ 150, 300 և 500 Մ' },
      { value: 'Rx', label: 'Բուժաշխատողների համար' },
    ],
    sections: [
      {
        title: 'Ովքեր ենք մենք',
        text: [
          'Esteline ՍՊԸ-ն կենսատեխնոլոգիական ընկերություն է Երևանում, Հայաստան։ 2007 թվականից մենք արտադրում ենք կենսատեխնոլոգիական դեղեր և պատվաստանյութեր։',
          'Esteline-ն Medport®-ի գրանցման հավաստագրի իրավատերն է։ Medport®-ը լիոֆիլիզացված A տիպի բոտուլինային տոքսին է բուժաշխատողների համար։',
        ],
      },
      {
        title: 'Որակ',
        text: [
          'Medport®-ն արտադրվում է GMP և GLP ստանդարտներին համապատասխան հաստատություններում՝ կենսաանվտանգության պահանջների պահպանմամբ։',
          'Յուրաքանչյուր տուփում կա լուծիչի սրվակ և արտադրանքի ամբողջական տեղեկատվություն։',
        ],
      },
    ],
    offerTitle: 'Ինչ ենք առաջարկում',
    offer: [
      'Medport® 150, 300 և 500 միավոր սրվակներով',
      'Արտադրանքի տեղեկատվություն բժիշկների և դեղագործների համար',
      'Մատակարարում կլինիկաների, դեղատների և դիստրիբյուտորների համար',
    ],
    cta: {
      title: 'Համագործակցեք մեզ հետ',
      text: 'Պատվերների, դիստրիբուցիայի և արտադրանքի վերաբերյալ հարցերի համար կապվեք մեր թիմի հետ։',
      order: 'Պատվիրել հիմա',
      products: 'Տեսնել արտադրանքը',
    },
  },
  footer: {
    rx: 'Medport®-ը դեղատոմսով բաց թողնվող դեղ է։ Կայքի տեղեկատվությունը նախատեսված է բուժաշխատողների համար։',
    copyright: (year: number, company: string) => `© ${year} ${company}`,
  },
  fallbackAlt: 'Medport® 500 տուփը',
} satisfies Dictionary

const ru = {
  meta: {
    title: 'Medport® ботулинический токсин типа A | Esteline',
    description:
      'Medport® — лиофилизированный ботулинический токсин типа A во флаконах по 150, 300 и 500 единиц от ООО «Эстелайн», Ереван, Армения. Показания, дозирование, клинические данные и информация о безопасности для специалистов здравоохранения.',
    ogImageAlt: 'Упаковка Medport® 500',
  },
  nav: {
    home: 'Esteline — главная',
    main: 'Главное',
    links: [
      { href: '#products', label: 'Продукты' },
      { href: 'medical/', label: 'Медицинская информация' },
      { href: 'about/', label: 'О нас' },
    ],
    contact: 'Контакты',
    openMenu: 'Открыть меню',
    closeMenu: 'Закрыть меню',
    language: 'Язык',
  },
  gate: {
    title: 'Для специалистов здравоохранения',
    body: 'Этот сайт содержит информацию о Medport® — лекарственном препарате, отпускаемом по рецепту. Он предназначен для врачей, фармацевтов и других специалистов здравоохранения.',
    question: 'Вы специалист здравоохранения?',
    yes: 'Да, я специалист здравоохранения',
    no: 'Нет',
    deniedTitle: 'Эта информация не предназначена для вас',
    denied: 'Medport® — рецептурный препарат. Пожалуйста, обсудите варианты лечения с вашим врачом.',
    back: 'Назад',
  },
  hero: {
    wordmark: 'Medport',
    pill: 'Clostridium botulinum toxin type A',
    lede: 'Лиофилизированный ботулинический токсин типа A во флаконах по 150, 300 и 500 единиц от Esteline, Ереван.',
    primary: { href: '#products', label: 'Смотреть продукты' },
    secondary: { href: 'contact/', label: 'Заказать сейчас' },
    note: 'Рецептурный препарат. Информация на сайте предназначена для специалистов здравоохранения.',
    cue: 'Прокрутите, чтобы открыть упаковку',
  },
  inside: {
    title: 'В каждой упаковке',
    body: 'Один флакон Medport в виде стерильного лиофилизированного порошка и один флакон натрия хлорида 0,9% без консервантов для его разведения.',
    specs: [
      ['Форма', 'Лиофилизат для приготовления раствора для инъекций'],
      ['Растворитель', 'Натрия хлорид 0,9%, один флакон'],
      ['Путь введения', 'Внутримышечная инъекция'],
    ],
  },
  vial: {
    title: 'Флакон',
    body: 'Стерильный высокоочищенный комплекс ботулинический токсин типа A–гемагглютинин без антимикробных консервантов.',
    specs: [
      ['Действующее вещество', 'Clostridium botulinum toxin type A'],
      ['Вспомогательные вещества', 'Альбумин человека, лактоза'],
      ['Дозировки', '150, 300 или 500 единиц во флаконе'],
    ],
  },
  products: {
    title: 'Наши продукты',
    body: 'Medport выпускается в трёх дозировках, у каждой свой цвет. Выберите одну и откройте упаковку.',
    listLabel: 'Выберите продукт',
    items: [
      { name: 'Medport®', units: '150 единиц во флаконе' },
      { name: 'Medport®', units: '300 единиц во флаконе' },
      { name: 'Medport®', units: '500 единиц во флаконе' },
    ],
    selected: 'Выбрано',
    view: 'Смотреть',
    open: 'Открыть упаковку',
    close: 'Закрыть упаковку',
    turnLeft: 'Повернуть влево',
    turnRight: 'Повернуть вправо',
    prev: 'Предыдущий продукт',
    next: 'Следующий продукт',
    hintDrag: 'Упаковку можно также поворачивать перетаскиванием.',
    hintSwipe: 'Проведите по упаковке, чтобы сменить продукт.',
    hintNo3d: '3D-просмотр недоступен в этом браузере.',
    status: (strength: string, open: boolean) => `Выбран Medport® ${strength}. Упаковка ${open ? 'открыта' : 'закрыта'}.`,
  },
  handling: {
    title: 'Хранение и обращение',
    items: [
      { icon: 'thermo', value: '2–8 °C', text: 'Хранить в холодильнике' },
      { icon: 'drop', value: 'NaCl 0,9%', text: 'Растворитель в упаковке' },
      { icon: 'clock', value: '8 ч', text: '8 часов после разведения' },
      { icon: 'shield', value: 'Rx', text: 'Только по рецепту' },
    ],
    note: 'Хранить в недоступном для детей месте. Всегда следуйте инструкции.',
  },
  info: {
    meta: {
      title: 'Медицинская информация | Medport®',
      description:
        'Показания, дозирование, начало и длительность действия, клинические исследования и безопасность Medport® для специалистов здравоохранения.',
    },
    title: 'Медицинская информация',
    lede: 'Всё, что нужно врачу о Medport®, по темам.',
    tabsLabel: 'Темы',
    tabs: ['Показания', 'Дозирование', 'Действие', 'Клинические данные', 'Безопасность'],
    kicker: 'Медицинская информация для специалистов здравоохранения',
    indications: {
      title: 'Показания',
      body: 'Medport® — ингибитор высвобождения ацетилхолина и миорелаксант, блокирующий нервно-мышечную передачу. Применяется для лечения нарушений, вызванных мышечным спазмом.',
      groups: [
        { title: 'Эстетическая медицина', items: ['Межбровные морщины'] },
        {
          title: 'Неврология',
          items: [
            'Цервикальная дистония',
            'Блефароспазм и гемифациальный спазм',
            'Спастичность верхней конечности: согнутый локоть, сжатый кулак, согнутое запястье',
            'Спастичность нижней конечности: эквиноварусная стопа, подошвенное сгибание стопы и голеностопа, согнутые пальцы',
          ],
        },
        { title: 'Дерматология и урология', items: ['Первичный гипергидроз', 'Недержание мочи'] },
      ],
      mechanismTitle: 'Механизм действия',
      mechanism:
        'Ботулинический токсин типа A блокирует холинергическую передачу в нервно-мышечном синапсе, препятствуя высвобождению ацетилхолина. Он быстро и с высоким сродством связывается с пресинаптической мембраной нерва. Внутримышечное введение в терапевтических дозах вызывает частичную химическую денервацию и локальное снижение мышечной активности.',
    },
    dosing: {
      title: 'Дозирование и способ применения',
      body: 'Каждый флакон разводят натрия хлоридом 0,9% без консервантов. Объёмы и конечные концентрации, рекомендованные производителем:',
      cols: ['Форма выпуска', 'Растворитель на флакон', 'Конечная концентрация'],
      ml: 'мл',
      per: 'ЕД / 0,1 мл',
    },
    onset: {
      title: 'Начало и длительность действия',
      body: 'Эффект начинается примерно через 1 неделю после инъекции и достигает максимума примерно к 4 неделе. Он сохраняется около 4–6 месяцев.',
      steps: [
        { when: 'День 1', text: 'Инъекция' },
        { when: 'Неделя 1', text: 'Начало эффекта' },
        { when: 'Недели 2–3', text: 'Контрольный визит для оценки результата' },
        { when: 'Неделя 4', text: 'Максимальный эффект' },
        { when: 'Неделя 12+', text: 'При необходимости можно ввести повторную дозу' },
      ],
    },
    clinical: {
      title: 'Клинические исследования',
      body: 'Ботулинический токсин типа A в этой лекарственной форме изучался в доклинических исследованиях и клинических исследованиях I/II и III фазы в больнице Рази — референсной дерматологической больнице.',
      phase3: {
        title: 'III фаза: межбровные морщины, сравнение с Dysport®',
        text: 'Двойное слепое рандомизированное сравнительное исследование, июнь–сентябрь 2013 г. Пациенты с умеренными и выраженными межбровными морщинами получили 50 единиц Medport® или Dysport® (абоботулотоксин A) в виде 5 инъекций по 10 единиц в мышцу гордецов и мышцы, сморщивающие бровь.',
        facts: [
          ['Пациенты', '301 прошёл скрининг, 262 включены (127 Medport®, 135 Dysport®)'],
          ['Средний возраст', '38 ± 8,9 года (Medport®), 40 ± 9,7 года (Dysport®); около 81% женщины'],
          ['Ответ на лечение', 'Улучшение не менее чем на 2 степени по оценке и исследователя, и пациента'],
        ],
        chartTitle: 'Доля ответивших на лечение по дням после инъекции',
        day: 'День',
        legend: ['Medport®', 'Dysport®'],
        safetyTitle: 'Нежелательные явления (% пациентов)',
        safetyCols: ['Нежелательное явление', 'Medport®', 'Dysport®'],
        safetyRows: [
          'Головная боль',
          'Сонливость',
          'Опущение век',
          'Ринорея',
          'Головная боль с ринореей',
          'Головная боль с опущением век',
        ],
        pValue: 'Значение P',
        conclusion:
          'В дозе 50 единиц Medport® был так же эффективен и безопасен, как Dysport®. Побочные эффекты были лёгкими, преходящими и не требовали лечения.',
      },
      phase12: {
        title: 'I/II фаза: здоровые добровольцы',
        text: 'Безопасность и эффективность внутримышечного введения в дозах 10, 20, 40 и 60 единиц, 3–5 точек инъекции, оценка по шкале выраженности межбровных морщин (регистрация IRCT201201154536N2).',
        points: [
          'Терапевтический эффект наблюдался при всех четырёх дозах. Эффект был дозозависимым, наиболее полный ответ — при 60 единицах.',
          'Серьёзных нежелательных явлений не было. Зарегистрированные явления (1 головная боль, 1 боль в месте инъекции у 12 участников) были преходящими.',
        ],
      },
      preclinical: {
        title: 'Доклиническое исследование',
        text: 'Оценка эффективности и безопасности после парентерального введения кроликам (3 группы) и крысам (6 групп) не выявила препятствий для исследований на людях.',
      },
    },
    safety: {
      title: 'Информация о безопасности',
      contraTitle: 'Противопоказания',
      contra: [
        'Известная аллергия на любой препарат ботулинического токсина, например Myobloc®, Dysport® или Botox®',
        'Аллергия на белок коровьего молока или на любой компонент Medport®',
        'Нервно-мышечные, сердечные или лёгочные заболевания',
        'Инфекция в предполагаемом месте инъекции',
      ],
      populationsTitle: 'Применение у особых групп пациентов',
      populations: [
        {
          title: 'Беременность',
          text: 'Адекватных исследований у беременных нет. Применять только если потенциальная польза оправдывает возможный риск для плода.',
        },
        {
          title: 'Грудное вскармливание',
          text: 'Нет данных о наличии ботулинического токсина в грудном молоке, о его влиянии на ребёнка или на выработку молока.',
        },
        {
          title: 'Дети',
          text: 'Не рекомендуется до 18 лет при цервикальной дистонии, межбровных морщинах, блефароспазме, гемифациальном спазме, первичном гипергидрозе и недержании мочи, а также до 2 лет при спастичности конечностей.',
        },
      ],
      note: 'Эта сводка не заменяет инструкцию по применению. Перед применением ознакомьтесь с полной информацией о препарате.',
    },
  },
  company: {
    title: 'Esteline',
    body: 'Esteline производит биотехнологические лекарственные препараты и вакцины с 2007 года. Medport производится на предприятиях, соответствующих стандартам GMP и GLP, а регистрационное удостоверение принадлежит ООО «Эстелайн», Ереван.',
    specs: [
      ['С года', '2007'],
      ['Стандарты', 'GMP, GLP и биобезопасность'],
      ['Офис', 'Ереван, Армения'],
    ],
  },
  contact: {
    meta: {
      title: 'Контакты Esteline | Medport®',
      description: 'Закажите Medport® или задайте вопрос о дистрибуции и продукции. ООО «Эстелайн», Ереван.',
    },
    kicker: 'Заказы и вопросы',
    title: 'Контакты',
    body: 'По вопросам заказов, дистрибуции и продукции свяжитесь с нашей командой.',
    phoneLabel: 'Телефон',
    emailLabel: 'Эл. почта',
    write: 'Написать нам',
  },
  form: {
    title: 'Напишите нам',
    body: 'Обычно мы отвечаем в течение одного рабочего дня.',
    name: 'Имя и фамилия',
    org: 'Клиника или компания',
    email: 'Эл. почта',
    phone: 'Телефон (необязательно)',
    message: 'Сообщение',
    consent: 'Я согласен(на), что Esteline может использовать эту информацию для ответа на мой запрос.',
    submit: 'Отправить',
    sending: 'Отправка…',
    sent: 'Спасибо. Ваше сообщение отправлено.',
    mailOpened: 'Сейчас откроется ваша почтовая программа с сообщением. Нажмите «Отправить», чтобы завершить.',
    error: 'К сожалению, сообщение не удалось отправить. Напишите нам на',
    required: 'обязательно',
    subject: 'Запрос с сайта',
  },
  about: {
    meta: {
      title: 'О компании Esteline | Medport®',
      description:
        'ООО «Эстелайн» — биотехнологическая компания в Ереване, Армения, которая с 2007 года производит лекарственные препараты и вакцины и является держателем регистрационного удостоверения Medport®.',
    },
    kicker: 'О нас',
    title: 'Esteline',
    lede: 'Биотехнологическая компания в Ереване, производящая лекарственные препараты и вакцины с 2007 года.',
    facts: [
      { value: '2007', label: 'Основана в Ереване' },
      { value: 'GMP · GLP', label: 'Стандарты качества' },
      { value: '3', label: 'Дозировки Medport®: 150, 300 и 500 ЕД' },
      { value: 'Rx', label: 'Для специалистов здравоохранения' },
    ],
    sections: [
      {
        title: 'Кто мы',
        text: [
          'ООО «Эстелайн» — биотехнологическая компания из Еревана, Армения. С 2007 года мы производим биотехнологические лекарственные препараты и вакцины.',
          'Esteline является держателем регистрационного удостоверения Medport® — лиофилизированного ботулинического токсина типа A для специалистов здравоохранения.',
        ],
      },
      {
        title: 'Качество',
        text: [
          'Medport® производится на предприятиях, соответствующих стандартам GMP и GLP, с соблюдением требований биобезопасности.',
          'В каждой упаковке есть флакон с растворителем и полная информация о препарате.',
        ],
      },
    ],
    offerTitle: 'Что мы предлагаем',
    offer: [
      'Medport® во флаконах по 150, 300 и 500 единиц',
      'Информация о препарате для врачей и фармацевтов',
      'Поставки для клиник, аптек и дистрибьюторов',
    ],
    cta: {
      title: 'Сотрудничество',
      text: 'По вопросам заказов, дистрибуции и продукции свяжитесь с нашей командой.',
      order: 'Заказать сейчас',
      products: 'Смотреть продукты',
    },
  },
  footer: {
    rx: 'Medport® — рецептурный препарат. Информация на сайте предназначена для специалистов здравоохранения.',
    copyright: (year: number, company: string) => `© ${year} ${company}`,
  },
  fallbackAlt: 'Упаковка Medport® 500',
} satisfies Dictionary

export const LOCALES = ['en', 'hy', 'ru'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'en'
/** Short labels for the language switcher, in each language's own script. */
export const LOCALE_LABELS: Record<Locale, { short: string; name: string }> = {
  en: { short: 'EN', name: 'English' },
  hy: { short: 'ՀԱՅ', name: 'Հայերեն' },
  ru: { short: 'RU', name: 'Русский' },
}

export const dictionaries: Record<Locale, Dictionary> = { en, hy, ru }

/** Path segment for a locale: '' for the default, 'hy/' and 'ru/' for the others. */
export const localePath = (l: Locale) => (l === DEFAULT_LOCALE ? '' : `${l}/`)

/** The language in the URL, e.g. /hy/ or /medport-site/ru/. Node (vite.config) always gets the default. */
function detectLocale(): Locale {
  if (typeof window === 'undefined') return DEFAULT_LOCALE
  const rest = window.location.pathname.slice(import.meta.env.BASE_URL.length)
  const first = rest.split('/')[0]
  return (LOCALES as readonly string[]).includes(first) ? (first as Locale) : DEFAULT_LOCALE
}

export const locale: Locale = detectLocale()

/** Pages: the 3D product page (home) plus sub-pages at <lang>/<page>/. */
export const SUBPAGES = ['about', 'medical', 'contact'] as const
export type Page = 'home' | (typeof SUBPAGES)[number]
function detectPage(): Page {
  if (typeof window === 'undefined') return 'home'
  const rest = window.location.pathname.slice(import.meta.env.BASE_URL.length + localePath(locale).length).replace(/\/$/, '')
  return (SUBPAGES as readonly string[]).includes(rest) ? (rest as Page) : 'home'
}
export const page: Page = detectPage()
/** Path of a page in the current language, e.g. '/hy/about/'. */
export const pageHref = (p: Page, l: Locale = locale) => `${import.meta.env.BASE_URL}${localePath(l)}${p === 'home' ? '' : `${p}/`}`
/** Whether a nav href ('about/', 'medical/') points at the current page. */
export const isCurrent = (href: string) => page !== 'home' && href === `${page}/`
/** A nav href from content ('#products' or 'about/') resolved for the current page and language. */
export const navHref = (href: string) =>
  href.startsWith('#') ? (page === 'home' ? href : `${pageHref('home')}${href}`) : `${import.meta.env.BASE_URL}${localePath(locale)}${href}`

/** Copy for the active language. */
export const t: Dictionary = dictionaries[locale]
