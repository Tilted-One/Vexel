import {
  DashboardSymbolInfo,
  ObdDiagnosisResult,
  VinDecodeResult,
} from '../types/vexel';

export const DASHBOARD_SYMBOLS: DashboardSymbolInfo[] = [
  {
    id: 'check-engine',
    titleKa: 'Check Engine (ძრავის გამართულობის ინდიკატორი)',
    categoryKa: 'ძრავი და გამონაბოლქვის სისტემა',
    severity: 'საშუალო',
    canDrive: true,
    drivingRuleKa:
      'თუ ინდიკატორი მუდმივად ანთია, შეგიძლიათ მშვიდად იმგზავროთ სერვისამდე ან გამოიძახოთ დიაგნოსტიკა. თუ ციმციმებს — დაუყოვნებლივ გააჩერეთ!',
    explanationKa:
      'მიუთითებს ძრავის ელექტრონულ მართვაში, სენსორებში (ლამბდა, MAF), აალების სისტემაში ან კატალიზატორში დაფიქსირებულ შეცდომაზე.',
    matchedServiceId: 'mobile-diagnostics',
    matchedServiceTitleKa: 'კომპიუტერული დიაგნოსტიკა გამოძახებით',
    colorHex: '#FF9F1C',
    keywords: ['check', 'engine', 'mil', 'cel', 'ძრავი', 'ჩეკი', 'p0'],
  },
  {
    id: 'oil-pressure',
    titleKa: 'ზეთის წნევის კრიტიკული ინდიკატორი',
    categoryKa: 'შეზეთვის სისტემა',
    severity: 'მაღალი',
    canDrive: false,
    drivingRuleKa:
      'კატეგორიულად არ გააგრძელოთ მოძრაობა! დაუყოვნებლივ ჩააქრეთ ძრავი — დაბალმა წნევამ შეიძლება ძრავის დაზიანება წუთებში გამოიწვიოს.',
    explanationKa:
      'ნიშნავს, რომ ძრავში ზეთის წნევა კრიტიკულად დაბალია ან ზეთის დონე მინიმუმზე ქვემოთაა. შესაძლოა ზეთის ტუმბოს, ფილტრის ან წნევის სენსორის გაუმართაობა.',
    matchedServiceId: 'service-center-diagnostics',
    matchedServiceTitleKa: 'სრული დიაგნოსტიკა სერვის-ცენტრში გადაყვანით',
    colorHex: '#EF4444',
    keywords: ['oil', 'pressure', 'ზეთი', 'წნევა', 'ლამპა'],
  },
  {
    id: 'battery',
    titleKa: 'აკუმულატორისა და დამუხტვის სისტემის ინდიკატორი',
    categoryKa: 'ელექტროსისტემა',
    severity: 'მაღალი',
    canDrive: false,
    drivingRuleKa:
      'მანქანა მუშაობს მხოლოდ აკუმულატორის რეზერვზე და ნებისმიერ წუთს შეიძლება ჩაქრეს. მიზანშეწონილია ადგილზე გაჩერება და ეკიპაჟის გამოძახება.',
    explanationKa:
      'გენერატორი (დინამო) არ მუხტავს აკუმულატორს, გაწყდა/მოსუსტდა ღვედი ან თავად აკუმულატორია გამოსული მწყობრიდან.',
    matchedServiceId: 'mobile-quick-repair',
    matchedServiceTitleKa: 'სწრაფი შეკეთების სერვისი გამოძახებით (ადგილზე გაკეთება)',
    colorHex: '#EF4444',
    keywords: ['battery', 'bat', 'alt', 'charging', 'აკუმულატორი', 'დენი'],
  },
  {
    id: 'abs',
    titleKa: 'ABS (ანტიბლოკირების სისტემის) ინდიკატორი',
    categoryKa: 'უსაფრთხოება და მუხრუჭი',
    severity: 'საშუალო',
    canDrive: true,
    drivingRuleKa:
      'სტანდარტული მუხრუჭი მუშაობს, თუმცა მოლიპულ გზაზე ან მკვეთრი დამუხრუჭებისას ბორბლები დაიბლოკება. იმოძრავეთ ფრთხილად და ჩაატარეთ დიაგნოსტიკა.',
    explanationKa:
      'დაფიქსირებულია სიგნალის დაკარგვა რომელიმე ბორბლის ABS სენსორიდან, გაყვანილობის დაზიანება ან ABS ბლოკის ხარვეზი.',
    matchedServiceId: 'mobile-diagnostics',
    matchedServiceTitleKa: 'კომპიუტერული დიაგნოსტიკა გამოძახებით',
    colorHex: '#FF9F1C',
    keywords: ['abs', 'wheel', 'sensor', 'აბს'],
  },
  {
    id: 'brake',
    titleKa: 'სამუხრუჭე სისტემის გაფრთხილება (!)',
    categoryKa: 'სამუხრუჭე სისტემა',
    severity: 'მაღალი',
    canDrive: false,
    drivingRuleKa:
      'თუ ხელის მუხრუჭი დაწეულია და ნიშანი მაინც ანთია — არ იაროთ! არსებობს სამუხრუჭე სითხის გაჟონვის ან ხუნდების სრული ცვეთის რისკი.',
    explanationKa:
      'მიუთითებს სამუხრუჭე სითხის კრიტიკულად დაბალ დონეზე, ჰიდრავლიკური წნევის ვარდნაზე ან ხუნდების ცვეთის სენსორის ამოქმედებაზე.',
    matchedServiceId: 'brake-wear-service',
    matchedServiceTitleKa: 'სამუხრუჭე ხუნდებისა და ცვეთადი ნაწილების შეცვლის სერვისი',
    colorHex: '#EF4444',
    keywords: ['brake', 'pad', 'fluid', 'მუხრუჭი', 'ხუნდი'],
  },
  {
    id: 'coolant-temp',
    titleKa: 'ძრავის გადახურების ინდიკატორი',
    categoryKa: 'გაგრილების სისტემა',
    severity: 'მაღალი',
    canDrive: false,
    drivingRuleKa:
      'სასწრაფოდ გააჩერეთ უსაფრთხო ადგილას და გამორთეთ ძრავი! გადახურებული ძრავით მგზავრობა იწვევს ძრავის თავაკის დეფორმაციას.',
    explanationKa:
      'ანტიფრიზის ტემპერატურამ გადააჭარბა ნორმას (105°C+). მიზეზი შეიძლება იყოს თერმოსტატის გაჭედვა, რადიატორის ვენტილატორი ან ანტიფრიზის გაჟონვა.',
    matchedServiceId: 'complex-tow-repair',
    matchedServiceTitleKa: 'რთული შეკეთება ავტომობილის სერვისში გადაყვანითა და უკან დაბრუნებით',
    colorHex: '#EF4444',
    keywords: ['temp', 'coolant', 'overheat', 'water', 'ტემპერატურა', 'გადახურება'],
  },
  {
    id: 'tpms',
    titleKa: 'საბურავის წნევის ინდიკატორი (TPMS)',
    categoryKa: 'საბურავები და სენსორები',
    severity: 'საინფორმაციო',
    canDrive: true,
    drivingRuleKa:
      'შეამოწმეთ საბურავები ვიზუალურად. თუ საბურავი არ არის ბოლომდე დაშვებული, შეგიძლიათ დაბალი სიჩქარით მიხვიდეთ უახლოეს ვულკანიზაციამდე ან სერვისამდე.',
    explanationKa:
      'ერთ-ერთ საბურავში წნევა დაეცა დადგენილ ზღვარზე ქვემოთ (დაახლ. 20%-ით) ან დაზიანდა საბურავის წნევის უკაბელო სენსორი.',
    matchedServiceId: 'mobile-diagnostics',
    matchedServiceTitleKa: 'კომპიუტერული დიაგნოსტიკა გამოძახებით',
    colorHex: '#3A86FF',
    keywords: ['tpms', 'tire', 'pressure', 'საბურავი'],
  },
];

export const OBD_KNOWLEDGE_BASE: Record<string, ObdDiagnosisResult> = {
  P0420: {
    code: 'P0420',
    titleKa: 'კატალიზატორის ეფექტურობა ზღვარზე ქვემოთაა (Bank 1)',
    systemKa: 'გამონაბოლქვისა და კატალიზატორის სისტემა',
    severity: 'საშუალო',
    causesKa: [
      'კატალიზური ნეიტრალიზატორის ბუნებრივი ცვეთა ან დაბინძურება (ხშირია ჰიბრიდებზე, განსაკუთრებით Toyota Prius-ზე)',
      'უკანა ჟანგბადის სენსორის (O2 / ლამბდა ზონდი) არაზუსტი სიგნალი',
      'გამონაბოლქვის მილის მიკრო-ბზარი და ჰაერის შეწოვა სენსორამდე',
      'უხარისხო საწვავის ან ზეთის წვის შედეგად დაგროვილი ნადები',
    ],
    riskAssessmentKa:
      'საშუალო რისკი — ავტომობილი მოძრაობს, თუმცა იზრდება საწვავის ხარჯი (+10-15%) და ვერ გაივლის ტექინსპექტირებას.',
    canDriveKa: 'მშვიდად შეგიძლიათ სერვისამდე მისვლა ან ადგილზე ლამბდა სენსორების გრაფიკის შემოწმება.',
    matchedServiceId: 'mobile-diagnostics',
    matchedServiceTitleKa: 'კომპიუტერული დიაგნოსტიკა გამოძახებით',
    recommendedPriceGel: 60,
  },
  P0300: {
    code: 'P0300',
    titleKa: 'შემთხვევითი/მრავალცილინდრიანი აალების გამოტოვება (Misfire)',
    systemKa: 'აალებისა და საწვავის სისტემა',
    severity: 'მაღალი',
    causesKa: [
      'აალების სანთლების (სვეჩების) ან ბაბინების (კოჭების) ცვეთა',
      'ინჟექტორების დაბინძურება ან საწვავის დაბალი წნევა',
      'შემწოვი კოლექტორის ჰაერის გაჟონვა (ვაკუუმის მილები)',
      'EGR სარქვლის გაჭედვა (ხშირია Prius/ჰიბრიდულ ძრავებზე)',
    ],
    riskAssessmentKa:
      'მაღალი რისკი — ძრავის ძიგძიგის ფონზე დაუწვავი საწვავი ხვდება კატალიზატორში და აზიანებს მას.',
    canDriveKa: 'არ არის რეკომენდებული ხანგრძლივი სიარული — გამოიძახეთ Vexel ადგილზე.',
    matchedServiceId: 'mobile-quick-repair',
    matchedServiceTitleKa: 'სწრაფი შეკეთების სერვისი გამოძახებით (ადგილზე გაკეთება)',
    recommendedPriceGel: 90,
  },
  P0301: {
    code: 'P0301',
    titleKa: 'ცილინდრი #1 — აალების გამოტოვება (Cylinder 1 Misfire)',
    systemKa: 'აალების სისტემა',
    severity: 'მაღალი',
    causesKa: [
      'პირველი ცილინდრის აალების სანთლის ან კოჭის (ბაბინის) გაუმართაობა',
      'პირველი ცილინდრის ინჟექტორის ელექტრული ან მექანიკური პრობლემა',
      'ცილინდრში კომპრესიის დაქვეითება',
    ],
    riskAssessmentKa:
      'მაღალი რისკი — იწვევს ძრავის არასტაბილურ მუშაობას, სიმძლავრის კარგვას და ვიბრაციას.',
    canDriveKa: 'გამოიძახეთ მობილური ეკიპაჟი ადგილზე სანთლების/ბაბინის შესამოწმებლად.',
    matchedServiceId: 'mobile-quick-repair',
    matchedServiceTitleKa: 'სწრაფი შეკეთების სერვისი გამოძახებით (ადგილზე გაკეთება)',
    recommendedPriceGel: 135,
  },
  P0171: {
    code: 'P0171',
    titleKa: 'ძალიან ღარიბი საწვავ-ჰაერის ნარევი (System Too Lean Bank 1)',
    systemKa: 'საწვავის მიწოდება და ჰაერის შეწოვა',
    severity: 'საშუალო',
    causesKa: [
      'შემწოვ სისტემაში დაურეგისტრირებელი ჰაერის შეწოვა (ვაკუუმის შლანგის ბზარი)',
      'MAF (ჰაერის მასის) სენსორის დაბინძურება',
      'ბენზინის ტუმბოს სუსტი წნევა ან დაბინძურებული საწვავის ფილტრი',
    ],
    riskAssessmentKa:
      'საშუალო რისკი — ძრავი კარგავს გაწევას, იზრდება წვის კამერის ტემპერატურა.',
    canDriveKa: 'შეგიძლიათ მიმართოთ სერვისს კვამლის გენერატორით შემოწმებისთვის.',
    matchedServiceId: 'service-center-diagnostics',
    matchedServiceTitleKa: 'სრული დიაგნოსტიკა სერვის-ცენტრში გადაყვანით',
    recommendedPriceGel: 130,
  },
  P0174: {
    code: 'P0174',
    titleKa: 'ღარიბი საწვავ-ჰაერის ნარევი (Bank 2)',
    systemKa: 'საწვავისა და ჰაერის სისტემა (V6/V8 ძრავები)',
    severity: 'საშუალო',
    causesKa: [
      'შემწოვი კოლექტორის საფენის გაჟონვა',
      'MAF სენსორის ცდომილება',
      'PCV სარქვლის გაუმართაობა',
    ],
    riskAssessmentKa: 'საშუალო რისკი — არასტაბილური უქმე სვლა და გაზრდილი წვა.',
    canDriveKa: 'რეკომენდებულია უახლოეს დღეებში კომპიუტერული და კვამლის დიაგნოსტიკა.',
    matchedServiceId: 'mobile-diagnostics',
    matchedServiceTitleKa: 'კომპიუტერული დიაგნოსტიკა გამოძახებით',
    recommendedPriceGel: 60,
  },
  P0442: {
    code: 'P0442',
    titleKa: 'EVAP სისტემაში საწვავის ორთქლის მცირე გაჟონვა',
    systemKa: 'საწვავის ორთქლის რეცირკულაცია (EVAP)',
    severity: 'საინფორმაციო',
    causesKa: [
      'საწვავის ავზის თავსახური არ არის მჭიდროდ დახურული ან რეზინი დაძველდა',
      'EVAP პერჯის სარქვლის (Purge Valve) არამჭიდრო დაკეტვა',
      'საწვავის ავზის მილაკის მიკრო-ბზარი',
    ],
    riskAssessmentKa: 'დაბალი რისკი — უსაფრთხოებაზე არ მოქმედებს, თუმცა ანთებს Check Engine-ს.',
    canDriveKa: 'მოძრაობა სრულიად უსაფრთხოა.',
    matchedServiceId: 'mobile-diagnostics',
    matchedServiceTitleKa: 'კომპიუტერული დიაგნოსტიკა გამოძახებით',
    recommendedPriceGel: 60,
  },
  P0455: {
    code: 'P0455',
    titleKa: 'EVAP სისტემაში საწვავის ორთქლის მსხვილი გაჟონვა',
    systemKa: 'EVAP სისტემა',
    severity: 'საშუალო',
    causesKa: [
      'დაკარგული ან დაზიანებული ბენზინის ავზის ხუფი',
      'ჩამხსნელი სარქვლის (Vent Valve) გაჭედვა ღია მდგომარეობაში',
      'გაწყვეტილი EVAP შლანგი ავზთან',
    ],
    riskAssessmentKa: 'საშუალო რისკი — საწვავის სუნი ავტომობილთან და მომატებული აორთქლება.',
    canDriveKa: 'მოძრაობა დასაშვებია, შეამოწმეთ ავზის ხუფი და ჩანიშნეთ დიაგნოსტიკა.',
    matchedServiceId: 'mobile-diagnostics',
    matchedServiceTitleKa: 'კომპიუტერული დიაგნოსტიკა გამოძახებით',
    recommendedPriceGel: 60,
  },
  P0128: {
    code: 'P0128',
    titleKa: 'გაგრილების სითხის ტემპერატურა თერმოსტატის გახსნის ზღვარზე დაბალია',
    systemKa: 'ძრავის გაგრილების სისტემა',
    severity: 'საშუალო',
    causesKa: [
      'თერმოსტატი გაჭედილია ღია მდგომარეობაში და ძრავი ვერ აღწევს სამუშაო ტემპერატურას',
      'გაგრილების სითხის ტემპერატურის სენსორის (ECT) გაუმართაობა',
      'ანტიფრიზის დაბალი დონე',
    ],
    riskAssessmentKa:
      'საშუალო რისკი — ძრავი მუშაობს ცივ რეჟიმში, იმატებს საწვავის წვა და ზეთი სწრაფად ბინძურდება.',
    canDriveKa: 'შეგიძლიათ იაროთ, თუმცა ზამთარში სალონიც ცუდად გათბება — შეცვალეთ თერმოსტატი.',
    matchedServiceId: 'mobile-quick-repair',
    matchedServiceTitleKa: 'სწრაფი შეკეთების სერვისი გამოძახებით (ადგილზე გაკეთება)',
    recommendedPriceGel: 155,
  },
  P0700: {
    code: 'P0700',
    titleKa: 'გადაცემათა კოლოფის მართვის ბლოკის (TCM) შეცდომის მოთხოვნა',
    systemKa: 'ავტომატური გადაცემათა კოლოფი / ჰიბრიდული ტრანსმისია',
    severity: 'მაღალი',
    causesKa: [
      'კოლოფის სოლენოიდების ან წნევის სენსორის ხარვეზი',
      'ტრანსმისიის ზეთის კრიტიკული დაბინძურება ან დაბალი დონე',
      'TCM ელექტრო გაყვანილობის კონტაქტის დარღვევა',
    ],
    riskAssessmentKa:
      'მაღალი რისკი — კოლოფი შეიძლება გადავიდეს ავარიულ (Limp) რეჟიმში და დაზიანდეს ფრიქციონები.',
    canDriveKa: 'რეკომენდებულია სერვის-ცენტრში გადაყვანა სრული დიაგნოსტიკისთვის.',
    matchedServiceId: 'service-center-diagnostics',
    matchedServiceTitleKa: 'სრული დიაგნოსტიკა სერვის-ცენტრში გადაყვანით',
    recommendedPriceGel: 130,
  },
  P0335: {
    code: 'P0335',
    titleKa: 'მუხლა ლილვის მდებარეობის სენსორის (CKP) წრედის ხარვეზი',
    systemKa: 'ძრავის სინქრონიზაცია და აალება',
    severity: 'მაღალი',
    causesKa: [
      'მუხლა ლილვის სენსორის დაზიანება (მაღალ ტემპერატურაზე სიგნალის დაკარგვა)',
      'სენსორის გაყვანილობის გაწყვეტა ან დაჟანგული კონექტორი',
      'ტონალური რგოლის მექანიკური დაზიანება',
    ],
    riskAssessmentKa:
      'მაღალი რისკი — ძრავი შეიძლება მოულოდნელად ჩაქრეს ან საერთოდ არ დაიქოქოს.',
    canDriveKa: 'არ გარისკოთ შორ მანძილზე გასვლა — გამოიძახეთ Vexel ადგილზე.',
    matchedServiceId: 'mobile-quick-repair',
    matchedServiceTitleKa: 'სწრაფი შეკეთების სერვისი გამოძახებით (ადგილზე გაკეთება)',
    recommendedPriceGel: 90,
  },
  P0101: {
    code: 'P0101',
    titleKa: 'ჰაერის მასის სენსორის (MAF) მუშაობის დიაპაზონის დარღვევა',
    systemKa: 'ჰაერის მიწოდების სისტემა',
    severity: 'საშუალო',
    causesKa: [
      'MAF სენსორის დაბინძურება მტვრით ან ზეთის ნადებით',
      'ჰაერის ფილტრის გარეშე ან დაზიანებული გოფრირებული მილით მუშაობა',
      'თავად სენსორის ელექტრული ცვეთა',
    ],
    riskAssessmentKa: 'საშუალო რისკი — ავტომობილი კარგავს დინამიკას და იმატებს წვა.',
    canDriveKa: 'შეგიძლიათ მიხვიდეთ სერვისამდე ან გამოიძახოთ დიაგნოსტიკა.',
    matchedServiceId: 'mobile-diagnostics',
    matchedServiceTitleKa: 'კომპიუტერული დიაგნოსტიკა გამოძახებით',
    recommendedPriceGel: 60,
  },
  P0113: {
    code: 'P0113',
    titleKa: 'შემავალი ჰაერის ტემპერატურის სენსორის (IAT) მაღალი სიგნალი',
    systemKa: 'სენსორები და შემშვები ტრაქტი',
    severity: 'საინფორმაციო',
    causesKa: [
      'IAT/MAF სენსორის შტეკერი გამორთულია ჰაერის ფილტრის შეცვლის შემდეგ',
      'სენსორის მავთულის გაწყვეტა',
    ],
    riskAssessmentKa: 'დაბალი რისკი — ძრავი მუშაობს სარეზერვო ტემპერატურის რუკით.',
    canDriveKa: 'მგზავრობა შესაძლებელია, საჭიროა კონტაქტის შემოწმება.',
    matchedServiceId: 'mobile-diagnostics',
    matchedServiceTitleKa: 'კომპიუტერული დიაგნოსტიკა გამოძახებით',
    recommendedPriceGel: 60,
  },
  P0505: {
    code: 'P0505',
    titleKa: 'უქმე სვლის (ხალასტოი ხოდის) მართვის სისტემის ხარვეზი',
    systemKa: 'დროსელი და უქმე სვლის რეგულირება',
    severity: 'საშუალო',
    causesKa: [
      'დროსელის საფარის (ზასლონკის) დაბინძურება ნამწვით',
      'უქმე სვლის სარქვლის გაჭედვა',
      'დროსელის ადაპტაციის საჭიროება',
    ],
    riskAssessmentKa: 'საშუალო რისკი — ბრუნები ცურავს შუქნიშანზე ან მანქანა ქრება გაჩერებისას.',
    canDriveKa: 'გამოიძახეთ სწრაფი სერვისი დროსელის გაწმენდისა და ადაპტაციისთვის.',
    matchedServiceId: 'mobile-quick-repair',
    matchedServiceTitleKa: 'სწრაფი შეკეთების სერვისი გამოძახებით (ადგილზე გაკეთება)',
    recommendedPriceGel: 90,
  },
  P0401: {
    code: 'P0401',
    titleKa: 'EGR გამონაბოლქვის რეცირკულაციის ნაკადი არასაკმარისია',
    systemKa: 'EGR და ეკოლოგიის სისტემა',
    severity: 'საშუალო',
    causesKa: [
      'EGR სარქვლისა და რადიატორის არხების დაბინძურება ჭვარტლით',
      'EGR დიფერენციალური წნევის სენსორის ხარვეზი',
    ],
    riskAssessmentKa:
      'საშუალო რისკი — გრძელვადიან პერსპექტივაში იწვევს ძრავის დეტონაციას და გადახურებას.',
    canDriveKa: 'ჩანიშნეთ სერვის-ცენტრში გადაყვანა EGR კომპლექსური გაწმენდისთვის.',
    matchedServiceId: 'complex-tow-repair',
    matchedServiceTitleKa: 'რთული შეკეთება ავტომობილის სერვისში გადაყვანითა და უკან დაბრუნებით',
    recommendedPriceGel: 250,
  },
  C0035: {
    code: 'C0035',
    titleKa: 'წინა მარცხენა ბორბლის სიჩქარის (ABS) სენსორის ხარვეზი',
    systemKa: 'ABS / ESP სტაბილურობის სისტემა',
    severity: 'საშუალო',
    causesKa: [
      'ABS სენსორის დაბინძურება მეტალის ნაწილაკებით ან დაზიანება',
      'სენსორის კაბელის გაწყვეტა საჭის მოხვევის ზონაში',
      'სტუპიცის მაგნიტური რგოლის ცვეთა',
    ],
    riskAssessmentKa: 'საშუალო რისკი — ითიშება ABS და მოცურების საწინააღმდეგო (ESP) სისტემები.',
    canDriveKa: 'ფრთხილად გადაადგილება დასაშვებია; საჭიროა კომპიუტერული შემოწმება.',
    matchedServiceId: 'mobile-diagnostics',
    matchedServiceTitleKa: 'კომპიუტერული დიაგნოსტიკა გამოძახებით',
    recommendedPriceGel: 60,
  },
  U0100: {
    code: 'U0100',
    titleKa: 'კავშირის დაკარგვა ძრავის მართვის ბლოკთან (ECM/PCM CAN-Bus)',
    systemKa: 'საბორტო ქსელი (CAN-Bus)',
    severity: 'მაღალი',
    causesKa: [
      'აკუმულატორის ძაბვის მკვეთრი ვარდნა ან დაჟანგული მასის კაბელი',
      'CAN-Bus სადენის დაზიანება ან ძრავის ბლოკის კვების რელეს ხარვეზი',
    ],
    riskAssessmentKa: 'მაღალი რისკი — შესაძლოა მანქანა არ დაიქოქოს ან გაითიშოს მოძრაობისას.',
    canDriveKa: 'არ გადაადგილდეთ — გამოიძახეთ ავტოელექტრიკოსი ადგილზე.',
    matchedServiceId: 'mobile-quick-repair',
    matchedServiceTitleKa: 'სწრაფი შეკეთების სერვისი გამოძახებით (ადგილზე გაკეთება)',
    recommendedPriceGel: 90,
  },
  B0001: {
    code: 'B0001',
    titleKa: 'მძღოლის უსაფრთხოების ბალიშის (Airbag) წრედის ხარვეზი',
    systemKa: 'SRS უსაფრთხოების სისტემა',
    severity: 'საშუალო',
    causesKa: [
      'საჭის შლეიფის (Clock Spring) ცვეთა ან გაწყვეტა',
      'სავარძლის ქვეშ არსებული კონექტორის კონტაქტის დაკარგვა',
    ],
    riskAssessmentKa: 'ავარიის შემთხვევაში უსაფრთხოების ბალიში შეიძლება არ გაიხსნას.',
    canDriveKa: 'გადაადგილება შესაძლებელია სერვისამდე, აუცილებელია SRS დიაგნოსტიკა.',
    matchedServiceId: 'mobile-diagnostics',
    matchedServiceTitleKa: 'კომპიუტერული დიაგნოსტიკა გამოძახებით',
    recommendedPriceGel: 60,
  },
};

export function analyzeObdOrSymptom(rawInput: string): ObdDiagnosisResult {
  const trimmed = rawInput.trim();
  const upper = trimmed.toUpperCase();

  // 1. Check exact OBD code inside input
  const codeMatch = upper.match(/\b([PCBU][0-3][0-9A-F]{3})\b/);
  if (codeMatch) {
    const code = codeMatch[1];
    if (OBD_KNOWLEDGE_BASE[code]) {
      return OBD_KNOWLEDGE_BASE[code];
    }

    // Smart prefix fallback for any valid-looking OBD code
    const prefix = code[0];
    if (prefix === 'P') {
      const subGroup = code.slice(0, 3);
      let systemKa = 'ძრავი და ტრანსმისია (Powertrain)';
      let causesKa = [
        `კოდი ${code} მიუთითებს ძრავის მართვის ბლოკში დაფიქსირებულ სენსორულ ან მექანიკურ გადახრაზე`,
        'შესაძლოა კავშირი ჰქონდეს საწვავის მიწოდების, ჰაერის შეწოვის ან სენსორების კონტაქტთან',
        'ზუსტი დიაგნოზისთვის საჭიროა Live Data პარამეტრების წაკითხვა დატვირთვის ქვეშ',
      ];
      let matchedServiceId = 'mobile-diagnostics';
      let matchedServiceTitleKa = 'კომპიუტერული დიაგნოსტიკა გამოძახებით';
      let price = 60;

      if (subGroup === 'P07' || subGroup === 'P08') {
        systemKa = 'გადაცემათა კოლოფი და ტრანსმისია';
        causesKa = [
          `კოდი ${code} ეხება გადაცემათა კოლოფის წნევის, სოლენოიდების ან სიჩქარის სენსორის მუშაობას`,
          'შეამოწმეთ ტრანსმისიის ზეთის დონე და ტემპერატურული რეჟიმი',
          'ელექტრო გაყვანილობის კონტაქტის დარღვევა კოლოფის შტეკერზე',
        ];
        matchedServiceId = 'service-center-diagnostics';
        matchedServiceTitleKa = 'სრული დიაგნოსტიკა სერვის-ცენტრში გადაყვანით';
        price = 130;
      } else if (subGroup === 'P03') {
        systemKa = 'აალებისა და სინქრონიზაციის სისტემა';
        causesKa = [
          `კოდი ${code} დაკავშირებულია აალების სისტემასთან ან ლილვის სენსორებთან`,
          'შესაძლოა სანთლების, ბაბინის ან გაყვანილობის შემოწმება ადგილზე',
        ];
        matchedServiceId = 'mobile-quick-repair';
        matchedServiceTitleKa = 'სწრაფი შეკეთების სერვისი გამოძახებით (ადგილზე გაკეთება)';
        price = 90;
      }

      return {
        code,
        titleKa: `დიაგნოსტიკური კოდი ${code} — ძრავის/ტრანსმისიის სისტემური შეტყობინება`,
        systemKa,
        severity: 'საშუალო',
        causesKa,
        riskAssessmentKa:
          'Vexel AI-მ ამოიცნო სტანდარტული OBD-II კოდის ჯგუფი. რეკომენდებულია სკანერით Live მონაცემების გადამოწმება.',
        canDriveKa: 'თუ ძრავი უცნაურად არ ხმაურობს და Check Engine არ ციმციმებს, სერვისამდე მისვლა დასაშვებია.',
        matchedServiceId,
        matchedServiceTitleKa,
        recommendedPriceGel: price,
        isFallback: true,
      };
    }

    if (prefix === 'C') {
      return {
        code,
        titleKa: `შასის სისტემის კოდი ${code} (ABS / ESP / საჭის სისტემა)`,
        systemKa: 'შასი, მუხრუჭები და სტაბილურობა',
        severity: 'საშუალო',
        causesKa: [
          'ბორბლის სიჩქარის სენსორის ან საჭის კუთხის სენსორის სიგნალის დაკარგვა',
          'ABS/ESP ჰიდრავლიკური ბლოკის კვების ან კაბელის დაზიანება',
        ],
        riskAssessmentKa: 'საშუალო რისკი — ავტომობილის სტაბილიზაციის სისტემა შეიძლება შეზღუდული იყოს.',
        canDriveKa: 'იმოძრავეთ ზომიერი სიჩქარით და ჩანიშნეთ დიაგნოსტიკა.',
        matchedServiceId: 'mobile-diagnostics',
        matchedServiceTitleKa: 'კომპიუტერული დიაგნოსტიკა გამოძახებით',
        recommendedPriceGel: 60,
        isFallback: true,
      };
    }

    if (prefix === 'U') {
      return {
        code,
        titleKa: `ქსელური კომუნიკაციის კოდი ${code} (CAN-Bus)`,
        systemKa: 'ელექტრონული ბლოკების ქსელი',
        severity: 'მაღალი',
        causesKa: [
          'ბლოკებს შორის მონაცემთა გაცვლის დროებითი წყვეტა',
          'დაბალი ძაბვა აკუმულატორზე ან დაჟანგული მასის კონტაქტი',
        ],
        riskAssessmentKa: 'შესაძლოა ერთ-ერთი ელექტრონული მოდული ითიშებოდეს ძაბვის ვარდნის გამო.',
        canDriveKa: 'გამოიძახეთ მობილური ელექტრო-დიაგნოსტიკა.',
        matchedServiceId: 'mobile-diagnostics',
        matchedServiceTitleKa: 'კომპიუტერული დიაგნოსტიკა გამოძახებით',
        recommendedPriceGel: 60,
        isFallback: true,
      };
    }

    return {
      code,
      titleKa: `სალონის და უსაფრთხოების კოდი ${code} (Body / SRS)`,
      systemKa: 'კომფორტისა და უსაფრთხოების ელექტრონიკა',
      severity: 'საინფორმაციო',
      causesKa: [
        'კომფორტის ბლოკის, კლიმატ-კონტროლის ან Airbag სენსორის კონტაქტის ხარვეზი',
        'შესაძლოა გამოწვეული იყოს აკუმულატორის გათიშვის შემდეგ დარჩენილი შეცდომით',
      ],
      riskAssessmentKa: 'დაბალი/საშუალო რისკი — უსაფრთხოების სისტემის დასაზუსტებლად ჩაატარეთ სკანირება.',
      canDriveKa: 'ავტომობილით გადაადგილება შესაძლებელია.',
      matchedServiceId: 'mobile-diagnostics',
      matchedServiceTitleKa: 'კომპიუტერული დიაგნოსტიკა გამოძახებით',
      recommendedPriceGel: 60,
      isFallback: true,
    };
  }

  // 2. Georgian free-text symptom matching
  const lower = trimmed.toLowerCase();

  if (lower.includes('ძიგძიგ') || lower.includes('ვიბრაც') || lower.includes('პერებოი') || lower.includes('ქრება')) {
    return {
      ...OBD_KNOWLEDGE_BASE.P0300,
      code: 'სიმპტომი → P0300/P0301',
      titleKa: 'ძრავის ძიგძიგი / არასტაბილური ბრუნები (Misfire სიმპტომი)',
    };
  }

  if (lower.includes('არ იქოქ') || lower.includes('დაიქოქ') || lower.includes('აკუმულ') || lower.includes('სტარტერ')) {
    return {
      code: 'სიმპტომი → START',
      titleKa: 'ძრავის დაქოქვის პრობლემა (აკუმულატორი / სტარტერი / CKP)',
      systemKa: 'ელექტრო და დაქოქვის სისტემა',
      severity: 'მაღალი',
      causesKa: [
        'აკუმულატორის მუხტის ვარდნა ან კლემების ცუდი კონტაქტი',
        'სტარტერის რელეს ან ამომრთველის გაუმართაობა',
        'საწვავის ტუმბოს ან მუხლა ლილვის სენსორის სიგნალის არარსებობა',
      ],
      riskAssessmentKa: 'მანქანა ადგილზეა გაჩერებული — საჭიროებს მობილური ეკიპაჟის ვიზიტს.',
      canDriveKa: 'გამოიძახეთ Vexel-ის სწრაფი შეკეთების ეკიპაჟი 30-40 წუთში.',
      matchedServiceId: 'mobile-quick-repair',
      matchedServiceTitleKa: 'სწრაფი შეკეთების სერვისი გამოძახებით (ადგილზე გაკეთება)',
      recommendedPriceGel: 90,
      isFallback: true,
    };
  }

  if (lower.includes('ბევრს წვავ') || lower.includes('წვა') || lower.includes('საწვავ') || lower.includes('კვამლ')) {
    return {
      ...OBD_KNOWLEDGE_BASE.P0171,
      code: 'სიმპტომი → FUEL',
      titleKa: 'მომატებული საწვავის ხარჯი / არასწორი წვის ნარევი',
    };
  }

  if (lower.includes('მუხრუჭ') || lower.includes('ხუნდ') || lower.includes('ჭრიალ') || lower.includes('ტორმუზ')) {
    return {
      code: 'სიმპტომი → BRAKE',
      titleKa: 'სამუხრუჭე სისტემის ხმაური, ჭრიალი ან სუსტი ეფექტი',
      systemKa: 'სამუხრუჭე სისტემა',
      severity: 'მაღალი',
      causesKa: [
        'სამუხრუჭე ხუნდების კრიტიკული ცვეთა',
        'სამუხრუჭე დისკების დეფორმაცია ან სუპორტის გაჭედვა',
        'სამუხრუჭე სითხის დაძველება ან გაჟონვა',
      ],
      riskAssessmentKa: 'მაღალი რისკი — პირდაპირ კავშირშია სამუხრუჭე მანძილთან და უსაფრთხოებასთან.',
      canDriveKa: 'ერიდეთ მაღალ სიჩქარეს და შეცვალეთ ხუნდები ადგილზე ან სერვისში.',
      matchedServiceId: 'brake-wear-service',
      matchedServiceTitleKa: 'სამუხრუჭე ხუნდებისა და ცვეთადი ნაწილების შეცვლის სერვისი',
      recommendedPriceGel: 160,
      isFallback: true,
    };
  }

  if (lower.includes('ცხელდ') || lower.includes('დუღ') || lower.includes('ანტიფრიზ') || lower.includes('ტემპერატ')) {
    return {
      code: 'სიმპტომი → TEMP',
      titleKa: 'ძრავის ტემპერატურის მატება / გაგრილების სისტემის ხარვეზი',
      systemKa: 'გაგრილების სისტემა',
      severity: 'მაღალი',
      causesKa: [
        'ანტიფრიზის გაჟონვა რადიატორიდან, პომპიდან ან მილაკიდან',
        'თერმოსტატის გაჭედვა დაკეტილ მდგომარეობაში',
        'გაგრილების ვენტილატორის გაუმართაობა',
      ],
      riskAssessmentKa: 'კრიტიკული რისკი — გადახურება იწვევს ძრავის ძვირადღირებულ დაზიანებას.',
      canDriveKa: 'დაუყოვნებლივ გაჩერდით და გამოიძახეთ ევაკუატორით სერვისში გადაყვანა.',
      matchedServiceId: 'complex-tow-repair',
      matchedServiceTitleKa: 'რთული შეკეთება ავტომობილის სერვისში გადაყვანითა და უკან დაბრუნებით',
      recommendedPriceGel: 250,
      isFallback: true,
    };
  }

  if (lower.includes('ზეთ') || lower.includes('ფილტრ')) {
    return {
      code: 'სიმპტომი → OIL',
      titleKa: 'ძრავის ზეთისა და ფილტრების სერვისის საჭიროება',
      systemKa: 'შეზეთვის სისტემა',
      severity: 'საშუალო',
      causesKa: [
        'ზეთის რესურსის ამოწურვა ან დაბინძურებული ზეთის ფილტრი',
        'არასწორი სიბლანტის ზეთის გამოყენება',
      ],
      riskAssessmentKa: 'დროული შეცვლა იცავს ძრავს და ტურბინას ნაადრევი ცვეთისგან.',
      canDriveKa: 'დაგეგმეთ ზეთის შეცვლა ადგილზე ან სერვისში.',
      matchedServiceId: 'oil-filter-package',
      matchedServiceTitleKa: 'ძრავის ზეთისა და ფილტრების შეცვლის სრული პაკეტი',
      recommendedPriceGel: 195,
      isFallback: true,
    };
  }

  // Generic intelligent Georgian AI fallback for any text query
  return {
    code: 'AI ანალიზი',
    titleKa: `სიმპტომის პირველადი AI შეფასება: "${trimmed.slice(0, 48)}${trimmed.length > 48 ? '...' : ''}"`,
    systemKa: 'კომპლექსური ავტოდიაგნოსტიკა',
    severity: 'საშუალო',
    causesKa: [
      'მითითებული სიმპტომის ზუსტი მიზეზის დასადგენად საჭიროა კომპიუტერული სკანირება და Live პარამეტრების შემოწმება',
      'შესაძლოა ჩართული იყოს სენსორული გადახრა, ელექტრო კონტაქტი ან ცვეთადი კომპონენტი',
      'Vexel-ის მობილური სპეციალისტი ადგილზე შეამოწმებს შეცდომების ისტორიას და გირჩევთ ოპტიმალურ გზას',
    ],
    riskAssessmentKa:
      'რეკომენდებულია პირველადი გამოძახებითი დიაგნოსტიკა, რათა თავიდან აიცილოთ არასაჭირო ნაწილების შეცვლა.',
    canDriveKa: 'თუ პანელზე წითელი გამაფრთხილებელი ნიშანი არ ანთია, შეგიძლიათ მშვიდად დაგეგმოთ დიაგნოსტიკა.',
    matchedServiceId: 'mobile-diagnostics',
    matchedServiceTitleKa: 'კომპიუტერული დიაგნოსტიკა გამოძახებით',
    recommendedPriceGel: 60,
    isFallback: true,
  };
}

export const SAMPLE_VIN_PROFILES: VinDecodeResult[] = [
  {
    vin: 'JTDKN3DU5A0123456',
    makeModel: 'Toyota Prius (Hybrid)',
    year: 2015,
    engine: '1.8L 2ZR-FXE Hybrid (99 ც.ძ. + ელ. ძრავი)',
    fuelType: 'ჰიბრიდი (ბენზინი / ელექტრო)',
    recommendedOilViscosity: '0W-20',
    oilCapacityLiters: '4.2 ლიტრი',
    filterKitKa: 'ორიგინალი ზეთის კარტრიჯი (04152-YZZA6) + ჰაერის + ნახშირბადოვანი სალონის ფილტრი',
    oilPackagePriceGel: 195,
    intervalKm: 7000,
    sampleLabel: 'Toyota Prius Hybrid',
  },
  {
    vin: 'JF2SJADC8FH456789',
    makeModel: 'Subaru Forester',
    year: 2016,
    engine: '2.5L FB25 Boxer AWD',
    fuelType: 'ბენზინი',
    recommendedOilViscosity: '0W-20',
    oilCapacityLiters: '4.8 ლიტრი',
    filterKitKa: 'Subaru OEM ზეთის ფილტრი (15208AA160) + ჰაერის ფილტრი + სალონის ფილტრი',
    oilPackagePriceGel: 215,
    intervalKm: 7000,
    sampleLabel: 'Subaru Forester',
  },
  {
    vin: '3FA6P0HD1GR234567',
    makeModel: 'Ford Fusion',
    year: 2017,
    engine: '1.5L EcoBoost Turbo',
    fuelType: 'ბენზინი',
    recommendedOilViscosity: '5W-20',
    oilCapacityLiters: '4.3 ლიტრი',
    filterKitKa: 'Motorcraft FL-910S ზეთის ფილტრი + ჰაერის და სალონის ფილტრების კომპლექტი',
    oilPackagePriceGel: 205,
    intervalKm: 7500,
    sampleLabel: 'Ford Fusion',
  },
  {
    vin: 'WBA3B1C50DF789012',
    makeModel: 'BMW 320i (F30)',
    year: 2014,
    engine: '2.0L N20 TwinPower Turbo',
    fuelType: 'ბენზინი',
    recommendedOilViscosity: '5W-30',
    oilCapacityLiters: '5.0 ლიტრი',
    filterKitKa: 'Mann HU 816 x ზეთის ფილტრი (LL-01 სერტიფიცირებული) + ჰაერის + სალონის ფილტრი',
    oilPackagePriceGel: 245,
    intervalKm: 7000,
    sampleLabel: 'BMW 3-Series',
  },
];

export function decodeVinString(rawVin: string): VinDecodeResult {
  const vin = rawVin.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  const exact = SAMPLE_VIN_PROFILES.find((p) => p.vin === vin);
  if (exact) return exact;

  const wmi = vin.slice(0, 3);
  let makeModel = 'უნივერსალური ავტომობილი (VIN გაშიფრული)';
  let recommendedOilViscosity: VinDecodeResult['recommendedOilViscosity'] = '5W-30';
  let engine = '2.0L DOHC 16V';
  let fuelType = 'ბენზინი';
  let oilCapacityLiters = '4.5 ლიტრი';
  let oilPackagePriceGel = 205;

  if (wmi.startsWith('JT') || wmi.startsWith('4T') || wmi.startsWith('5T')) {
    makeModel = 'Toyota / Lexus';
    recommendedOilViscosity = '0W-20';
    engine = '2.0L / 2.5L Dual VVT-i';
    oilPackagePriceGel = 195;
  } else if (wmi.startsWith('JF')) {
    makeModel = 'Subaru';
    recommendedOilViscosity = '0W-20';
    engine = '2.5L Boxer';
    oilCapacityLiters = '4.8 ლიტრი';
    oilPackagePriceGel = 215;
  } else if (wmi.startsWith('WB') || wmi.startsWith('WA') || wmi.startsWith('WD')) {
    makeModel = wmi.startsWith('WB') ? 'BMW' : wmi.startsWith('WA') ? 'Audi' : 'Mercedes-Benz';
    recommendedOilViscosity = '5W-40';
    engine = '2.0L Turbocharged';
    oilCapacityLiters = '5.2 ლიტრი';
    oilPackagePriceGel = 245;
  } else if (wmi.startsWith('1F') || wmi.startsWith('3F')) {
    makeModel = 'Ford';
    recommendedOilViscosity = '5W-20';
    engine = '1.5L / 2.0L EcoBoost';
    oilPackagePriceGel = 205;
  } else if (wmi.startsWith('KM') || wmi.startsWith('KN')) {
    makeModel = wmi.startsWith('KM') ? 'Hyundai' : 'Kia';
    recommendedOilViscosity = '5W-30';
    engine = '2.0L GDI / Hybrid';
    oilPackagePriceGel = 195;
  }

  // Decode approximate model year from 10th VIN character
  const yearMap: Record<string, number> = {
    A: 2010, B: 2011, C: 2012, D: 2013, E: 2014, F: 2015, G: 2016,
    H: 2017, J: 2018, K: 2019, L: 2020, M: 2021, N: 2022, P: 2023, R: 2024,
  };
  const year = (vin.length >= 10 && yearMap[vin[9]]) ? yearMap[vin[9]] : 2016;

  return {
    vin: vin.padEnd(17, 'X').slice(0, 17),
    makeModel,
    year,
    engine,
    fuelType,
    recommendedOilViscosity,
    oilCapacityLiters,
    filterKitKa: `${makeModel} OEM-სტანდარტის ზეთის, ჰაერისა და სალონის ფილტრების კომპლექტი`,
    oilPackagePriceGel,
    intervalKm: 7000,
  };
}
