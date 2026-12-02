import { getCountryMeta } from './countriesAr';
import { KeyColorStyle, getKeyColorForIndex } from '../utils/keyPalette';

export type SubjectId = 'history' | 'geography';

export type MapId =
  | 'hist_cold_war_alliances'
  | 'hist_marshall_plan'
  | 'hist_un_security_council'
  | 'hist_western_bloc'
  | 'hist_eastern_bloc'
  | 'hist_warsaw_pact'
  | 'hist_nato'
  | 'hist_seato'
  | 'hist_cento'
  | 'hist_comecon'
  | 'hist_non_aligned_founders'
  | 'hist_non_aligned_hosts'
  | 'hist_cold_war_crises'
  | 'geo_g7_russia'
  | 'geo_stock_exchanges'
  | 'geo_brics'
  | 'geo_opec'
  | 'geo_classification'
  | 'geo_organizations_hq';

export interface CompositeRegionConfig {
  arName: string;
  memberIds: string[];
  primaryMemberId: string;
  anchor?: [number, number];
  capitalAr?: string;
}

export interface CityMarkerConfig {
  id: string;
  countryId: string;
  cityAr: string;
  labelAr: string;
  shortMapLabel: string;
  coordinates: [number, number];
}

export interface ItemGroupStyle extends KeyColorStyle {
  labelAr: string;
}

export interface GeoDividingLineConfig {
  labelAr: string;
  coordinates: [number, number][];
  labelCoordinates: [number, number];
}

export interface ExercisePreset {
  id: string;
  title: string;
  description: string;
  requiredIds: string[];
  /** Optional thematic label per canonical country/marker ID */
  itemLabels?: Record<string, string>;
}

export interface MapConfig {
  id: MapId;
  subject: SubjectId;
  isWorldScale?: boolean;
  /** Divide Germany along the 1949-1990 Cold War border into West Germany and East Germany */
  splitGermany?: boolean;
  title: string;
  shortTitle: string;
  subtitle: string;
  projectionType: 'mercator' | 'naturalEarth1';
  center: [number, number];
  scale: number;
  focusBounds?: [number, number, number, number];
  /** Historical country naming overrides (e.g. Russia -> الاتحاد السوفييتي) */
  countryNameOverrides?: Record<string, string>;
  /** Unified historical entities spanning multiple modern polygons */
  compositeRegions?: Record<string, CompositeRegionConfig>;
  /** Clickable city/exchange/organization pins on the map */
  cityMarkers?: CityMarkerConfig[];
  /** Named semantic groups with shared colors (e.g. OPEC founders/members, North-South classification) */
  itemGroups?: Record<string, ItemGroupStyle>;
  /** Maps each required ID to its group key in itemGroups */
  itemGroupById?: Record<string, string>;
  /** Optional dividing line (e.g. Brandt Line between developed North and developing South) */
  dividingLine?: GeoDividingLineConfig;
  /** Optional contextual note displayed cleanly in the sidebar */
  historicalNote?: string;
  exercises: ExercisePreset[];
}

export const BRANDT_DIVIDING_LINE: GeoDividingLineConfig = {
  labelAr: 'الخط الفاصل (شمال - جنوب)',
  labelCoordinates: [-12, 34.5],
  coordinates: [
    [-152, 29],
    [-130, 31],
    [-117.1, 32.5],
    [-111.0, 31.3],
    [-106.5, 31.8],
    [-101.0, 29.5],
    [-97.1, 25.9],
    [-86.0, 24.5],
    [-79.5, 24.0],
    [-68.0, 26.5],
    [-40.0, 31.0],
    [-12.0, 34.5],
    [-5.6, 35.9],
    [4.0, 38.0],
    [12.0, 37.2],
    [22.0, 34.5],
    [27.0, 35.8],
    [26.2, 40.2],
    [29.1, 41.2],
    [35.0, 42.5],
    [41.5, 41.8],
    [47.5, 41.3],
    [52.5, 42.0],
    [54.0, 46.5],
    [60.0, 50.5],
    [70.0, 54.0],
    [82.0, 51.0],
    [89.0, 49.0],
    [104.0, 50.0],
    [118.0, 49.5],
    [131.0, 48.0],
    [130.5, 42.5],
    [128.0, 38.2],
    [125.0, 38.0],
    [124.5, 34.0],
    [127.0, 33.2],
    [131.0, 33.5],
    [136.0, 29.0],
    [144.0, 22.0],
    [142.0, 10.0],
    [132.0, -5.0],
    [116.0, -9.5],
    [108.0, -21.0],
    [113.0, -36.0],
    [148.0, -45.5],
    [175.0, -47.5],
    [179.5, -33.0],
  ],
};

export const MAPS_CONFIG: MapConfig[] = [
  // ==========================================
  // خرائط التاريخ (History Maps)
  // ==========================================
  {
    id: 'hist_cold_war_alliances',
    subject: 'history',
    isWorldScale: true,
    splitGermany: true,
    title: 'مقرات الأحلاف العسكرية خلال الحرب الباردة',
    shortTitle: 'مقرات الأحلاف العسكرية',
    subtitle: 'تعيين مقرات الأحلاف العسكرية الخمسة خلال الحرب الباردة',
    projectionType: 'mercator',
    center: [62, 35],
    scale: 360,
    exercises: [
      {
        id: 'cold_war_alliances_hq',
        title: 'مقرات الأحلاف العسكرية',
        description: 'عيّن على الخريطة مقرات الأحلاف العسكرية خلال الحرب الباردة',
        requiredIds: ['Belgium', 'Philippines', 'Iraq', 'Turkey', 'Poland'],
        itemLabels: {
          Belgium: 'حلف الشمال الأطلسي',
          Philippines: 'حلف جنوب شرق آسيا',
          Iraq: 'حلف بغداد',
          Turkey: 'الحلف المركزي',
          Poland: 'حلف وارسو',
        },
      },
    ],
  },
  {
    id: 'hist_marshall_plan',
    subject: 'history',
    splitGermany: true,
    title: 'أهم الدول المستفيدة من مشروع مارشال',
    shortTitle: 'مشروع مارشال',
    subtitle: 'أهم الدول الأوروبية المستفيدة من المساعدات الأمريكية (1947)',
    projectionType: 'mercator',
    center: [9, 53],
    scale: 490,
    countryNameOverrides: {
      'United Kingdom': 'بريطانيا',
      Iceland: 'أيسلندا',
    },
    exercises: [
      {
        id: 'marshall_plan_countries',
        title: 'الدول المستفيدة من مشروع مارشال',
        description: 'عيّن الدول المستفيدة من مشروع مارشال في أوروبا الغربية',
        requiredIds: [
          'United Kingdom',
          'France',
          'Italy',
          'West Germany',
          'Belgium',
          'Netherlands',
          'Luxembourg',
          'Austria',
          'Denmark',
          'Norway',
          'Sweden',
          'Ireland',
          'Iceland',
          'Portugal',
          'Greece',
          'Turkey',
          'Switzerland',
        ],
      },
    ],
  },
  {
    id: 'hist_un_security_council',
    subject: 'history',
    isWorldScale: true,
    title: 'الدول الدائمة العضوية في مجلس الأمن',
    shortTitle: 'مجلس الأمن',
    subtitle: 'الدول الخمس صاحبة حق النقض (الفيتو) في مجلس الأمن الدولي',
    projectionType: 'naturalEarth1',
    center: [12, 18],
    scale: 170,
    countryNameOverrides: {
      'United Kingdom': 'بريطانيا',
    },
    historicalNote:
      'خلال الحرب الباردة كان المقعد للاتحاد السوفييتي، ثم واصلت روسيا شغله بعد تفكك الاتحاد السوفييتي سنة 1991.',
    exercises: [
      {
        id: 'un_security_council_p5',
        title: 'الأعضاء الدائمون في مجلس الأمن',
        description: 'عيّن الدول الخمس الدائمة العضوية في مجلس الأمن',
        requiredIds: [
          'United States of America',
          'United Kingdom',
          'France',
          'China',
          'Russia',
        ],
      },
    ],
  },
  {
    id: 'hist_western_bloc',
    subject: 'history',
    isWorldScale: true,
    splitGermany: true,
    title: 'خريطة أهم دول المعسكر الغربي',
    shortTitle: 'المعسكر الغربي',
    subtitle: 'أبرز دول المعسكر الغربي الرأسمالي خلال الحرب الباردة',
    projectionType: 'naturalEarth1',
    center: [12, 12],
    scale: 170,
    countryNameOverrides: {
      'United Kingdom': 'بريطانيا',
      Australia: 'أستراليا',
    },
    exercises: [
      {
        id: 'western_bloc_countries',
        title: 'أهم دول المعسكر الغربي',
        description: 'عيّن أهم دول المعسكر الغربي على الخريطة',
        requiredIds: [
          'United States of America',
          'Canada',
          'United Kingdom',
          'France',
          'Belgium',
          'Luxembourg',
          'Australia',
        ],
      },
    ],
  },
  {
    id: 'hist_eastern_bloc',
    subject: 'history',
    isWorldScale: true,
    splitGermany: true,
    title: 'خريطة أهم دول المعسكر الشرقي',
    shortTitle: 'المعسكر الشرقي',
    subtitle: 'أبرز دول المعسكر الشرقي الاشتراكي خلال الحرب الباردة',
    projectionType: 'naturalEarth1',
    center: [22, 22],
    scale: 170,
    countryNameOverrides: {
      Russia: 'الاتحاد السوفييتي',
    },
    exercises: [
      {
        id: 'eastern_bloc_countries',
        title: 'أهم دول المعسكر الشرقي',
        description: 'عيّن أهم دول المعسكر الشرقي على الخريطة',
        requiredIds: [
          'Russia',
          'Poland',
          'Hungary',
          'Romania',
          'Cuba',
          'North Korea',
        ],
      },
    ],
  },
  {
    id: 'hist_warsaw_pact',
    subject: 'history',
    splitGermany: true,
    title: 'أهم الدول الأعضاء في حلف وارسو',
    shortTitle: 'حلف وارسو',
    subtitle: 'الدول الأعضاء في حلف وارسو العسكري (1955)',
    projectionType: 'naturalEarth1',
    center: [60, 52],
    scale: 300,
    countryNameOverrides: {
      Russia: 'الاتحاد السوفييتي',
    },
    compositeRegions: {
      Czechoslovakia: {
        arName: 'تشيكوسلوفاكيا',
        memberIds: ['Czechia', 'Slovakia'],
        primaryMemberId: 'Czechia',
        anchor: [16.8, 49.3],
        capitalAr: 'براغ',
      },
    },
    exercises: [
      {
        id: 'warsaw_pact_members',
        title: 'أعضاء حلف وارسو',
        description: 'عيّن الدول الثماني الأعضاء في حلف وارسو',
        requiredIds: [
          'Russia',
          'Poland',
          'East Germany',
          'Czechoslovakia',
          'Hungary',
          'Romania',
          'Bulgaria',
          'Albania',
        ],
      },
    ],
  },
  {
    id: 'hist_nato',
    subject: 'history',
    splitGermany: true,
    title: 'أهم الدول الأعضاء في الحلف الأطلسي NATO',
    shortTitle: 'الحلف الأطلسي NATO',
    subtitle: 'أبرز الدول الأعضاء في حلف شمال الأطلسي (1949)',
    projectionType: 'naturalEarth1',
    center: [-25, 44],
    scale: 260,
    countryNameOverrides: {
      'United Kingdom': 'بريطانيا',
      Iceland: 'أيسلندا',
    },
    exercises: [
      {
        id: 'nato_members',
        title: 'أعضاء الحلف الأطلسي',
        description: 'عيّن الدول الأعضاء في الحلف الأطلسي NATO',
        requiredIds: [
          'United States of America',
          'Canada',
          'United Kingdom',
          'France',
          'Belgium',
          'Netherlands',
          'Luxembourg',
          'Italy',
          'Portugal',
          'Norway',
          'Denmark',
          'Iceland',
          'Greece',
          'Turkey',
        ],
      },
    ],
  },
  {
    id: 'hist_seato',
    subject: 'history',
    isWorldScale: true,
    title: 'أهم الدول الأعضاء في حلف جنوب شرق آسيا SEATO',
    shortTitle: 'حلف جنوب شرق آسيا SEATO',
    subtitle: 'الدول الثماني الأعضاء في حلف جنوب شرق آسيا (1954)',
    projectionType: 'naturalEarth1',
    center: [12, 10],
    scale: 170,
    countryNameOverrides: {
      'United Kingdom': 'بريطانيا',
    },
    exercises: [
      {
        id: 'seato_members',
        title: 'أعضاء حلف جنوب شرق آسيا',
        description: 'عيّن الدول الثماني الأعضاء في حلف جنوب شرق آسيا SEATO',
        requiredIds: [
          'United States of America',
          'United Kingdom',
          'France',
          'Australia',
          'New Zealand',
          'Pakistan',
          'Thailand',
          'Philippines',
        ],
      },
    ],
  },
  {
    id: 'hist_cento',
    subject: 'history',
    title: 'أهم الدول الأعضاء في حلف بغداد / الحلف المركزي CENTO',
    shortTitle: 'حلف بغداد / المركزي CENTO',
    subtitle: 'الدول الأعضاء في حلف بغداد ثم الحلف المركزي',
    projectionType: 'mercator',
    center: [34, 38],
    scale: 440,
    countryNameOverrides: {
      'United Kingdom': 'بريطانيا',
    },
    exercises: [
      {
        id: 'cento_members',
        title: 'أعضاء حلف بغداد / المركزي',
        description: 'عيّن الدول الخمس الأعضاء في حلف بغداد / الحلف المركزي',
        requiredIds: ['Iraq', 'Turkey', 'Iran', 'United Kingdom', 'Pakistan'],
      },
    ],
  },
  {
    id: 'hist_comecon',
    subject: 'history',
    isWorldScale: true,
    splitGermany: true,
    title: 'أهم الدول الأعضاء في منظمة الكوميكون COMECON',
    shortTitle: 'منظمة الكوميكون COMECON',
    subtitle: 'مجلس التعاون الاقتصادي المتبادل للمعسكر الشرقي (1949)',
    projectionType: 'naturalEarth1',
    center: [22, 22],
    scale: 170,
    countryNameOverrides: {
      Russia: 'الاتحاد السوفييتي',
    },
    compositeRegions: {
      Czechoslovakia: {
        arName: 'تشيكوسلوفاكيا',
        memberIds: ['Czechia', 'Slovakia'],
        primaryMemberId: 'Czechia',
        anchor: [16.8, 49.3],
        capitalAr: 'براغ',
      },
    },
    exercises: [
      {
        id: 'comecon_members',
        title: 'أعضاء منظمة الكوميكون',
        description: 'عيّن الدول الأعضاء في منظمة الكوميكون COMECON',
        requiredIds: [
          'Russia',
          'Poland',
          'Czechoslovakia',
          'Hungary',
          'Romania',
          'Bulgaria',
          'East Germany',
          'Albania',
          'Mongolia',
          'Cuba',
          'Vietnam',
        ],
      },
    ],
  },
  {
    id: 'hist_non_aligned_founders',
    subject: 'history',
    isWorldScale: true,
    title: 'الدول الخمس البارزة في تأسيس حركة عدم الانحياز',
    shortTitle: 'تأسيس حركة عدم الانحياز',
    subtitle: 'الدول المؤسسة لحركة عدم الانحياز (مؤتمر بلغراد 1961)',
    projectionType: 'naturalEarth1',
    center: [48, 22],
    scale: 245,
    compositeRegions: {
      Yugoslavia: {
        arName: 'يوغوسلافيا',
        memberIds: [
          'Serbia',
          'Croatia',
          'Bosnia and Herz.',
          'Slovenia',
          'Montenegro',
          'Macedonia',
          'Kosovo',
        ],
        primaryMemberId: 'Bosnia and Herz.',
        anchor: [19.2, 44.0],
        capitalAr: 'بلغراد',
      },
    },
    exercises: [
      {
        id: 'non_aligned_founders_list',
        title: 'الدول المؤسسة لعدم الانحياز',
        description: 'عيّن الدول الخمس البارزة في تأسيس حركة عدم الانحياز',
        requiredIds: ['Egypt', 'India', 'Yugoslavia', 'Indonesia', 'Ghana'],
      },
    ],
  },
  {
    id: 'hist_non_aligned_hosts',
    subject: 'history',
    isWorldScale: true,
    title: 'أهم الدول التي استضافت مؤتمرات حركة عدم الانحياز',
    shortTitle: 'مؤتمرات عدم الانحياز',
    subtitle: 'أبرز الدول المستضيفة لقمم حركة عدم الانحياز',
    projectionType: 'naturalEarth1',
    center: [12, 12],
    scale: 170,
    countryNameOverrides: {
      'Sri Lanka': 'سيرلانكا',
    },
    exercises: [
      {
        id: 'non_aligned_hosts_list',
        title: 'دول استضافت مؤتمرات عدم الانحياز',
        description: 'عيّن أهم الدول التي استضافت مؤتمرات حركة عدم الانحياز',
        requiredIds: ['Algeria', 'Cuba', 'Sri Lanka', 'Zambia', 'Egypt'],
      },
    ],
  },
  {
    id: 'hist_cold_war_crises',
    subject: 'history',
    isWorldScale: true,
    title: 'خريطة الأزمات الدولية أثناء الحرب الباردة',
    shortTitle: 'الأزمات الدولية',
    subtitle: 'أبرز بؤر الأزمات الدولية خلال الحرب الباردة (برلين، السويس، كوريا، كوبا)',
    projectionType: 'naturalEarth1',
    center: [15, 22],
    scale: 175,
    compositeRegions: {
      Korea: {
        arName: 'كوريا',
        memberIds: ['North Korea', 'South Korea'],
        primaryMemberId: 'North Korea',
        anchor: [127.4, 38.2],
      },
    },
    exercises: [
      {
        id: 'cold_war_crises_list',
        title: 'الأزمات الدولية أثناء الحرب الباردة',
        description: 'عيّن مناطق الأزمات الدولية الأربع أثناء الحرب الباردة',
        requiredIds: ['Germany', 'Egypt', 'Korea', 'Cuba'],
      },
    ],
  },

  // ==========================================
  // خرائط الجغرافيا (Geography Maps)
  // ==========================================
  {
    id: 'geo_g7_russia',
    subject: 'geography',
    isWorldScale: true,
    title: 'خريطة مجموعة الدول السبع الكبرى + روسيا',
    shortTitle: 'الدول السبع + روسيا',
    subtitle: 'تضم الدول الصناعية الكبرى في العالم (مجموعة السبع G7 + روسيا)',
    projectionType: 'naturalEarth1',
    center: [12, 22],
    scale: 175,
    countryNameOverrides: {
      'United Kingdom': 'بريطانيا',
    },
    historicalNote:
      'تضم هذه المجموعة الدول الصناعية الكبرى في العالم: مجموعة الدول السبع (G7) بالإضافة إلى روسيا.',
    exercises: [
      {
        id: 'g7_plus_russia',
        title: 'الدول الصناعية الكبرى (G7 + روسيا)',
        description: 'عيّن مجموعة الدول الصناعية السبع الكبرى وروسيا على الخريطة',
        requiredIds: [
          'United States of America',
          'Canada',
          'United Kingdom',
          'France',
          'Germany',
          'Italy',
          'Japan',
          'Russia',
        ],
      },
    ],
  },
  {
    id: 'geo_stock_exchanges',
    subject: 'geography',
    isWorldScale: true,
    title: 'خريطة أهم البورصات العالمية',
    shortTitle: 'أهم البورصات العالمية',
    subtitle: 'البورصات العالمية الكبرى (وول ستريت، شيكاغو، لندن، باريس، فرانكفورت، طوكيو)',
    projectionType: 'naturalEarth1',
    center: [20, 32],
    scale: 200,
    countryNameOverrides: {
      'United Kingdom': 'بريطانيا',
    },
    cityMarkers: [
      {
        id: 'ex_wall_street',
        countryId: 'United States of America',
        cityAr: 'نيويورك',
        labelAr: 'بورصة وول ستريت',
        shortMapLabel: 'نيويورك (وول ستريت)',
        coordinates: [-74.01, 40.71],
      },
      {
        id: 'ex_chicago',
        countryId: 'United States of America',
        cityAr: 'شيكاغو',
        labelAr: 'بورصة شيكاغو',
        shortMapLabel: 'شيكاغو',
        coordinates: [-87.63, 41.88],
      },
      {
        id: 'ex_london',
        countryId: 'United Kingdom',
        cityAr: 'لندن',
        labelAr: 'بورصة لندن',
        shortMapLabel: 'لندن',
        coordinates: [-0.13, 51.51],
      },
      {
        id: 'ex_paris',
        countryId: 'France',
        cityAr: 'باريس',
        labelAr: 'بورصة باريس',
        shortMapLabel: 'باريس',
        coordinates: [2.35, 48.86],
      },
      {
        id: 'ex_frankfurt',
        countryId: 'Germany',
        cityAr: 'فرانكفورت',
        labelAr: 'بورصة فرانكفورت',
        shortMapLabel: 'فرانكفورت',
        coordinates: [8.68, 50.11],
      },
      {
        id: 'ex_tokyo',
        countryId: 'Japan',
        cityAr: 'طوكيو',
        labelAr: 'بورصة طوكيو',
        shortMapLabel: 'طوكيو',
        coordinates: [139.69, 35.69],
      },
    ],
    exercises: [
      {
        id: 'world_stock_exchanges',
        title: 'أهم البورصات العالمية',
        description: 'عيّن مواقع البورصات العالمية الست على الخريطة',
        requiredIds: [
          'ex_wall_street',
          'ex_chicago',
          'ex_london',
          'ex_paris',
          'ex_frankfurt',
          'ex_tokyo',
        ],
        itemLabels: {
          ex_wall_street: 'بورصة وول ستريت (نيويورك، الولايات المتحدة)',
          ex_chicago: 'بورصة شيكاغو (شيكاغو، الولايات المتحدة)',
          ex_london: 'بورصة لندن (لندن، بريطانيا)',
          ex_paris: 'بورصة باريس (باريس، فرنسا)',
          ex_frankfurt: 'بورصة فرانكفورت (فرانكفورت، ألمانيا)',
          ex_tokyo: 'بورصة طوكيو (طوكيو، اليابان)',
        },
      },
    ],
  },
  {
    id: 'geo_brics',
    subject: 'geography',
    isWorldScale: true,
    title: 'خريطة دول البريكس (BRICS)',
    shortTitle: 'دول البريكس',
    subtitle: 'تكتل البريكس الاقتصادي: البرازيل، روسيا، الهند، الصين، جنوب إفريقيا',
    projectionType: 'naturalEarth1',
    center: [22, 16],
    scale: 175,
    exercises: [
      {
        id: 'brics_members',
        title: 'دول مجموعة البريكس',
        description: 'عيّن الدول الخمس في مجموعة البريكس على الخريطة',
        requiredIds: ['Brazil', 'Russia', 'India', 'China', 'South Africa'],
      },
    ],
  },
  {
    id: 'geo_opec',
    subject: 'geography',
    isWorldScale: true,
    title: 'خريطة دول الأوبك (المؤسسة والعضوة)',
    shortTitle: 'دول الأوبك',
    subtitle: 'الدول المؤسسة لمنظمة الأوبك والدول العضوة فيها',
    projectionType: 'naturalEarth1',
    center: [12, 16],
    scale: 185,
    itemGroups: {
      founder: {
        labelAr: 'دول مؤسسة (1960)',
        fill: '#FDBA74',
        stroke: '#C2410C',
        text: '#C2410C',
        swatchBg: '#EA580C',
      },
      member: {
        labelAr: 'دول عضوة',
        fill: '#5EEAD4',
        stroke: '#0F766E',
        text: '#0F766E',
        swatchBg: '#0D9488',
      },
    },
    itemGroupById: {
      Iraq: 'founder',
      Iran: 'founder',
      Kuwait: 'founder',
      'Saudi Arabia': 'founder',
      Venezuela: 'founder',
      Algeria: 'member',
      Libya: 'member',
      Nigeria: 'member',
    },
    historicalNote:
      'تأسست منظمة الأوبك سنة 1960 في بغداد من خمس دول مؤسسة (العراق، إيران، الكويت، السعودية، فنزويلا)، وانضمت إليها لاحقاً دول عضوة مثل الجزائر وليبيا ونيجيريا.',
    exercises: [
      {
        id: 'opec_all',
        title: 'دول الأوبك (المؤسسة والعضوة)',
        description: 'عيّن الدول المؤسسة والدول العضوة في منظمة الأوبك',
        requiredIds: [
          'Iraq',
          'Iran',
          'Kuwait',
          'Saudi Arabia',
          'Venezuela',
          'Algeria',
          'Libya',
          'Nigeria',
        ],
        itemLabels: {
          Iraq: 'العراق (دولة مؤسسة)',
          Iran: 'إيران (دولة مؤسسة)',
          Kuwait: 'الكويت (دولة مؤسسة)',
          'Saudi Arabia': 'السعودية (دولة مؤسسة)',
          Venezuela: 'فنزويلا (دولة مؤسسة)',
          Algeria: 'الجزائر (دولة عضوة)',
          Libya: 'ليبيا (دولة عضوة)',
          Nigeria: 'نيجيريا (دولة عضوة)',
        },
      },
      {
        id: 'opec_founders',
        title: 'الدول المؤسسة للأوبك فقط (5)',
        description: 'عيّن الدول الخمس المؤسسة لمنظمة الأوبك',
        requiredIds: ['Iraq', 'Iran', 'Kuwait', 'Saudi Arabia', 'Venezuela'],
        itemLabels: {
          Iraq: 'العراق (دولة مؤسسة)',
          Iran: 'إيران (دولة مؤسسة)',
          Kuwait: 'الكويت (دولة مؤسسة)',
          'Saudi Arabia': 'السعودية (دولة مؤسسة)',
          Venezuela: 'فنزويلا (دولة مؤسسة)',
        },
      },
      {
        id: 'opec_members_only',
        title: 'الدول العضوة في الأوبك (3)',
        description: 'عيّن الدول العضوة في منظمة الأوبك',
        requiredIds: ['Algeria', 'Libya', 'Nigeria'],
        itemLabels: {
          Algeria: 'الجزائر (دولة عضوة)',
          Libya: 'ليبيا (دولة عضوة)',
          Nigeria: 'نيجيريا (دولة عضوة)',
        },
      },
    ],
  },
  {
    id: 'geo_classification',
    subject: 'geography',
    isWorldScale: true,
    title: 'خريطة التصنيف والخط الفاصل',
    shortTitle: 'التصنيف والخط الفاصل',
    subtitle: 'تصنيف دول العالم (المتقدم والمتخلف) والخط الفاصل بين الشمال والجنوب',
    projectionType: 'naturalEarth1',
    center: [12, 12],
    scale: 170,
    countryNameOverrides: {
      'United Kingdom': 'بريطانيا',
    },
    dividingLine: BRANDT_DIVIDING_LINE,
    itemGroups: {
      industrial: {
        labelAr: 'الدول الصناعية الكبرى (G7 + روسيا)',
        fill: '#60A5FA',
        stroke: '#1D4ED8',
        text: '#1E3A8A',
        swatchBg: '#2563EB',
      },
      developed: {
        labelAr: 'الدول المتقدمة (المتطورة)',
        fill: '#34D399',
        stroke: '#047857',
        text: '#065F46',
        swatchBg: '#059669',
      },
      less_developed: {
        labelAr: 'الدول الأقل تقدماً (أوروبا الشرقية)',
        fill: '#A5B4FC',
        stroke: '#4338CA',
        text: '#3730A3',
        swatchBg: '#6366F1',
      },
      emerging: {
        labelAr: 'الدول الصاعدة (الناشئة)',
        fill: '#FDE047',
        stroke: '#B45309',
        text: '#92400E',
        swatchBg: '#EAB308',
      },
      developing: {
        labelAr: 'الدول النامية (السائرة في طريق النمو)',
        fill: '#FDBA74',
        stroke: '#C2410C',
        text: '#9A3412',
        swatchBg: '#EA580C',
      },
      least_developed: {
        labelAr: 'الدول الأكثر تخلفاً (متخلفة جداً)',
        fill: '#FCA5A5',
        stroke: '#B91C1C',
        text: '#991B1B',
        swatchBg: '#DC2626',
      },
    },
    itemGroupById: {
      'United States of America': 'industrial',
      Canada: 'industrial',
      'United Kingdom': 'industrial',
      France: 'industrial',
      Germany: 'industrial',
      Italy: 'industrial',
      Japan: 'industrial',
      Russia: 'industrial',
      Spain: 'developed',
      Portugal: 'developed',
      Australia: 'developed',
      'New Zealand': 'developed',
      Romania: 'less_developed',
      Bulgaria: 'less_developed',
      Mexico: 'emerging',
      Brazil: 'emerging',
      'South Africa': 'emerging',
      Turkey: 'emerging',
      India: 'emerging',
      China: 'emerging',
      'South Korea': 'developed',
      Venezuela: 'developing',
      Algeria: 'developing',
      Libya: 'developing',
      Nigeria: 'developing',
      Iraq: 'developing',
      'Saudi Arabia': 'developing',
      Kuwait: 'developing',
      Iran: 'developing',
      Mali: 'least_developed',
      Niger: 'least_developed',
      Somalia: 'least_developed',
    },
    exercises: [
      {
        id: 'classification_all',
        title: 'كل تصنيفات الدول والخط الفاصل',
        description: 'تعيين الدول حسب تصنيفها العالمي والخط الفاصل بين الشمال والجنوب',
        requiredIds: [
          'United States of America',
          'Canada',
          'United Kingdom',
          'France',
          'Germany',
          'Italy',
          'Japan',
          'Russia',
          'Spain',
          'Portugal',
          'Australia',
          'New Zealand',
          'Romania',
          'Bulgaria',
          'Mexico',
          'Brazil',
          'South Africa',
          'Turkey',
          'India',
          'China',
          'South Korea',
          'Venezuela',
          'Algeria',
          'Libya',
          'Nigeria',
          'Iraq',
          'Saudi Arabia',
          'Kuwait',
          'Iran',
          'Mali',
          'Niger',
          'Somalia',
        ],
      },
      {
        id: 'classification_industrial',
        title: 'الدول الصناعية الكبرى (G7 + روسيا)',
        description: 'عيّن الدول الصناعية الكبرى الثماني',
        requiredIds: [
          'United States of America',
          'Canada',
          'United Kingdom',
          'France',
          'Germany',
          'Italy',
          'Japan',
          'Russia',
        ],
      },
      {
        id: 'classification_developed',
        title: 'الدول المتقدمة',
        description: 'عيّن الدول المتقدمة الخمس',
        requiredIds: ['Spain', 'Portugal', 'Australia', 'New Zealand', 'South Korea'],
      },
      {
        id: 'classification_less_developed',
        title: 'الدول الأقل تقدماً',
        description: 'عيّن الدول الأقل تقدماً في أوروبا الشرقية',
        requiredIds: ['Romania', 'Bulgaria'],
      },
      {
        id: 'classification_emerging',
        title: 'الدول الصاعدة',
        description: 'عيّن الدول الصاعدة الست',
        requiredIds: [
          'Mexico',
          'Brazil',
          'South Africa',
          'Turkey',
          'India',
          'China',
        ],
      },
      {
        id: 'classification_developing',
        title: 'الدول النامية',
        description: 'عيّن الدول السائرة في طريق النمو',
        requiredIds: [
          'Venezuela',
          'Algeria',
          'Libya',
          'Nigeria',
          'Iraq',
          'Saudi Arabia',
          'Kuwait',
          'Iran',
        ],
      },
      {
        id: 'classification_least_developed',
        title: 'الدول الأكثر تخلفاً',
        description: 'عيّن الدول الأكثر تخلفاً الثلاث',
        requiredIds: ['Mali', 'Niger', 'Somalia'],
      },
    ],
  },
  {
    id: 'geo_organizations_hq',
    subject: 'geography',
    isWorldScale: true,
    title: 'خريطة مقرات الهيئات والمنظمات الدولية',
    shortTitle: 'مقرات الهيئات والمنظمات',
    subtitle: 'مقرات الهيئات والمنظمات الدولية في الولايات المتحدة وفرنسا وسويسرا والنمسا',
    projectionType: 'naturalEarth1',
    center: [-28, 42],
    scale: 280,
    cityMarkers: [
      {
        id: 'org_un',
        countryId: 'United States of America',
        cityAr: 'نيويورك',
        labelAr: 'هيئة الأمم المتحدة (UN)',
        shortMapLabel: 'نيويورك (UN)',
        coordinates: [-73.97, 40.75],
      },
      {
        id: 'org_imf',
        countryId: 'United States of America',
        cityAr: 'واشنطن',
        labelAr: 'صندوق النقد الدولي (IMF)',
        shortMapLabel: 'واشنطن (IMF)',
        coordinates: [-77.4, 38.6],
      },
      {
        id: 'org_ibrd',
        countryId: 'United States of America',
        cityAr: 'واشنطن',
        labelAr: 'البنك الدولي للإنشاء والتعمير (IBRD)',
        shortMapLabel: 'واشنطن (IBRD)',
        coordinates: [-76.3, 39.2],
      },
      {
        id: 'org_iea',
        countryId: 'France',
        cityAr: 'باريس',
        labelAr: 'الوكالة الدولية للطاقة (IEA)',
        shortMapLabel: 'باريس (IEA)',
        coordinates: [2.35, 48.86],
      },
      {
        id: 'org_wto',
        countryId: 'Switzerland',
        cityAr: 'جنيف',
        labelAr: 'المنظمة العالمية للتجارة (WTO)',
        shortMapLabel: 'جنيف (WTO)',
        coordinates: [6.14, 46.2],
      },
      {
        id: 'org_opec',
        countryId: 'Austria',
        cityAr: 'فيينا',
        labelAr: 'مقر منظمة الأوبك (OPEC)',
        shortMapLabel: 'فيينا (OPEC)',
        coordinates: [16.37, 48.21],
      },
    ],
    exercises: [
      {
        id: 'intl_orgs_hq',
        title: 'مقرات الهيئات والمنظمات الدولية',
        description: 'عيّن مقرات الهيئات والمنظمات الدولية الست على الخريطة',
        requiredIds: ['org_un', 'org_imf', 'org_ibrd', 'org_iea', 'org_wto', 'org_opec'],
        itemLabels: {
          org_un: 'هيئة الأمم المتحدة (UN) — نيويورك، الولايات المتحدة',
          org_imf: 'صندوق النقد الدولي (IMF) — واشنطن، الولايات المتحدة',
          org_ibrd: 'البنك الدولي للإنشاء والتعمير (IBRD) — واشنطن، الولايات المتحدة',
          org_iea: 'الوكالة الدولية للطاقة (IEA) — باريس، فرنسا',
          org_wto: 'المنظمة العالمية للتجارة (WTO) — جنيف، سويسرا',
          org_opec: 'مقر منظمة الأوبك (OPEC) — فيينا، النمسا',
        },
      },
    ],
  },
];

export function getMapsBySubject(subject: SubjectId): MapConfig[] {
  return MAPS_CONFIG.filter((m) => m.subject === subject);
}

export function getMapConfig(mapId: MapId): MapConfig {
  return MAPS_CONFIG.find((m) => m.id === mapId) ?? MAPS_CONFIG[0];
}

export function resolveCanonicalCountryId(mapConfig: MapConfig, rawId: string): string {
  if (mapConfig.compositeRegions) {
    for (const [regionId, region] of Object.entries(mapConfig.compositeRegions)) {
      if (region.memberIds.includes(rawId)) {
        return regionId;
      }
    }
  }
  return rawId;
}

export function getCityMarker(
  mapConfig: MapConfig,
  markerId: string
): CityMarkerConfig | undefined {
  return mapConfig.cityMarkers?.find((m) => m.id === markerId);
}

export function getMapCountryDisplayName(mapConfig: MapConfig, canonicalId: string): string {
  const marker = getCityMarker(mapConfig, canonicalId);
  if (marker) {
    return marker.shortMapLabel;
  }
  if (mapConfig.countryNameOverrides?.[canonicalId]) {
    return mapConfig.countryNameOverrides[canonicalId];
  }
  if (mapConfig.compositeRegions?.[canonicalId]) {
    return mapConfig.compositeRegions[canonicalId].arName;
  }
  return getCountryMeta(canonicalId).arName;
}

export function getMapCountryCapital(
  mapConfig: MapConfig,
  canonicalId: string
): string | undefined {
  const marker = getCityMarker(mapConfig, canonicalId);
  if (marker) {
    return `${marker.cityAr}، ${getMapCountryDisplayName(
      { ...mapConfig, cityMarkers: undefined },
      marker.countryId
    )}`;
  }
  if (mapConfig.compositeRegions?.[canonicalId]) {
    return mapConfig.compositeRegions[canonicalId].capitalAr;
  }
  return getCountryMeta(canonicalId).capitalAr;
}

export function getMapItemColor(
  mapConfig: MapConfig,
  itemId: string,
  requiredIndex: number
): KeyColorStyle {
  const groupKey = mapConfig.itemGroupById?.[itemId];
  if (groupKey && mapConfig.itemGroups?.[groupKey]) {
    return mapConfig.itemGroups[groupKey];
  }
  return getKeyColorForIndex(requiredIndex);
}
