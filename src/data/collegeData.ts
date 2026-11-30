export type ForumCategory =
  | 'All'
  | 'Media & Press'
  | 'Archives & Music'
  | 'Ecology & Athletics';

export interface StudentForum {
  id: string;
  title: string;
  category: Exclude<ForumCategory, 'All'>;
  meetingTime: string;
  hall: string;
  memberCount: number;
  convener: string;
  facultyAdvisor: string;
  summary: string;
  charter: string;
  recentTopics: string[];
  readingList: string[];
  image?: string;
  imageCaption?: string;
}

export interface OutreachProgramme {
  id: string;
  title: string;
  region: string;
  schedule: string;
  volunteersCount: number;
  beneficiaries: string;
  leadCoordinator: string;
  summary: string;
  fieldObjectives: string[];
  image: string;
  imageCaption: string;
}

export interface ChronicleDispatch {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  author: string;
  authorRole: string;
  publishedDate: string;
  readTime: string;
  excerpt: string;
  pullQuote: string;
  paragraphs: string[];
  image?: string;
  imageCaption?: string;
}

export interface CalendarEvent {
  id: string;
  dateISO: string;
  displayDate: string;
  time: string;
  title: string;
  category: 'Colloquium' | 'Field Visit' | 'Liturgy & Arts';
  venue: string;
  host: string;
}

export interface CommunityReflection {
  id: string;
  quote: string;
  name: string;
  role: string;
  affiliation: string;
}

export type GalleryCategory =
  | 'All'
  | 'Community & Liturgy'
  | 'Cultural & Arts'
  | 'Academic & Outreach';

export interface GalleryPhoto {
  id: string;
  plateNumber: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  eventDate: string;
  location: string;
  credit: string;
  caption: string;
  image: string;
  aspectRatio: '16:9' | '4:3';
}

export const HERO_IMAGE = '/assets/aistudio/WhatsApp_Image_2026-10-19_at_8.40.22_AM_34b00c2c.jpeg';

export const STUDENT_FORUMS: StudentForum[] = [
  {
    id: 'dnc-digital',
    title: 'DNC Digital',
    category: 'Media & Press',
    meetingTime: 'Tuesdays, 17:30',
    hall: 'Media & Audio-Visual Studio',
    memberCount: 28,
    convener: 'Sch. Thomas Kerketta, SJ',
    facultyAdvisor: 'Fr. Francis D’Souza',
    summary:
      'Student digital media wing producing campus podcasts, liturgical livestreams, documentary shorts, and managing DNC Jesuits’ digital presence.',
    charter:
      'DNC Digital equips students with ethical media literacy, sound engineering, video editing, and web publishing skills. Members collaborate closely with other campus forums to record guest lectures, outreach documentaries, and seasonal celebrations for alumni and partner communities.',
    recentTopics: [
      'Ethical Storytelling & Consent in Field Documentaries',
      'Audio Mastering for Chapel Choral Recordings',
      'Building Accessible Digital Archives for Student Publications'
    ],
    readingList: [
      'Marshall McLuhan — Understanding Media',
      'Henry Jenkins — Convergence Culture'
    ],
    image: '/src/assets/images/forum_dialogue_hall_1796055427352.jpg',
    imageCaption: 'Fig. 2 — Weekly editorial and production planning session in the seminar hall.'
  },
  {
    id: 'dnc-times',
    title: 'DNC Times',
    category: 'Media & Press',
    meetingTime: 'Thursdays, 18:00',
    hall: 'Aquinas Reading Hall',
    memberCount: 34,
    convener: 'Br. Emmanuel Pereira',
    facultyAdvisor: 'Dr. Kurian Mathew',
    summary:
      'The official student-run chronicle and editorial board publishing essays, philosophical reflections, campus interviews, and outreach field dispatches.',
    charter:
      'DNC Times cultivates clear, thoughtful prose across English and regional Indian languages. Each semester the editorial board produces print broadsheets and curated dispatches reflecting the intellectual, spiritual, and civic life of the college.',
    recentTopics: [
      'Editorial Workshop: Writing Long-Form Field Dispatches',
      'Book Reviews on Contemporary South Asian Philosophy',
      'Voices from the Campus: Interviews with Visiting Scholars'
    ],
    readingList: [
      'George Orwell — Why I Write',
      'P. Sainath — Everybody Loves a Good Drought'
    ]
  },
  {
    id: 'shritimitra',
    title: 'Shritimitra',
    category: 'Ecology & Athletics',
    meetingTime: 'Saturdays, 06:45',
    hall: 'Campus Terraces & Nursery',
    memberCount: 52,
    convener: 'Sch. Rohan Ekka',
    facultyAdvisor: 'Fr. Savio Fernandes',
    summary:
      'Integral ecology and nature stewardship society tending campus gardens, native trees, rainwater percolation channels, and zero-waste composting cycles.',
    charter:
      'Shritimitra (“Friend of Creation”) unites contemplative eco-spirituality with hands-on care for the DNC Jesuits grounds. Students maintain medicinal herb terraces, monitor monsoon rainwater recharge, and lead seasonal sapling drives.',
    recentTopics: [
      'Native Banyan & Neem Canopy Care Plan 2026',
      'Zero-Waste Refectory Composting & Soil Regeneration',
      'Monsoon Rainwater Percolation Measurement Audit'
    ],
    readingList: [
      'Pope Francis — Laudato Si’',
      'Madhav Gadgil — This Fissured Land'
    ],
    image: '/src/assets/images/outreach_ecology_garden_1796055428363.jpg',
    imageCaption: 'Fig. 3 — Shritimitra members tending terraced beds and stone water channels.'
  },
  {
    id: 'sports',
    title: 'Sports',
    category: 'Ecology & Athletics',
    meetingTime: 'Daily, 16:45–18:15',
    hall: 'Main Grounds & Courts',
    memberCount: 78,
    convener: 'Sch. Anselm Toppo',
    facultyAdvisor: 'Fr. Lawrence D’Mello',
    summary:
      'Organizing daily campus games, inter-house football, basketball, volleyball, badminton leagues, and annual inter-seminary athletic meets.',
    charter:
      'The Sports forum fosters fraternity, physical discipline, and joyful teamwork across all student cohorts. Beyond daily evening matches on the red-earth pitch and basketball court, the committee hosts the annual DNC Jesuits Cup and community friendly fixtures.',
    recentTopics: [
      'Inter-Wing Football & Volleyball League Fixtures',
      'Annual DNC Jesuits Cup Athletics & Relay Preparation',
      'Morning Conditioning & Court Maintenance Roster'
    ],
    readingList: [
      'DNC Jesuits Athletics Handbook & Fair-Play Charter'
    ]
  },
  {
    id: 'documentation',
    title: 'Documentation',
    category: 'Archives & Music',
    meetingTime: 'Mondays, 18:15',
    hall: 'College Archive Room',
    memberCount: 24,
    convener: 'Sch. Lawrence Tirkey',
    facultyAdvisor: 'Fr. Sebastian Miranda',
    summary:
      'Preserving institutional memory through event photography, chronicle indexing, oral histories, and cataloguing the college’s historical records.',
    charter:
      'The Documentation forum ensures that every symposium, cultural night, academic lecture, and outreach milestone at DNC Jesuits is faithfully recorded, captioned, and archived for future generations of students and researchers.',
    recentTopics: [
      'Digitising Post-1953 Campus Chronicles & Photographs',
      'Archival Captioning Standards & Metadata Indexing',
      'Oral History Interviews with Emeritus Faculty'
    ],
    readingList: [
      'Jacques Derrida — Archive Fever (Excerpts)',
      'Society of American Archivists — Describing Archives'
    ]
  },
  {
    id: 'choir',
    title: 'Choir',
    category: 'Archives & Music',
    meetingTime: 'Wednesdays & Fridays, 19:15',
    hall: 'St. Robert Bellarmine Chapel',
    memberCount: 46,
    convener: 'Sch. Vivek Minj',
    facultyAdvisor: 'Fr. Gregory Lobo',
    summary:
      'Sacred polyphony, Gregorian chant, and Hindustani classical bhajans in Marathi, Konkani, Hindi, and Latin animating daily chapel liturgy.',
    charter:
      'Rooted in DNC Jesuits’ tradition of cultural inculturation, the Choir blends four-part Western choral harmonies with Indian classical ragas and percussion. Members lead daily morning and evening liturgy as well as major feast-day concerts.',
    recentTopics: [
      'Raga Yaman & Bhupali Settings for Evening Vespers',
      'Four-Part Advent & Christmas Choral Repertoire',
      'Tabla, Harmonium, and Sitar Accompaniment Workshop'
    ],
    readingList: [
      'Michael Amaladoss — Becoming Indian: The Process of Inculturation',
      'N. A. Jairazbhoy — The Rags of North Indian Music'
    ]
  }
];

export const OUTREACH_PROGRAMMES: OutreachProgramme[] = [
  {
    id: 'pastoral-outreach',
    title: 'Pastoral Outreach',
    region: 'Pune Diocesan Parishes, Chapels & Hospitals',
    schedule: 'Saturdays 15:30–19:30 & Sunday Mornings',
    volunteersCount: 54,
    beneficiaries: '18 Partner Parishes & Care Centres',
    leadCoordinator: 'Br. Julian Mascarenhas',
    summary:
      'Weekly pastoral accompaniment across local parishes, youth faith-formation groups, hospital wards, and homebound elders through prayer, counselling, and liturgical animation.',
    fieldObjectives: [
      'Facilitate weekend youth fellowship, choir training, and catechism classes in neighbour parishes.',
      'Offer quiet pastoral presence and bedside visits at cantonment hospitals and elder hospices.',
      'Support parish communities during Advent, Lent, and major feast preparations.'
    ],
    image: '/src/assets/images/gallery_morning_vespers_1796056051290.jpg',
    imageCaption: 'Fig. 4 — Liturgical and pastoral formation inside the college chapel before weekend parish placements.'
  },
  {
    id: 'social-outreach',
    title: 'Social Outreach',
    region: 'Ramwadi, Wagholi & Mulshi Neighbourhood Centres',
    schedule: 'Saturdays 08:30–16:00 & Wednesday Evenings',
    volunteersCount: 62,
    beneficiaries: '480 Children & Migrant Families',
    leadCoordinator: 'Sch. Lawrence Tirkey',
    summary:
      'Grassroots educational tutoring, evening study verandas, migrant worker welfare documentation, and community health-camp coordination in surrounding settlements.',
    fieldObjectives: [
      'Operate community study circles and bilingual lending libraries for first-generation school learners.',
      'Assist interstate construction-worker families with ration portability and welfare registrations.',
      'Organize preventive medical screening camps alongside volunteer physicians.'
    ],
    image: '/src/assets/images/outreach_rural_literacy_1796055427793.jpg',
    imageCaption: 'Fig. 5 — Student volunteers mentoring children during a weekend community literacy session.'
  },
  {
    id: 'indigenous-outreach',
    title: 'Indigenous Outreach',
    region: 'Ambegaon, Bhimashankar & Sahyadri Tribal Hamlets',
    schedule: 'Monthly Immersion Weekends & Summer Camps',
    volunteersCount: 44,
    beneficiaries: '190 Tribal Households Across 6 Hamlets',
    leadCoordinator: 'Sch. Rohan Ekka',
    summary:
      'Sustained solidarity with Mahadev Koli and Katkari communities focused on indigenous language preservation, youth scholarships, heirloom seed banks, and watershed care.',
    fieldObjectives: [
      'Document oral folklore, medicinal botany, and regional songs alongside village elders.',
      'Co-steward heirloom finger-millet seed banks and monsoon stone check-dams with farmer collectives.',
      'Guide tribal high-school youth through residential bridge courses and scholarship applications.'
    ],
    image: '/src/assets/images/outreach_ecology_garden_1796055428363.jpg',
    imageCaption: 'Fig. 6 — Propagating native saplings and soil conservation techniques for foothill partner villages.'
  },
  {
    id: 'school-orientation',
    title: 'School Orientation',
    region: 'Partner High Schools & DNC Jesuits Campus Visits',
    schedule: 'Fridays & Saturdays · Term-Time Camps',
    volunteersCount: 40,
    beneficiaries: '1,100+ Visiting School Students Annually',
    leadCoordinator: 'Sch. Prakash Kujur',
    summary:
      'Interactive value-education retreats, leadership camps, study-skills workshops, and guided campus heritage days hosted for visiting high-school students across Pune.',
    fieldObjectives: [
      'Conduct full-day personality development, teamwork, and ecological awareness sessions for Class VIII–XII students.',
      'Host guided tours of the college library, gardens, and cultural amphitheater for visiting school groups.',
      'Mentor student council leaders through interactive group games, drama, and reflection circles.'
    ],
    image: '/src/assets/images/gallery_street_theatre_1796056052302.jpg',
    imageCaption: 'Fig. 7 — Outdoor drama and interactive group reflection led for visiting school students.'
  }
];

export const CHRONICLE_DISPATCHES: ChronicleDispatch[] = [];
export const CALENDAR_EVENTS: CalendarEvent[] = [];
export const COMMUNITY_REFLECTIONS: CommunityReflection[] = [];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-harvest-agape',
    plateNumber: 'Plate I',
    title: 'Harvest Agape & Interfaith Community Supper',
    category: 'Community & Liturgy',
    eventDate: 'November 22, 2026',
    location: 'Main Cloister Courtyard',
    credit: 'Photographed by Documentation Forum',
    caption:
      'Students, faculty, and visiting neighbours gathered at long teak tables beneath marigold garlands for the annual post-harvest fellowship meal.',
    image: '/src/assets/images/gallery_interfaith_feast_1796056051329.jpg',
    aspectRatio: '16:9'
  },
  {
    id: 'gal-morning-vespers',
    plateNumber: 'Plate II',
    title: 'Dawn Choral Vespers & Raga Chant',
    category: 'Community & Liturgy',
    eventDate: 'November 16, 2026',
    location: 'St. Robert Bellarmine Chapel',
    credit: 'Photographed by DNC Digital',
    caption:
      'Members of the Choir leading morning prayer in four-part harmony and Hindustani chant as sunlight enters the east lancets.',
    image: '/src/assets/images/gallery_morning_vespers_1796056051290.jpg',
    aspectRatio: '4:3'
  },
  {
    id: 'gal-manuscript-exhibition',
    plateNumber: 'Plate III',
    title: 'Annual Philosophy & Rare Manuscript Exhibition',
    category: 'Academic & Outreach',
    eventDate: 'November 09, 2026',
    location: 'Aquinas Reading Hall',
    credit: 'Photographed by Documentation Forum',
    caption:
      'Scholastics and visiting university students examining archival Sanskrit, Tamil, and Latin volumes curated from the college collection.',
    image: '/src/assets/images/gallery_library_colloquium_1796056052188.jpg',
    aspectRatio: '4:3'
  },
  {
    id: 'gal-banyan-theatre',
    plateNumber: 'Plate IV',
    title: 'School Orientation & Banyan Square Theatre',
    category: 'Cultural & Arts',
    eventDate: 'October 31, 2026',
    location: 'Old Banyan Square',
    credit: 'Photographed by DNC Times',
    caption:
      'Student facilitators staging an interactive street-theatre production on civic hospitality and ecological care during an orientation camp.',
    image: '/src/assets/images/gallery_street_theatre_1796056052302.jpg',
    aspectRatio: '4:3'
  },
  {
    id: 'gal-twilight-sangeet',
    plateNumber: 'Plate V',
    title: 'DNC Jesuits Twilight Sangeet & Lamp Lighting',
    category: 'Cultural & Arts',
    eventDate: 'November 14, 2026',
    location: 'Open-Air Stone Amphitheater',
    credit: 'Photographed by DNC Digital',
    caption:
      'Sitarists and Choir vocalists performing Raga Yaman surrounded by brass oil lamps during the interfaith cultural evening.',
    image: '/src/assets/images/chronicle_cultural_symposium_1796055429508.jpg',
    aspectRatio: '16:9'
  },
  {
    id: 'gal-ecology-workday',
    plateNumber: 'Plate VI',
    title: 'Shritimitra Dawn Nursery & Watershed Workday',
    category: 'Academic & Outreach',
    eventDate: 'October 18, 2026',
    location: 'Terraced Campus Gardens',
    credit: 'Photographed by Sch. Rohan Ekka',
    caption:
      'Shritimitra volunteers tending native medicinal herbs and clearing stone rainwater channels ahead of the winter planting cycle.',
    image: '/src/assets/images/outreach_ecology_garden_1796055428363.jpg',
    aspectRatio: '4:3'
  }
];
