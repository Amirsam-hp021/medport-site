/**
 * All text on the site lives here.
 *
 * - `site` holds facts that are the same in every language (address, phone, email, URLs).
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

const en = {
  meta: {
    title: 'Medport® botulinum toxin type A | Esteline',
    description:
      'Medport® is a freeze-dried botulinum toxin type A in 150, 300 and 500 unit vials from Esteline LLC, Yerevan, Armenia. Clinical guide with injection maps, doses and safety information for healthcare professionals.',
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
        'Medport® clinical guide for physicians: injection maps, doses and technique for the face, neck, hyperhidrosis and migraine, with preparation and safety information.',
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
      'Medport®-ը լիոֆիլիզացված A տիպի բոտուլինային տոքսին է՝ 150, 300 և 500 միավոր սրվակներով, Esteline ՍՊԸ, Երևան։ Կլինիկական ուղեցույց՝ ներարկման քարտեզներով, դեղաչափերով և անվտանգության տեղեկատվությամբ բուժաշխատողների համար։',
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
        'Medport®-ի կլինիկական ուղեցույց բժիշկների համար. ներարկման քարտեզներ, դեղաչափեր և տեխնիկա դեմքի, պարանոցի, հիպերհիդրոզի և միգրենի համար, պատրաստում և անվտանգություն։',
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
      'Medport® — лиофилизированный ботулинический токсин типа A во флаконах по 150, 300 и 500 единиц от ООО «Эстелайн», Ереван, Армения. Клиническое руководство с картами инъекций, дозами и информацией о безопасности для специалистов здравоохранения.',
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
        'Клиническое руководство Medport® для врачей: карты инъекций, дозы и техника для лица, шеи, при гипергидрозе и мигрени, подготовка и безопасность.',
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
