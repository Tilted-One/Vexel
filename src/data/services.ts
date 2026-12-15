import { ServiceCatalogItem } from '../types/vexel';

export const SERVICES_CATALOG: ServiceCatalogItem[] = [
  {
    id: 'mobile-diagnostics',
    number: 1,
    title: 'კომპიუტერული დიაგნოსტიკა გამოძახებით',
    shortTitle: 'დიაგნოსტიკა გამოძახებით',
    description:
      'Vexel-ის მობილური სპეციალისტი მოდის თქვენს მისამართზე თბილისის მასშტაბით 35-45 წუთში. ხდება სრული OBD-II სკანირება, ცოცხალი პარამეტრების ანალიზი, აკუმულატორის და გენერატორის შემოწმება.',
    basePrice: 60,
    isStartingPrice: false,
    modeTag: 'ადგილზე მოსვლა',
    defaultCheckoutFormat: 'ადგილზე მოსვლა',
    etaText: '35-45 წუთში ადგილზე',
    highlights: [
      'ყველა ბლოკის (ძრავი, ABS, Airbag, კოლოფი) წაკითხვა',
      'Live Data პარამეტრების გაზომვა დატვირთვაზე',
      'ელექტრონული დიაგნოსტიკური დასკვნა ქართულად',
    ],
    optionGroups: [
      {
        key: 'scope',
        label: 'დიაგნოსტიკის პაკეტი',
        options: [
          { id: 'standard', label: 'სტანდარტული OBD-II + Live Data', priceDelta: 0 },
          { id: 'hybrid-ev', label: 'ჰიბრიდული ბატარეისა და ინვერტორის ტესტი', priceDelta: 25 },
        ],
      },
    ],
  },
  {
    id: 'service-center-diagnostics',
    number: 2,
    title: 'სრული დიაგნოსტიკა სერვის-ცენტრში გადაყვანით',
    shortTitle: 'სრული დიაგნოსტიკა სერვისში',
    description:
      'როდესაც პრობლემა მოითხოვს ამწეს, კვამლის გენერატორით გაჟონვის ტესტს, ენდოსკოპიას ან საწვავის სისტემის სტენდურ შემოწმებას. მოიცავს ევაკუატორით უსაფრთხო ტრანსპორტირებას.',
    basePrice: 130,
    isStartingPrice: false,
    modeTag: 'სერვისში გადაყვანა',
    defaultCheckoutFormat: 'მანქანის გადაყვანა სერვისში',
    etaText: 'ევაკუატორი 45-60 წუთში',
    highlights: [
      'ევაკუატორით გადაყვანა და უკან დაბრუნება თბილისში',
      'სავალი ნაწილის და ძრავის კომპრესიის შემოწმება',
      'საბოლოო ხარჯთაღრიცხვა შეკეთებამდე',
    ],
    optionGroups: [
      {
        key: 'depth',
        label: 'შემოწმების ტიპი',
        options: [
          { id: 'full-mech', label: 'ძრავი + სავალი ნაწილი + ელექტროობა', priceDelta: 0 },
          { id: 'pre-purchase', label: 'სრული წინასაყიდო ექსპერტიზა (120 პუნქტი)', priceDelta: 40 },
        ],
      },
    ],
  },
  {
    id: 'oil-filter-package',
    number: 3,
    title: 'ძრავის ზეთისა და ფილტრების შეცვლის სრული პაკეტი',
    shortTitle: 'ზეთის და ფილტრების შეცვლა',
    description:
      'ორიგინალი სინთეტიკური ზეთის (Motul, Mobil 1, Castrol, Toyota) და ფილტრების შეცვლა როგორც ადგილზე მობილური სერვისით, ისე სერვის-ცენტრში. მოიცავს Vexel-ის ციფრულ ზეთის წიგნაკში ჩაწერას.',
    basePrice: 195,
    isStartingPrice: true,
    modeTag: 'ადგილზე / სერვისში',
    defaultCheckoutFormat: 'ადგილზე მოსვლა',
    etaText: '40 წუთში სრულდება',
    highlights: [
      '100% ორიგინალი ზეთი + ზეთის, ჰაერის და სალონის ფილტრი',
      'სერვისული ინტერვალის განულება და ციფრული ჩანაწერი',
      'გამოყენებული ზეთის ეკოლოგიური უტილიზაცია',
    ],
    optionGroups: [
      {
        key: 'viscosity',
        label: 'ზეთის სიბლანტე',
        options: [
          { id: '0W-20', label: '0W-20 სრული სინთეტიკა (ჰიბრიდი/იაპონური)', priceDelta: 0 },
          { id: '5W-20', label: '5W-20 სრული სინთეტიკა (ამერიკული/EcoBoost)', priceDelta: 10 },
          { id: '5W-30', label: '5W-30 სრული სინთეტიკა (უნივერსალური)', priceDelta: 10 },
          { id: '5W-40', label: '5W-40 სინთეტიკა (ევროპული/ტურბო)', priceDelta: 20 },
        ],
      },
      {
        key: 'format',
        label: 'მომსახურების ფორმატი',
        options: [
          { id: 'onsite', label: 'ადგილზე მოსვლით (მობილური ეკიპაჟი)', priceDelta: 0 },
          { id: 'center', label: 'სერვის-ცენტრში (დამატებითი შემოწმებით)', priceDelta: 0 },
        ],
      },
    ],
  },
  {
    id: 'brake-wear-service',
    number: 4,
    title: 'სამუხრუჭე ხუნდებისა და ცვეთადი ნაწილების შეცვლის სერვისი',
    shortTitle: 'სამუხრუჭე სისტემა და ცვეთადი ნაწილები',
    description:
      'წინა ან უკანა სამუხრუჭე ხუნდების, დისკების, სენსორების, ღვედების და აალების სანთლების პროფესიონალური შეცვლა სერტიფიცირებული ნაწილებით.',
    basePrice: 160,
    isStartingPrice: true,
    modeTag: 'ადგილზე / სერვისში',
    defaultCheckoutFormat: 'ადგილზე მოსვლა',
    etaText: '1-1.5 საათი',
    highlights: [
      'Brembo / TRW / Akebono ხარისხის ხუნდები',
      'სუპორტების გაწმენდა და სპეც-საცხით დამუშავება',
      'სამუხრუჭე სითხის დონისა და ტენიანობის ტესტი',
    ],
    optionGroups: [
      {
        key: 'axle',
        label: 'სამუშაოს მოცულობა',
        options: [
          { id: 'front', label: 'წინა ღერძის ხუნდები + შეცვლა', priceDelta: 0 },
          { id: 'rear', label: 'უკანა ღერძის ხუნდები + ელ. პარკინგის ადაპტაცია', priceDelta: 25 },
          { id: 'both', label: 'წინა + უკანა კომპლექტი + დისკების გაწმენდა', priceDelta: 130 },
        ],
      },
    ],
  },
  {
    id: 'mobile-quick-repair',
    number: 5,
    title: 'სწრაფი შეკეთების სერვისი გამოძახებით (ადგილზე გაკეთება)',
    shortTitle: 'სწრაფი შეკეთება ადგილზე',
    description:
      'გზაში ან პარკინგზე გაჩერებული ავტომობილის სწრაფი დახმარება: აკუმულატორის დაქოქვა/შეცვლა, სანთლებისა და კოჭების შეცვლა, სტარტერის ან დამცველების აღდგენა ადგილზე.',
    basePrice: 90,
    isStartingPrice: true,
    modeTag: 'ადგილზე მოსვლა',
    defaultCheckoutFormat: 'ადგილზე მოსვლა',
    etaText: '30-40 წუთში ადგილზე',
    highlights: [
      'აკუმულატორის ბუსტერი ან ახლით ჩანაცვლება ადგილზე',
      'აალების სანთლების, ბაბინების და სენსორების შეცვლა',
      'ანტიფრიზისა და მცირე გაჟონვების სწრაფი აღმოფხვრა',
    ],
    optionGroups: [
      {
        key: 'repairType',
        label: 'სწრაფი ჩარევის ტიპი',
        options: [
          { id: 'electrical', label: 'აკუმულატორი / სტარტერი / ელექტროობა', priceDelta: 0 },
          { id: 'ignition', label: 'აალების კოჭა (ბაბინა) და სანთლები', priceDelta: 45 },
          { id: 'cooling', label: 'თერმოსტატი / პატარა მილაკის აღდგენა', priceDelta: 65 },
        ],
      },
    ],
  },
  {
    id: 'complex-tow-repair',
    number: 6,
    title: 'რთული შეკეთება ავტომობილის სერვისში გადაყვანითა და უკან დაბრუნებით',
    shortTitle: 'რთული შეკეთება გადაყვანით',
    description:
      'სრული Turnkey მომსახურება: ჩვენი ევაკუატორი წაიყვანს მანქანას, Vexel-ის პარტნიორ სერვის-ცენტრში ჩატარდება კაპიტალური/რთული შეკეთება ვიდეო-ანგარიშით და ავტომობილი დაგიბრუნდებათ მითითებულ მისამართზე.',
    basePrice: 250,
    isStartingPrice: true,
    modeTag: 'სერვისში გადაყვანა',
    defaultCheckoutFormat: 'მანქანის გადაყვანა სერვისში',
    etaText: 'სრული ციკლი 1-2 დღე',
    highlights: [
      'ორმხრივი ევაკუატორით ტრანსპორტირება შედის პაკეტში',
      'ფოტო და ვიდეო მტკიცებულება თითოეულ შეცვლილ დეტალზე',
      '6-თვიანი ოფიციალური გარანტია სამუშაოზე',
    ],
    optionGroups: [
      {
        key: 'complexity',
        label: 'სამუშაოს კატეგორია',
        options: [
          { id: 'catalyst-egr', label: 'კატალიზატორი / EGR / გაგრილების სისტემა', priceDelta: 0 },
          { id: 'suspension', label: 'სავალი ნაწილისა და რულევოის კომპლექსური რემონტი', priceDelta: 90 },
          { id: 'transmission', label: 'გადაცემათა კოლოფის / ძრავის რთული შეკეთება', priceDelta: 220 },
        ],
      },
    ],
  },
];

export function getServiceById(id: string): ServiceCatalogItem {
  return SERVICES_CATALOG.find((s) => s.id === id) ?? SERVICES_CATALOG[0];
}
