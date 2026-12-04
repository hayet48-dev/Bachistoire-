import rooseveltImg from '../assets/images/roosevelt_cartoon_1796384104357.jpg';
import trumanImg from '../assets/images/truman_cartoon_1796384104538.jpg';
import eisenhowerImg from '../assets/images/eisenhower_cartoon_1796384627987.jpg';
import kennedyImg from '../assets/images/kennedy_cartoon_1796384627119.jpg';
import nixonImg from '../assets/images/nixon_cartoon_1796384630086.jpg';
import carterImg from '../assets/images/carter_cartoon_1796384629293.jpg';
import reaganImg from '../assets/images/reagan_cartoon_1796384628707.jpg';
import bushSrImg from '../assets/images/bush_sr_cartoon_1796385183120.jpg';
import marshallImg from '../assets/images/marshall_cartoon_1796385183505.jpg';
import stalinImg from '../assets/images/stalin_cartoon_1796387871923.jpg';
import khrushchevImg from '../assets/images/khrushchev_cartoon_1796387873386.jpg';
import brezhnevImg from '../assets/images/brezhnev_cartoon_1796387873304.jpg';
import gorbachevImg from '../assets/images/gorbachev_cartoon_1796387874631.jpg';
import zhdanovImg from '../assets/images/zhdanov_cartoon_1796387874707.jpg';
import bulganinImg from '../assets/images/bulganin_cartoon_1796387875071.jpg';

export type FigureBranchIcon =
  | 'yalta_conference'
  | 'two_bombs'
  | 'truman_doctrine'
  | 'containment'
  | 'hardline'
  | 'eisenhower_project'
  | 'fill_vacuum'
  | 'suez_crisis'
  | 'cuba_missiles'
  | 'anti_racism'
  | 'red_hotline'
  | 'assassinated'
  | 'vietnam_end'
  | 'salt_1'
  | 'watergate'
  | 'salt_2'
  | 'afghanistan'
  | 'star_wars'
  | 'anti_communist'
  | 'cold_war_end'
  | 'ussr_collapse'
  | 'malta_paris'
  | 'new_world_order'
  | 'marshall_plan'
  | 'soviet_superpower'
  | 'troika'
  | 'peaceful_coexistence'
  | 'opposition'
  | 'exile_kazakhstan'
  | 'ally_handshake'
  | 'defense_minister'
  | 'prague_spring'
  | 'salt_1_2'
  | 'perestroika_glasnost'
  | 'zhdanov_doctrine'
  | 'cominform'
  | 'comecon_cominform'
  | 'dissolve_cominform';

export type BranchPosition =
  | 'top-right'
  | 'bottom-right'
  | 'top-left'
  | 'bottom-left';

export type FigureCategoryId = 'american' | 'soviet' | 'third_world';

export interface FigureCategoryMeta {
  id: FigureCategoryId;
  title: string;
  cardBorder: string;
  iconBox: string;
  titleHover: string;
}

export const FIGURE_CATEGORIES: FigureCategoryMeta[] = [
  {
    id: 'american',
    title: 'الشخصيات الأمريكية',
    cardBorder: 'border-blue-200/90 hover:border-blue-500',
    iconBox: 'bg-blue-100 border-blue-300 text-blue-700 group-hover:bg-blue-200/80',
    titleHover: 'group-hover:text-blue-800',
  },
  {
    id: 'soviet',
    title: 'الشخصيات السوفياتية',
    cardBorder: 'border-rose-200/90 hover:border-rose-500',
    iconBox: 'bg-rose-100 border-rose-300 text-rose-700 group-hover:bg-rose-200/80',
    titleHover: 'group-hover:text-rose-800',
  },
  {
    id: 'third_world',
    title: 'شخصيات العالم الثالث',
    cardBorder: 'border-emerald-200/90 hover:border-emerald-500',
    iconBox: 'bg-emerald-100 border-emerald-300 text-emerald-700 group-hover:bg-emerald-200/80',
    titleHover: 'group-hover:text-emerald-800',
  },
];

export interface FigureMindMapBranch {
  id: string;
  position: BranchPosition;
  text: string;
  icon: FigureBranchIcon;
}

export interface HistoryFigureCard {
  id: string;
  category: FigureCategoryId;
  name: string;
  aboveHeadDefinition: string;
  imageSrc?: string;
  inlineSvgVariant?: 'malenko';
  imageAlt: string;
  branches: FigureMindMapBranch[];
}

const SHARED_COLD_WAR_US_PRESIDENT_DEF =
  'رئيس الولايات المتحدة الأمريكية شهد فترة من فترات الحرب الباردة';

const SHARED_COLD_WAR_SOVIET_LEADER_DEF =
  'زعيم سياسي سوفياتي خلال فترة من فترات الحرب الباردة';

export const HISTORY_UNIT1_FIGURES: HistoryFigureCard[] = [
  // ======================== AMERICAN FIGURES ========================
  {
    id: 'roosevelt',
    category: 'american',
    name: 'فرانكلين روزفلت',
    aboveHeadDefinition:
      'رئيس الولايات المتحدة الأمريكية قاد بلاده خلال الحرب العالمية الثانية',
    imageSrc: rooseveltImg,
    imageAlt: 'رسم توضيحي للرئيس الأمريكي فرانكلين روزفلت',
    branches: [
      {
        id: 'r-yalta',
        position: 'top-right',
        text: 'مؤتمر يالطا 1945',
        icon: 'yalta_conference',
      },
    ],
  },
  {
    id: 'truman',
    category: 'american',
    name: 'هاري ترومان',
    aboveHeadDefinition: SHARED_COLD_WAR_US_PRESIDENT_DEF,
    imageSrc: trumanImg,
    imageAlt: 'رسم توضيحي للرئيس الأمريكي هاري ترومان',
    branches: [
      {
        id: 't-bombs',
        position: 'top-right',
        text: 'القنبلتين على اليابان 1945',
        icon: 'two_bombs',
      },
      {
        id: 't-doctrine',
        position: 'top-left',
        text: 'مبدأ ترومان 1947',
        icon: 'truman_doctrine',
      },
      {
        id: 't-containment',
        position: 'bottom-left',
        text: 'سياسة الاحتواء',
        icon: 'containment',
      },
      {
        id: 't-hardline',
        position: 'bottom-right',
        text: 'التشدد',
        icon: 'hardline',
      },
    ],
  },
  {
    id: 'eisenhower',
    category: 'american',
    name: 'دوايت إيزنهاور',
    aboveHeadDefinition: SHARED_COLD_WAR_US_PRESIDENT_DEF,
    imageSrc: eisenhowerImg,
    imageAlt: 'رسم توضيحي للرئيس الأمريكي دوايت إيزنهاور',
    branches: [
      {
        id: 'e-project',
        position: 'top-right',
        text: 'مشروع إيزنهاور',
        icon: 'eisenhower_project',
      },
      {
        id: 'e-vacuum',
        position: 'top-left',
        text: 'سياسة ملء الفراغ',
        icon: 'fill_vacuum',
      },
      {
        id: 'e-suez',
        position: 'bottom-right',
        text: 'أزمة السويس',
        icon: 'suez_crisis',
      },
    ],
  },
  {
    id: 'kennedy',
    category: 'american',
    name: 'جون كينيدي',
    aboveHeadDefinition: SHARED_COLD_WAR_US_PRESIDENT_DEF,
    imageSrc: kennedyImg,
    imageAlt: 'رسم توضيحي للرئيس الأمريكي جون كينيدي',
    branches: [
      {
        id: 'k-cuba',
        position: 'top-right',
        text: 'أزمة الصواريخ كوبا 1962',
        icon: 'cuba_missiles',
      },
      {
        id: 'k-racism',
        position: 'bottom-right',
        text: 'ضد التمييز العنصري',
        icon: 'anti_racism',
      },
      {
        id: 'k-hotline',
        position: 'top-left',
        text: 'إنشاء الخط الهاتفي الأحمر',
        icon: 'red_hotline',
      },
      {
        id: 'k-assassinated',
        position: 'bottom-left',
        text: 'اغتيل 1963',
        icon: 'assassinated',
      },
    ],
  },
  {
    id: 'nixon',
    category: 'american',
    name: 'ريتشارد نيكسون',
    aboveHeadDefinition: SHARED_COLD_WAR_US_PRESIDENT_DEF,
    imageSrc: nixonImg,
    imageAlt: 'رسم توضيحي للرئيس الأمريكي ريتشارد نيكسون',
    branches: [
      {
        id: 'n-vietnam',
        position: 'top-right',
        text: 'نهاية حرب الفيتنام',
        icon: 'vietnam_end',
      },
      {
        id: 'n-salt1',
        position: 'top-left',
        text: 'سالت I 1972',
        icon: 'salt_1',
      },
      {
        id: 'n-watergate',
        position: 'bottom-right',
        text: 'استقال فضيحة ووترغيت',
        icon: 'watergate',
      },
    ],
  },
  {
    id: 'carter',
    category: 'american',
    name: 'جيمي كارتر',
    aboveHeadDefinition: SHARED_COLD_WAR_US_PRESIDENT_DEF,
    imageSrc: carterImg,
    imageAlt: 'رسم توضيحي للرئيس الأمريكي جيمي كارتر',
    branches: [
      {
        id: 'c-salt2',
        position: 'top-right',
        text: 'سالت II 1979',
        icon: 'salt_2',
      },
      {
        id: 'c-afghanistan',
        position: 'top-left',
        text: 'الغزو السوفياتي أفغانستان 1979',
        icon: 'afghanistan',
      },
    ],
  },
  {
    id: 'reagan',
    category: 'american',
    name: 'رونالد ريغن',
    aboveHeadDefinition: SHARED_COLD_WAR_US_PRESIDENT_DEF,
    imageSrc: reaganImg,
    imageAlt: 'رسم توضيحي للرئيس الأمريكي رونالد ريغن',
    branches: [
      {
        id: 'rg-hardline',
        position: 'top-right',
        text: 'اتبع سياسة خارجية متشددة',
        icon: 'hardline',
      },
      {
        id: 'rg-starwars',
        position: 'top-left',
        text: 'حرب النجوم 1983',
        icon: 'star_wars',
      },
      {
        id: 'rg-anticomm',
        position: 'bottom-right',
        text: 'دعم الحركات المناهضة للشيوعية',
        icon: 'anti_communist',
      },
    ],
  },
  {
    id: 'bush-sr',
    category: 'american',
    name: 'جورج بوش الأب',
    aboveHeadDefinition:
      'رئيس الولايات المتحدة الأمريكية شهد نهاية الحرب الباردة',
    imageSrc: bushSrImg,
    imageAlt: 'رسم توضيحي للرئيس الأمريكي جورج بوش الأب',
    branches: [
      {
        id: 'b-end',
        position: 'top-right',
        text: 'نهاية الحرب الباردة',
        icon: 'cold_war_end',
      },
      {
        id: 'b-ussr',
        position: 'bottom-right',
        text: 'انهيار السوفيات',
        icon: 'ussr_collapse',
      },
      {
        id: 'b-summits',
        position: 'top-left',
        text: 'مؤتمر مالطا وباريس',
        icon: 'malta_paris',
      },
      {
        id: 'b-nwo',
        position: 'bottom-left',
        text: 'النظام الدولي الجديد',
        icon: 'new_world_order',
      },
    ],
  },
  {
    id: 'marshall',
    category: 'american',
    name: 'جورج مارشال',
    aboveHeadDefinition: 'وزير الخارجية أمريكي شهد فترة من فترات الحرب الباردة',
    imageSrc: marshallImg,
    imageAlt: 'رسم توضيحي لوزير الخارجية الأمريكي جورج مارشال',
    branches: [
      {
        id: 'm-plan',
        position: 'top-right',
        text: 'صاحب مشروع مارشال 1947',
        icon: 'marshall_plan',
      },
      {
        id: 'm-conferences',
        position: 'top-left',
        text: 'حضر مؤتمر يالطا وبوتسدام',
        icon: 'yalta_conference',
      },
    ],
  },

  // ======================== SOVIET FIGURES ========================
  {
    id: 'stalin',
    category: 'soviet',
    name: 'جوزيف ستالين',
    aboveHeadDefinition: SHARED_COLD_WAR_SOVIET_LEADER_DEF,
    imageSrc: stalinImg,
    imageAlt: 'رسم توضيحي للزعيم السوفياتي جوزيف ستالين',
    branches: [
      {
        id: 'st-hardline',
        position: 'top-right',
        text: 'عرف بتشدده وتعصبه',
        icon: 'hardline',
      },
      {
        id: 'st-superpower',
        position: 'top-left',
        text: 'ساهم في جعل السوفيات قوة عالمية',
        icon: 'soviet_superpower',
      },
      {
        id: 'st-yalta',
        position: 'bottom-right',
        text: 'حضر مؤتمري يالطا وبوتسدام',
        icon: 'yalta_conference',
      },
      {
        id: 'st-comecon-cominform',
        position: 'bottom-left',
        text: 'مؤسس الكوميكون ومكتب الكومنفورم',
        icon: 'comecon_cominform',
      },
    ],
  },
  {
    id: 'khrushchev',
    category: 'soviet',
    name: 'نيكيتا خروتشوف',
    aboveHeadDefinition: SHARED_COLD_WAR_SOVIET_LEADER_DEF,
    imageSrc: khrushchevImg,
    imageAlt: 'رسم توضيحي للزعيم السوفياتي نيكيتا خروتشوف',
    branches: [
      {
        id: 'kh-troika',
        position: 'top-right',
        text: 'أحد أعضاء الترويكا',
        icon: 'troika',
      },
      {
        id: 'kh-coexist',
        position: 'top-left',
        text: 'صاحب مبادرة التعايش السلمي',
        icon: 'peaceful_coexistence',
      },
      {
        id: 'kh-cuba',
        position: 'bottom-right',
        text: 'شهدت فترته أزمة كوبا',
        icon: 'cuba_missiles',
      },
      {
        id: 'kh-dissolve-cominform',
        position: 'bottom-left',
        text: 'حل مكتب الكومنفورم',
        icon: 'dissolve_cominform',
      },
    ],
  },
  {
    id: 'malenko',
    category: 'soviet',
    name: 'مالنكوف',
    aboveHeadDefinition: 'سياسي سوفياتي شهد فترة من فترات الحرب الباردة',
    inlineSvgVariant: 'malenko',
    imageAlt: 'رسم توضيحي للسياسي السوفياتي مالنكوف',
    branches: [
      {
        id: 'mk-troika',
        position: 'top-right',
        text: 'أحد أعضاء الترويكا',
        icon: 'troika',
      },
      {
        id: 'mk-oppose',
        position: 'top-left',
        text: 'من معارضي خروتشوف',
        icon: 'opposition',
      },
      {
        id: 'mk-exile',
        position: 'bottom-right',
        text: 'نفي إلى كازاخستان',
        icon: 'exile_kazakhstan',
      },
    ],
  },
  {
    id: 'bulganin',
    category: 'soviet',
    name: 'بولغالين',
    aboveHeadDefinition: 'سياسي سوفياتي شهد فترة من فترات الحرب الباردة',
    imageSrc: bulganinImg,
    imageAlt: 'رسم توضيحي للسياسي السوفياتي نيكولاي بولغالين',
    branches: [
      {
        id: 'bg-troika',
        position: 'top-right',
        text: 'أحد أعضاء الترويكا',
        icon: 'troika',
      },
      {
        id: 'bg-coexist',
        position: 'bottom-right',
        text: 'من مؤيدي مبادرة التعايش السلمي',
        icon: 'peaceful_coexistence',
      },
      {
        id: 'bg-ally',
        position: 'top-left',
        text: 'حليف خروتشوف',
        icon: 'ally_handshake',
      },
      {
        id: 'bg-defense',
        position: 'bottom-left',
        text: 'وزير الدفاع',
        icon: 'defense_minister',
      },
    ],
  },
  {
    id: 'brezhnev',
    category: 'soviet',
    name: 'ليونيد بريجنيف',
    aboveHeadDefinition: SHARED_COLD_WAR_SOVIET_LEADER_DEF,
    imageSrc: brezhnevImg,
    imageAlt: 'رسم توضيحي للزعيم السوفياتي ليونيد بريجنيف',
    branches: [
      {
        id: 'br-prague',
        position: 'top-right',
        text: 'شهدت فترته أزمة براغ',
        icon: 'prague_spring',
      },
      {
        id: 'br-afghanistan',
        position: 'top-left',
        text: 'أفغانستان 1979',
        icon: 'afghanistan',
      },
      {
        id: 'br-salt',
        position: 'bottom-right',
        text: 'وقع سالت 1 و 2',
        icon: 'salt_1_2',
      },
    ],
  },
  {
    id: 'gorbachev',
    category: 'soviet',
    name: 'ميخائيل غورباتشوف',
    aboveHeadDefinition:
      'آخر رئيس للاتحاد السوفياتي شهد نهاية الحرب الباردة وانهيار الاتحاد السوفياتي',
    imageSrc: gorbachevImg,
    imageAlt: 'رسم توضيحي للزعيم السوفياتي ميخائيل غورباتشوف',
    branches: [
      {
        id: 'gb-reforms',
        position: 'top-right',
        text: 'صاحب إصلاحات البروستوريكا والغلاسنوست',
        icon: 'perestroika_glasnost',
      },
      {
        id: 'gb-collapse',
        position: 'top-left',
        text: 'تفكك السوفيات في فترته',
        icon: 'ussr_collapse',
      },
      {
        id: 'gb-summits',
        position: 'bottom-right',
        text: 'حضر مؤتمر مالطا وباريس',
        icon: 'malta_paris',
      },
    ],
  },
  {
    id: 'zhdanov',
    category: 'soviet',
    name: 'أندري جدانوف',
    aboveHeadDefinition: 'سياسي سوفياتي شهد فترة من فترات الحرب الباردة',
    imageSrc: zhdanovImg,
    imageAlt: 'رسم توضيحي للسياسي السوفياتي أندري جدانوف',
    branches: [
      {
        id: 'zd-doctrine',
        position: 'top-right',
        text: 'صاحب مبدأ جدانوف 1947',
        icon: 'zhdanov_doctrine',
      },
      {
        id: 'zd-cominform',
        position: 'top-left',
        text: 'من مؤسسي مكتب الكومنفورم',
        icon: 'cominform',
      },
    ],
  },
];
