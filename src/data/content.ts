import type { Bi } from '../i18n'

/* ------------------------------------------------------------------ *
 *  Content model.
 *  All text below is author-supplied; no publication, award, exhibition
 *  or academic experience is invented. Anything still missing (images,
 *  CV PDF) renders as a clearly labelled placeholder instead.
 * ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ *
 *  Site images used directly by the Home and About pages.
 *  Drop a file in public/images/ and set the path here; leave '' for
 *  the labelled placeholder. Paths are relative to the site root.
 * ------------------------------------------------------------------ */
export const SITE_IMAGES = {
  hero: '',      // e.g. '/images/hero.jpg'
  portrait: '/images/portrait.jpg',
}

/* ------------------------------------------------------------------ *
 *  Personal introduction — rendered on the homepage. `paragraphs` are
 *  the narrative, in order. Author-supplied text.
 * ------------------------------------------------------------------ */
export const BIO: { paragraphs: Bi[] } = {
  paragraphs: [
    {
      en: 'As an undergraduate, I explored the tensions between individual experience and broader social change through cinema. My studies examined representations of female athletes, emotional relationships in rural China amid modernisation through art cinema such as Return to Dust, and cultural memory in the work of young filmmakers from ethnic minority backgrounds.',
      zh: '本科阶段，我通过电影探讨个体经验与更广泛的社会变迁之间的张力。我的研究涉及女性运动员的银幕再现，通过《隐入尘烟》等艺术电影考察现代化转型中中国乡村社会的情感关系，以及少数民族青年导演作品中的文化记忆。',
    },
    {
      en: 'During my master’s studies, my training in art theory, aesthetics and art criticism broadened my interests beyond cinematic representation to encompass the material and cultural conditions of cinema. Within this broader exploration, I examined relationships between artistic media, including the historical and aesthetic affinities between traditional Chinese folding screens and the cinematic screen.',
      zh: '硕士阶段，艺术理论、美学与艺术批评的学习，使我的兴趣从电影再现拓展至电影的物质与文化条件。在这一更广泛的探索中，我考察不同艺术媒介之间的关系，包括中国传统屏风与电影银幕在历史与美学上的亲缘性。',
    },
    {
      en: 'Alongside my degree, I pursued two micro-programmes: Digital Cultural Heritage and Museum Management and Intelligent Audiovisual Media and Interaction. My engagement with museology opened up new questions about how cinema is collected, preserved, exhibited and remembered.',
      zh: '在攻读学位的同时，我还修读了两门微专业：数字文化遗产与博物馆管理、智能视听媒介与交互。博物馆学的学习引发了新的思考：电影如何被收藏、保存、展示与记忆。',
    },
    {
      en: 'These questions have taken me to film museums, archives, former film studios and private collections across China. Drawing on museology, media archaeology and digital humanities, my current research examines how audiovisual heritage is organised, interpreted and made accessible, with particular attention to the material histories, local memories and cultural practices that often remain overlooked.',
      zh: '这些问题带我走访了中国各地的电影博物馆、档案馆、旧制片厂与私人收藏。运用博物馆学、媒介考古学与数字人文的方法，我目前的研究考察视听遗产如何被组织、阐释并开放，特别关注那些常常被忽视的物质历史、地方记忆与文化实践。',
    },
    {
      en: 'Through my fieldwork, I became increasingly aware of how much of China’s audiovisual heritage remains dispersed across institutions, private collections and personal memories. This led me to explore how digital methods might help document these materials, uncover relationships between them and make overlooked histories more accessible.',
      zh: '通过田野调查，我越来越意识到，中国的视听遗产有相当一部分仍然分散于各机构、私人收藏与个人记忆之中。这促使我去探索数字方法如何帮助记录这些材料、发现它们之间的联系，并让被忽视的历史更易被触及。',
    },
    {
      en: 'I have since been exploring digital mapping, database design and knowledge organisation in my research. I am particularly interested in how digital infrastructures shape what can be discovered, remembered and creatively reimagined, and how they might accommodate forms of cultural knowledge that resist standardisation.',
      zh: '此后，我在研究中持续探索数字制图、数据库设计与知识组织。我尤其关注数字基础设施如何塑造什么可以被发现、被记忆与被创造性重新想象，以及它们如何容纳那些抗拒标准化的文化知识形式。',
    },
    {
      en: 'I hope to explore how digital platforms and collaborative workshops can reveal connections between heritage objects, people, places and memories, and inspire new forms of creative expression.',
      zh: '我希望探索数字平台与协作工作坊如何揭示遗产对象、人物、地点与记忆之间的联系，并激发新的创造性表达。',
    },
  ],
}

/* ------------------------------------------------------------------ *
 *  Research interests (about + CV)
 * ------------------------------------------------------------------ */
export interface ResearchInterest {
  /** Stable key used by project categories and filters. */
  key: string
  num: string
  title: Bi
  body: Bi
  tags: Bi[]
}

export const RESEARCH_INTERESTS: ResearchInterest[] = [
  {
    key: 'film',
    num: '01',
    title: { en: 'Film Heritage & Archival Studies', zh: '电影遗产与档案研究' },
    body: {
      en: 'Film archives, exhibition space, and the preservation and reactivation of moving-image heritage.',
      zh: '关注电影档案、电影展示空间，以及活动影像遗产的保存与活化。',
    },
    tags: [
      { en: 'Film Archives', zh: '电影档案' },
      { en: 'Exhibition Space', zh: '展示空间' },
      { en: 'Preservation', zh: '遗产保护' },
    ],
  },
  {
    key: 'creative-heritage',
    num: '02',
    title: { en: 'Creative Heritage & Digital Culture', zh: '创意遗产与数字文化' },
    body: {
      en: 'Creative reuse of cultural heritage, AI-mediated artistic practices, participatory storytelling and the relationship between cultural memory and creative expression.',
      zh: '文化遗产的创造性再利用、人工智能介导的艺术实践、参与式叙事，以及文化记忆与创意表达之间的关系。',
    },
    tags: [
      { en: 'Creative Reuse', zh: '创造性再利用' },
      { en: 'AI-Mediated Art', zh: 'AI 介导艺术' },
      { en: 'Participatory Storytelling', zh: '参与式叙事' },
    ],
  },
  {
    key: 'dh',
    num: '03',
    title: {
      en: 'Digital Humanities & Knowledge Organization',
      zh: '数字人文与知识组织',
    },
    body: {
      en: 'Knowledge organization, semantic modeling, and data-driven approaches to cultural heritage.',
      zh: '知识组织、语义建模，以及面向文化遗产的数据化方法。',
    },
    tags: [
      { en: 'Knowledge Organization', zh: '知识组织' },
      { en: 'Semantic Modeling', zh: '语义建模' },
      { en: 'Digital Curation', zh: '数字策展' },
    ],
  },
  {
    key: 'ai',
    num: '04',
    title: { en: 'AI & Cultural Heritage', zh: '人工智能与文化遗产' },
    body: {
      en: 'Machine learning and creative technology applied to heritage interpretation and public engagement.',
      zh: '将机器学习与创意技术应用于遗产阐释与公众参与。',
    },
    tags: [
      { en: 'AI', zh: '人工智能' },
      { en: 'Creative Technology', zh: '创意技术' },
      { en: 'Public Engagement', zh: '公众参与' },
    ],
  },
]

/* ------------------------------------------------------------------ *
 *  Research projects — real entries supplied by the author.
 *  Ordered newest first by start date; the list is rendered in this order.
 * ------------------------------------------------------------------ */
export interface ResearchProject {
  slug: string
  title: Bi
  /** Short project category shown as a tag. */
  type: Bi
  /** Funder / host institution. Omit when there is none to show. */
  funder?: Bi
  role: Bi
  period: Bi
  /** One-line summary for the card. */
  summary: Bi
  /** Current project availability or maintenance status. */
  status?: Bi
  /** Detail-page paragraphs, in order. */
  body: Bi[]
  imageLabel: Bi
  /** Optional real image, e.g. '/images/film-geo-atlas.jpg'.
      Leave undefined to keep the labelled placeholder. */
  image?: string
  /** Full-resolution image requested only when opening the viewer. */
  imageFull?: string
  imageCaption?: Bi
}

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    slug: 'chinese-cultural-subjectivity-ai-art',
    title: {
      en: 'Chinese Cultural Subjectivity in AI-Generated Art: Modes of Expression and Creative Practices',
      zh: '人工智能生成艺术中的中华文化主体性：表达方式与创作实践',
    },
    type: { en: 'Ministerial-level research project', zh: '省部级科研项目' },
    funder: { en: 'Ministry of Culture and Tourism of China', zh: '文化和旅游部' },
    role: { en: 'Research Contributor', zh: '研究参与者' },
    period: { en: 'Oct. 2026 – Present', zh: '2026 年 10 月 – 至今' },
    summary: {
      en: 'Examining how Chinese cultural subjectivity is articulated through AI-assisted artistic creation.',
      zh: '考察中华文化主体性如何在人工智能辅助的艺术创作中被表达。',
    },
    body: [
      {
        en: 'How can artists articulate their own cultural perspectives when the tools they use are trained on vast datasets shaped by uneven cultural representation?',
        zh: '当艺术家所使用的工具是在体现着文化再现不均衡的海量数据集上训练出来的时候，他们如何表达自己的文化视角？',
      },
      {
        en: 'This project investigates how Chinese cultural subjectivity is expressed and negotiated in AI-generated art. It examines how artists draw on traditional Chinese aesthetics, cultural memory and contemporary lived experience in their creative engagement with generative AI.',
        zh: '本项目考察中华文化主体性如何在人工智能生成艺术中被表达与协商，探讨艺术家在与生成式人工智能的创作互动中，如何汲取中国传统美学、文化记忆与当代生活经验。',
      },
      {
        en: 'Particular attention is paid to the tension between recognisable cultural symbols and deeper aesthetic traditions, as well as the ways artists negotiate algorithmic biases, exercise creative agency and develop new forms of cultural expression.',
        zh: '研究特别关注可识别的文化符号与更深层的美学传统之间的张力，以及艺术家如何协商算法偏见、发挥创作能动性并发展新的文化表达形式。',
      },
      {
        en: 'Conduct literature reviews and case studies examining how Chinese cultural subjectivity is articulated through AI-assisted artistic creation.',
        zh: '通过文献综述与案例研究，考察中华文化主体性如何在人工智能辅助的艺术创作中被表达。',
      },
    ],
    imageLabel: { en: 'AI-generated art and cultural subjectivity', zh: '人工智能生成艺术与文化主体性' },
    // image: '/images/ai-art-subjectivity.jpg',
  },
  {
    slug: 'technological-change-film-media',
    title: {
      en: 'Media Materiality and the Transformation of Cinematic Style',
      zh: '媒介物质性与电影风格的转变',
    },
    type: { en: 'Research project', zh: '研究项目' },
    funder: { en: 'China Postdoctoral Science Foundation · Beijing Normal University', zh: '中国博士后科学基金 · 北京师范大学' },
    role: { en: 'Chapter Writer', zh: '章节撰写人' },
    period: { en: 'Jun. 2026 – Present', zh: '2026 年 6 月 – 至今' },
    summary: {
      en: 'Tracing the changing material formats of film media and their archival futures.',
      zh: '梳理电影媒介物质形态的变化及其档案化的未来。',
    },
    body: [
      {
        en: 'How do changes in the material conditions of cinema shape its aesthetic possibilities?',
        zh: '电影物质条件的变迁如何塑造其美学可能性？',
      },
      {
        en: 'Drawing on theories of media materiality, this project examines how successive transformations in film media, from photochemical film to digital imaging, have shaped cinematic styles and forms of artistic expression. It explores the relationship between the material properties of different media and the aesthetic choices available to filmmakers, with particular attention to visual texture, colour, lighting, composition and the representation of movement.',
        zh: '本研究借鉴媒介物质性理论，考察电影媒介从胶片到数字影像的历次转变如何塑造电影风格与艺术表达形式，探讨不同媒介的物质属性与电影创作者可选择的美学路径之间的关系，并特别关注视觉质感、色彩、光线、构图与运动的表现方式。',
      },
      {
        en: 'Contribute chapter 1, tracing changing material formats of film media across production, circulation, and preservation, with attention to their archival futures.',
        zh: '撰写第一章，梳理电影媒介在制作、流通与保存环节中物质形态的变化，并关注其档案化的未来。',
      },
    ],
    imageLabel: { en: 'Film media and materiality', zh: '电影媒介与物质性' },
    // image: '/images/film-media-materiality.jpg',
  },
  {
    slug: 'geographies-of-film-heritage',
    title: {
      en: 'The Geographies of Film Heritage: Mapping Film Exhibition Spaces in China',
      zh: '电影遗产的地理学：中国电影展示空间制图',
    },
    type: { en: 'Research project', zh: '研究项目' },
    funder: { en: 'China Film Geo-cultural Research Base', zh: '中国电影地缘文化研究基地' },
    role: { en: 'Principal Investigator', zh: '项目负责人' },
    period: { en: 'Apr. 2026 – Present', zh: '2026 年 4 月 – 至今' },
    summary: {
      en: 'Fieldwork at nearly 30 film-heritage exhibition sites, and Film Geo Atlas, a GIS-based research platform.',
      zh: '在近 30 处电影遗产展示场所开展田野调查，并开发基于 GIS 的研究平台 Film Geo Atlas。',
    },
    status: {
      en: 'The website has been deployed. Its AI Q&A feature is under maintenance, and the website is not yet open to the public.',
      zh: '网站已部署上线，人工智能问答功能正在维护中，目前整个网站暂不对公众开放。',
    },
    body: [
      {
        en: 'Conducted fieldwork at nearly 30 film heritage exhibition sites, drawing on New Museology, Media Geography, and Digital Humanities.',
        zh: '在近 30 处电影遗产展示场所开展田野调查，借鉴新博物馆学、媒介地理学与数字人文的方法。',
      },
      {
        en: 'Developed Film Geo Atlas, a GIS-based research platform integrating spatial mapping and structured heritage data to examine how film heritage is preserved, exhibited, and interpreted for the public.',
        zh: '开发 Film Geo Atlas，一个整合空间制图与结构化遗产数据的 GIS 研究平台，用以考察电影遗产如何被保存、展示并向公众阐释。',
      },
    ],
    imageLabel: { en: 'FilmGeo Atlas: map and register of 42 film heritage exhibition sites', zh: 'FilmGeo Atlas：42 个电影遗产展示空间的分布图与名录' },
    image: '/images/research/filmgeo-atlas-42-preview.webp',
    imageFull: '/images/research/filmgeo-atlas-42-full.png',
    imageCaption: {
      en: 'An indicative map of 42 film heritage exhibition sites across 22 provincial-level areas, grouped into four research categories. Some positions are approximated at city or county level.',
      zh: '展示 42 个电影遗产展示空间在 22 个省级行政区的分布，并按四类研究类型区分。部分点位采用城市或区县级近似位置。',
    },
  },
  {
    slug: 'playwriting-talent-development',
    title: {
      en: 'Playwriting Talent Development in China’s Performing Arts Sector',
      zh: '中国表演艺术领域的编剧人才培养',
    },
    type: { en: 'Ministerial-level research project', zh: '省部级科研项目' },
    funder: { en: 'Ministry of Culture and Tourism of China', zh: '文化和旅游部' },
    role: { en: 'Research Contributor', zh: '研究参与者' },
    period: { en: 'Apr. 2025 – May 2026', zh: '2025 年 4 月 – 2026 年 5 月' },
    summary: {
      en: 'A study of China’s playwriting workforce: talent development, professional training and institutional challenges.',
      zh: '考察中国编剧人才队伍的现状，聚焦人才培养、专业训练与体制机制挑战。',
    },
    body: [
      {
        en: 'Conducted fieldwork at major performing arts institutions, including the China National Theatre for Children and China Oriental Performing Arts Group.',
        zh: '在中国儿童艺术剧院、中国东方演艺集团等大型表演艺术机构开展田野调查。',
      },
      {
        en: 'Authored a research report chapter examining the current state of China’s playwriting workforce, with a focus on talent development, professional training, and institutional challenges.',
        zh: '撰写研究报告章节，考察中国编剧人才队伍的现状，重点关注人才培养、专业训练与体制机制挑战。',
      },
    ],
    imageLabel: { en: 'Performing arts institutions', zh: '表演艺术机构' },
    // image: '/images/playwriting-talent.jpg',
  },
  {
    slug: 'metaverse-chinese-language-education',
    title: {
      en: 'The Metaverse in International Chinese Language Education: Challenges, Opportunities, and Applications',
      zh: '元宇宙与国际中文教育：挑战、机遇与应用',
    },
    type: { en: 'Research project', zh: '研究项目' },
    funder: { en: 'Center for Language Education and Cooperation, Ministry of Education of China', zh: '教育部中外语言交流合作中心' },
    role: { en: 'Research Contributor', zh: '研究参与者' },
    period: { en: 'Nov. 2024 – Oct. 2025', zh: '2024 年 11 月 – 2025 年 10 月' },
    summary: {
      en: 'A book project on how the metaverse and emerging digital technologies reshape language education and intercultural communication.',
      zh: '参与学术专著撰写，探讨元宇宙与新兴数字技术如何重塑语言教育与跨文化传播。',
    },
    body: [
      {
        en: 'Contributed to the writing and revision of an academic book exploring how the metaverse and emerging digital technologies reshape language education and intercultural communication.',
        zh: '参与一部学术专著（英文书稿）的撰写与修订，探讨元宇宙与新兴数字技术如何重塑语言教育与跨文化传播。',
      },
      {
        en: 'Examined the pedagogical opportunities and challenges of integrating immersive technologies into international Chinese language education.',
        zh: '考察将沉浸式技术引入国际中文教育的教学机遇与挑战。',
      },
    ],
    imageLabel: { en: 'Immersive language education', zh: '沉浸式语言教育' },
    // image: '/images/metaverse-language-education.jpg',
  },
  {
    slug: 'embodied-narratives-sports-cinema',
    title: {
      en: 'Embodied Narratives in Chinese Sports Cinema',
      zh: '中国体育电影中的身体叙事',
    },
    type: { en: 'Provincial-level research project', zh: '省级科研项目' },
    funder: { en: 'Shandong Provincial Association for Culture and Art Science', zh: '山东省文化艺术科学协会' },
    role: { en: 'Research Contributor', zh: '研究参与者' },
    period: { en: 'Oct. 2022 – Oct. 2023', zh: '2022 年 10 月 – 2023 年 10 月' },
    summary: {
      en: 'An examination of the body in Chinese sports cinema: training, competition and injury.',
      zh: '考察中国体育电影中的身体表征，聚焦训练、比赛与伤病。',
    },
    body: [
      {
        en: 'Examined representations of the body in Chinese sports cinema, focusing on training, competition, and injury.',
        zh: '考察中国体育电影中的身体表征，聚焦训练、比赛与伤病。',
      },
      {
        en: 'Analysed how cinematography, sound, and bodily movement construct athlete identities and negotiate the relationship between individual experience and collective values.',
        zh: '分析摄影、声音与身体运动如何建构运动员身份，并协商个体经验与集体价值之间的关系。',
      },
    ],
    imageLabel: { en: 'Chinese sports cinema', zh: '中国体育电影' },
    // image: '/images/sports-cinema.jpg',
  },
]

export const getResearchProject = (slug: string): ResearchProject | undefined =>
  RESEARCH_PROJECTS.find((r) => r.slug === slug)

/* ------------------------------------------------------------------ *
 *  Digital & creative works — real entries supplied by the author.
 *  Ordered newest first by date.
 * ------------------------------------------------------------------ */
export interface Work {
  slug: string
  title: Bi
  /** Context: programme, exhibition, competition or workstation. */
  programme: Bi
  role: Bi
  date: Bi
  /** Optional host / venue, e.g. "Shandong Museum". Omit when none. */
  venue?: Bi
  /** Optional award / selection, shown as a tag. Omit when none. */
  award?: Bi
  /** One-line summary for the card. */
  summary: Bi
  /** Detail-page paragraphs, in order. */
  body: Bi[]
  /** Optional external links (e.g. the published video). */
  links?: { label: Bi; href: string; note?: Bi }[]
  imageLabel: Bi
  /** Optional real image, e.g. '/images/illuminations.jpg'. */
  image?: string
  /** Screenshots for a project walkthrough, separate from its cover. */
  gallery?: { src: string; title: Bi; caption: Bi }[]
  galleryTitle?: Bi
  sections?: { title: Bi; body: Bi }[]
  references?: { label: Bi; href: string }[]
  imageCaption?: Bi
}

export const WORKS: Work[] = [
  {
    slug: 'illuminations',
    title: { en: 'Illuminations (照见)', zh: '《照见》' },
    programme: {
      en: 'Computational Art Exhibition, China Computational Art Conference',
      zh: '中国计算艺术大会 · 计算艺术展',
    },
    role: { en: 'Interaction Designer', zh: '交互设计' },
    date: { en: 'Oct. 2026', zh: '2026 年 10 月' },
    venue: { en: 'Shandong Museum', zh: '山东博物馆' },
    award: { en: 'Selected for exhibition', zh: '入选展览' },
    summary: {
      en: 'An interactive installation interpreting Han dynasty tomb murals from Dongping, Shandong, through generative AI and digital media.',
      zh: '以生成式人工智能与数字媒介，重新阐释山东东平汉代墓室壁画的交互装置。',
    },
    body: [
      {
        en: 'Created an interactive installation interpreting Han dynasty tomb murals from Dongping, Shandong, through generative AI and digital media.',
        zh: '创作交互装置，以生成式人工智能与数字媒介重新阐释山东东平汉代墓室壁画。',
      },
      {
        en: 'Developed gesture-based interactions using TouchDesigner to explore how interactive technologies can enhance the interpretation of audiovisual heritage and audience engagement.',
        zh: '使用 TouchDesigner 开发基于手势的交互，探索交互技术如何增强视听遗产的阐释与观众参与。',
      },
    ],
    links: [
      {
        label: { en: 'Watch on YouTube', zh: '在 YouTube 观看作品' },
        href: 'https://youtu.be/1NYGr7_zH68',
      },
    ],
    imageLabel: { en: 'Illuminations (interactive installation)', zh: '《照见》（交互装置）' },
    image: '/images/illuminations.jpg',
  },
  {
    slug: 'seven-tian-heritage-luoyang',
    title: {
      en: 'Digital Interpretation of the Seven Tian Heritage Sites in Sui-Tang Luoyang',
      zh: '隋唐洛阳城七天（Tian）遗产地的数字阐释',
    },
    programme: {
      en: 'Inaugural AI Summer School, Peking University',
      zh: '北京大学首届人工智能暑期学校',
    },
    role: { en: 'Project Participant', zh: '项目参与者' },
    date: { en: 'Jul. 2026', zh: '2026 年 7 月' },
    summary: {
      en: 'Digital interpretation of historical sites through spatial analysis, heritage documentation and visualisation.',
      zh: '通过空间分析、遗产记录与可视化，对历史遗址进行数字阐释。',
    },
    body: [
      {
        en: 'Contributed to the digital interpretation of historical sites through spatial analysis, heritage documentation, and visualisation.',
        zh: '参与历史遗址的数字阐释，运用空间分析、遗产记录与可视化方法。',
      },
      {
        en: 'Explored how digital media can communicate historical spatial relationships and cultural heritage to public audiences.',
        zh: '探索数字媒介如何向公众传达历史空间关系与文化遗产。',
      },
    ],
    imageLabel: { en: 'Sui-Tang Luoyang heritage sites', zh: '隋唐洛阳城遗产地' },
    image: '/images/luoyang/overview.webp',
    imageCaption: {
      en: 'The overview map connects seven heritage sites along the central axis of Sui-Tang Luoyang. Visitors can select a site to explore its location, historical role and relationship with the surrounding city.',
      zh: '总览地图串联隋唐洛阳城中轴线上的七处遗产地。用户可选择建筑节点，了解其位置、历史功能及与周边城市空间的关系。',
    },
    links: [
      {
        label: { en: 'Explore the interactive project', zh: '体验交互项目' },
        href: 'https://luoyangqitian0713.vercel.app/',
        note: { en: 'English version coming soon', zh: '后续将推出英文版本' },
      },
    ],
    // Source: 隋唐洛阳城中轴线遗址档案(1).pdf, pages 8, 13, 10, 15 and 17.
    gallery: [
      {
        src: '/images/luoyang/ancient-present.webp',
        title: { en: 'The Tianjie page', zh: '天街页面' },
        caption: {
          en: 'On the Tianjie page, visitors use a sliding divider to compare the present-day avenue with an architectural illustration. Historical explanations and a route-ordering activity introduce its role as a transport route and ceremonial space.',
          zh: '天街页面通过滑动对照，将当代景观与建筑插画并置。用户可结合历史说明与朝会路径排序互动，理解天街作为交通主轴和礼仪通道的双重作用。',
        },
      },
      {
        src: '/images/luoyang/tiantang-interaction.webp',
        title: { en: 'The Tiantang page', zh: '天堂页面' },
        caption: {
          en: 'The Tiantang page introduces the building through historical explanations, illustrations and an interactive activity. Visitors arrange its architectural layers to explore how the tower’s vertical structure is organised.',
          zh: '天堂页面结合历史说明、建筑插画与互动活动介绍建筑。用户通过排列不同层级的建筑构件，理解天堂塔式建筑的垂直结构。',
        },
      },
      {
        src: '/images/luoyang/archive-overview.webp',
        title: { en: 'The archive overview', zh: '档案总览页面' },
        caption: {
          en: 'The archive overview brings together the seven sites, major historical events and their sources. Its charts help visitors see which events connect different sites and follow these relationships into the supporting records.',
          zh: '档案总览汇集七天建筑、重大历史事件及其资料来源。用户可通过图表了解哪些事件关联不同建筑，并沿着这些关系继续查阅相关记录。',
        },
      },
      {
        src: '/images/luoyang/evidence-atlas.webp',
        title: { en: 'Tracing historical evidence', zh: '文献与考古证据图谱' },
        caption: {
          en: 'This page plots documentary and archaeological records by historical period and text volume. Visitors can compare the evidence available for different sites and trace individual entries back to their source material.',
          zh: '这一页面按照历史年代与文本信息量呈现文献和考古记录。用户可比较不同建筑的证据分布，并从具体条目追溯对应的原始资料。',
        },
      },
    ],
  },
  {
    slug: 'sanjiang-team-guangxi',
    title: {
      en: 'A Portrait of Sanjiang',
      zh: '《三江风物志》',
    },
    programme: {
      en: 'Sanjiang Team, Guangxi · Tsinghua University Rural Revitalisation Workstation',
      zh: '清华大学乡村振兴工作站 · 广西三江支队',
    },
    role: { en: 'AIGC Director, Co-planner & Editor', zh: 'AIGC 总导演、策划与剪辑' },
    date: { en: 'Feb. 2026', zh: '2026 年 2 月' },
    summary: {
      en: 'An AIGC short film drawing on Sanjiang folk painting to interpret Dong cultural heritage and local landscapes.',
      zh: '以三江农民画为视觉语言，将侗族文化遗产与地方景观转化为生成式影像的短片。',
    },
    body: [
      {
        en: 'An AIGC short film developed through fieldwork in Sanjiang, Guangxi. Drawing on the visual language of local folk painting, it brings together Dong cultural heritage, everyday practices and regional cultural-tourism resources.',
        zh: '一部在广西三江田野实践中开展创作的 AIGC 短片。作品借鉴当地农民画的视觉语言，呈现侗族文化遗产、日常文化实践与地方文旅资源。',
      },
    ],
    sections: [
      {
        title: { en: 'Fieldwork & context', zh: '田野与创作背景' },
        body: {
          en: 'The project grew out of fieldwork with Tsinghua University’s Sanjiang team, including visits to Dong villages, heritage workshops and cultural-tourism sites. Interviews and oral-history collection informed the team’s understanding of local architecture, cultural practices and heritage transmission.',
          zh: '项目源于清华大学三江支队的田野实践，走访侗族村落、非遗工坊及文旅景区。团队通过访谈与口述史采集，了解当地传统建筑、文化实践与非遗传承。',
        },
      },
      {
        title: { en: 'Visual approach', zh: '视觉转译' },
        body: {
          en: 'Sanjiang farmer painting draws on Dong decorative traditions and everyday rural life, using dense compositions, expressive forms and strong colour contrasts. Its material history includes plant-derived indigo, soot and earth pigments. The film translates this visual language into generated imagery of local architecture and cultural practices, with Dong Grand Song as its background music.',
          zh: '三江农民画与侗族装饰传统及乡村日常生活相联系，以饱满构图、夸张造型和强烈色彩对比见长。其材料传统包括植物提取的蓝靛，以及锅灰、红泥等天然色料。影片借鉴这一视觉语言，以生成式影像重新阐释地方建筑与文化实践，并以侗族大歌作为背景音乐。',
        },
      },
      {
        title: { en: 'My contribution', zh: '我的工作' },
        body: {
          en: 'As head of publicity for the fieldwork team, I served as the film’s AIGC director, co-planner and editor. The work was published through Tsinghua University’s Rural Revitalisation Workstation channels and jointly promoted with local cultural-tourism authorities.',
          zh: '担任支队宣传组组长，并在作品中负责 AIGC 总导演、共同策划与剪辑工作。作品通过清华大学乡村振兴工作站官方渠道发布，并与当地文旅部门联合宣发。',
        },
      },
    ],
    links: [
      {
        label: { en: 'Watch the film on Douyin', zh: '在抖音观看短片' },
        href: 'https://www.douyin.com/video/7654422894507773203',
      },
      {
        label: { en: 'Watch on WeChat Channels', zh: '在视频号观看' },
        href: 'https://weixin.qq.com/sph/AV8YXY77uK',
      },
    ],
    imageLabel: { en: 'Wind-and-rain bridge, a still from A Portrait of Sanjiang', zh: '《三江风物志》中的风雨桥画面' },
    image: '/images/sanjiang/wind-rain-bridge.webp',
    imageCaption: {
      en: 'This generated scene draws on Sanjiang’s wind-and-rain bridge tradition. At Chengyang Yongji Bridge, mortise-and-tenon joints connect timber components without iron nails; the covered bridge also provides shelter and a place for social gathering. Its heritage value lies in both construction knowledge and community life.',
      zh: '这一生成式画面借鉴三江风雨桥的建筑传统。以程阳永济桥为例，木构件通过榫卯连接，不使用铁钉；桥廊兼具遮风避雨、休憩与交往的功能，其遗产价值同时体现在营造知识和社区生活中。',
    },
    galleryTitle: { en: 'Fieldwork', zh: '田野考察' },
    // Source: 终版 刘璇 国奖答辩 .pdf, page 9; 答辩补充作品.pdf, page 14.
    gallery: [
      {
        src: '/images/sanjiang/fieldwork.webp',
        title: { en: 'Singing blessings for a newborn', zh: '为新生儿唱歌祝福' },
        caption: {
          en: 'During our Sanjiang field visit, bearers of Dong Grand Song sang to offer blessings for a newborn. One of the bearers also showed us a string instrument he had made himself.',
          zh: '三江走访期间，侗族大歌传承人为新生儿唱歌祝福。其中一位传承人还向我们展示了他亲手制作的弦乐器。',
        },
      },
      {
        src: '/images/sanjiang/household-interview.webp',
        title: { en: 'Household interviews in a timber house', zh: '传统木屋中的入户访谈' },
        caption: {
          en: 'Inside a traditional timber house, we spoke with residents about household income, sources of livelihood and everyday life. These conversations grounded our understanding of rural development in the experiences of local families.',
          zh: '在传统木屋内，我们围绕家庭收入、生计来源与日常生活访谈当地村民，从具体家庭的生活经验出发，理解乡村发展的现实情境。',
        },
      },
      {
        src: '/images/sanjiang/tea-field-visit.webp',
        title: { en: 'A visit during the spring tea harvest', zh: '早春茶开采活动考察' },
        caption: {
          en: 'A group photograph at the opening ceremony for Sanjiang’s early-spring tea harvest. The visit offered a setting for observing how local production, community participation and cultural expression come together.',
          zh: '三江早春茶开采仪式现场的合影。此次考察为我们观察地方生产、社区参与与文化表达之间的联系提供了具体场景。',
        },
      },
      {
        src: '/images/sanjiang/dong-dress-group.webp',
        title: { en: 'Traditional Dong dress', zh: '身着侗族传统服饰，与传承人合影' },
        caption: {
          en: 'A group photograph with a bearer of Dong Grand Song during the Sanjiang visit, with team members wearing traditional Dong dress. The blue and purple garments feature colourful embroidery along the front panels, cuffs and aprons, paired with elaborate silver-coloured headdresses and layered chest ornaments.',
          zh: '三江考察期间，团队成员身着侗族传统服饰，与侗族大歌传承人合影。蓝、紫色的服装在衣襟、袖口与围腰处饰以彩色刺绣，搭配造型繁复的银色头饰与层叠胸饰，呈现服饰丰富的装饰细节。',
        },
      },
    ],
    references: [
      {
        label: { en: 'People’s Daily: Chengyang Wind-and-Rain Bridge', zh: '人民日报海外版：程阳风雨桥与木构技艺' },
        href: 'https://paper.people.com.cn/rmrbhwb/pc/content/202507/19/content_30088808.html',
      },
      {
        label: { en: 'China Writers: Sanjiang farmer painting', zh: '中国作家网：三江农民画的风格与材料' },
        href: 'https://www.chinawriter.com.cn/n1/2025/1105/c404100-40597219.html',
      },
      {
        label: { en: 'China ICH: Dong Grand Song', zh: '中国非物质文化遗产网：侗族大歌' },
        href: 'https://www.ihchina.cn/art/detail/id/12465.html',
      },
    ],
  },
  {
    slug: 'traditional-chinese-imagery-style-consistency',
    title: {
      en: 'Evaluating Style Consistency in Text-to-Image Generation of Traditional Chinese Imagery',
      zh: '传统中国意象文生图生成的风格一致性评估',
    },
    programme: {
      en: 'Capstone Project, Micro-credential in Intelligent Audiovisual Media and Interaction',
      zh: '智能视听媒介与交互微专业结业项目',
    },
    role: { en: 'Project Lead', zh: '项目负责人' },
    date: { en: 'Apr. – Jul. 2026', zh: '2026 年 4 月 – 7 月' },
    summary: {
      en: 'A structured evaluation of AI-generated representations of Chinese landscape painting, opera facial makeup and Dunhuang imagery.',
      zh: '对 AI 生成的中国山水画、戏曲脸谱和敦煌意象进行结构化评估。',
    },
    body: [
      {
        en: 'Investigated shifts in cultural meaning when generative AI reproduces traditional Chinese imagery, using landscape painting, Chinese opera facial makeup and Dunhuang imagery as case studies.',
        zh: '以山水画、戏曲脸谱与敦煌意象为案例，考察生成式人工智能再现中国传统图像时的文化意义变化。',
      },
      {
        en: 'Built a structured, multilevel prompt library and a database of generated images, and designed an evaluation framework covering stylistic features, visual elements, confounding factors and overall completeness.',
        zh: '建立结构化、多层级提示词库与生成图像数据库，设计涵盖风格特征、视觉元素、混杂因素及整体完整性的评价框架。',
      },
      {
        en: 'Explored how AI can support the study and digital representation of traditional cultural imagery.',
        zh: '探索人工智能如何支持传统文化图像的研究与数字化表达。',
      },
    ],
    imageLabel: { en: 'Traditional Chinese imagery style consistency evaluation', zh: '中国传统图像风格一致性评估' },
  },
]

export const getWork = (slug: string): Work | undefined => WORKS.find((w) => w.slug === slug)

/* ------------------------------------------------------------------ *
 *  Curatorial projects — real entries supplied by the author.
 *  Ordered newest first by start date.
 * ------------------------------------------------------------------ */
export interface CuratorialProject {
  slug: string
  title: Bi
  /** Optional host venue / society. Omit when none. */
  host?: Bi
  role: Bi
  period: Bi
  /** Optional award / distinction, shown as its own meta row. */
  award?: Bi
  /** One-line description. */
  summary: Bi
  /** Detail paragraphs, in order (Curatorial page renders these). */
  body: Bi[]
  /** Optional external links (e.g. the introduction video). */
  links?: { label: Bi; href: string }[]
  imageLabel: Bi
  /** Optional real image, e.g. '/images/yuanhe-rice-museum.jpg'. */
  image?: string
}

export const CURATORIAL_PROJECTS: CuratorialProject[] = [
  {
    slug: 'spirit-film',
    title: {
      en: 'SPIRIT Film (Campus Film Screening & Exchange Society)',
      zh: 'SPIRIT 电影社（校园影像放映与交流社团）',
    },
    role: { en: 'Film Curator and Discussion Moderator', zh: '电影策展人、映后讨论主持' },
    period: { en: 'Sep. 2025 – Sep. 2026', zh: '2025 年 9 月 – 2026 年 9 月' },
    summary: {
      en: 'Curated screenings of art cinema, independent documentaries and rarely screened works, with a particular focus on marginalised voices, underrepresented communities and cinematic practices beyond mainstream distribution.',
      zh: '策划艺术电影、独立纪录片与难得一见的影像作品放映，尤其关注边缘群体、代表性不足的社群以及主流发行体系之外的影像实践。',
    },
    body: [
      {
        en: 'Curated screenings of art cinema, independent documentaries and rarely screened works, with a particular focus on marginalised voices, underrepresented communities and cinematic practices beyond mainstream distribution.',
        zh: '策划艺术电影、独立纪录片与难得一见的影像作品放映，尤其关注边缘群体、代表性不足的社群以及主流发行体系之外的影像实践。',
      },
      {
        en: 'Moderated post-screening discussions, encouraging critical engagement with film aesthetics, cultural representation and the social realities of marginalised lives.',
        zh: '主持映后讨论，鼓励观众对电影美学、文化再现与边缘群体的社会现实进行批判性思考。',
      },
      {
        en: 'Collaborated with the Cui Yongyuan Oral History Center, Aotujing (凹凸镜) and FIRST International Film Festival.',
        zh: '与崔永元口述历史研究中心、凹凸镜及 FIRST 青年电影展合作。',
      },
    ],
    imageLabel: { en: 'Campus film screenings', zh: '校园影像放映' },
    // image: '/images/spirit-film.jpg',
  },
  {
    slug: 'old-things-family-museum',
    title: {
      en: 'Old Things (老东西) · AI-Powered Family Museum',
      zh: '「老东西」· AI 驱动的家庭博物馆',
    },
    host: { en: 'Inaugural AI Agent Hackathon (Qingkesong)', zh: '首届 AI Agent 黑客松（Qingkesong）' },
    role: { en: 'Team Leader & Developer', zh: '团队负责人、开发者' },
    period: { en: 'May 2026', zh: '2026 年 5 月' },
    award: { en: 'Third Prize', zh: '三等奖' },
    summary: {
      en: 'An AI-assisted mini-program prototype helping families document memories, organise everyday objects and curate digital exhibitions.',
      zh: '一款 AI 辅助的小程序原型，帮助家庭记录记忆、整理日常物件并策划数字展览。',
    },
    body: [
      {
        en: 'An AI-assisted mini-program prototype helping families document memories, organise everyday objects and curate digital exhibitions.',
        zh: '一款 AI 辅助的小程序原型，帮助家庭记录记忆、整理日常物件并策划数字展览。',
      },
      {
        en: 'Explored how participatory digital curation can support the preservation and interpretation of everyday and family heritage. Led one of 38 finalist teams, with six teams receiving awards.',
        zh: '探索参与式数字策展如何支持日常遗产与家庭遗产的保存及阐释。带领团队进入 38 支决赛队伍，最终共有 6 支团队获奖。',
      },
    ],
    links: [
      {
        label: { en: 'Watch the introduction video on YouTube', zh: '在 YouTube 观看项目介绍视频' },
        href: 'https://youtu.be/zEsE31KfvF4',
      },
    ],
    imageLabel: { en: 'Family museum mini-program prototype', zh: '家庭博物馆小程序原型' },
    // image: '/images/old-things.jpg',
  },
  {
    slug: 'cold-climate-rice-farming-heritage',
    title: {
      en: 'Cold-Climate Rice Farming Heritage Exhibition',
      zh: '寒地水稻农业遗产展',
    },
    host: { en: 'Yuanhe Rice Museum, Hinggan League, Inner Mongolia', zh: '内蒙古兴安盟 · 袁和稻米博物馆' },
    role: { en: 'Curatorial Team Member (Commissioned Project)', zh: '策展团队成员（委托项目）' },
    period: { en: 'Mar. 2026 – Present', zh: '2026 年 3 月 – 至今' },
    summary: {
      en: 'Developing exhibition narratives and interactive experiences on agricultural heritage, local ecosystems and cultural identity.',
      zh: '围绕农业遗产、地方生态系统与文化身份，策划展览叙事与交互体验。',
    },
    body: [
      {
        en: 'Develop exhibition narratives and interactive experiences exploring the relationships between agricultural heritage, local ecosystems, and cultural identity.',
        zh: '策划展览叙事与交互体验，探索农业遗产、地方生态系统与文化身份之间的关系。',
      },
    ],
    imageLabel: { en: 'Rice-farming heritage exhibition', zh: '稻作农业遗产展' },
    // image: '/images/yuanhe-rice-museum.jpg',
  },
]

/* ------------------------------------------------------------------ *
 *  Education — real entries supplied by the author. Rendered as a
 *  timeline on the About and CV pages; `details` lists GPA / rank etc.
 * ------------------------------------------------------------------ */
export interface EducationItem {
  period: Bi
  institution: Bi
  title: Bi
  /** Optional nested items: plain strings, or strings with a link. */
  details?: (Bi | EducationDetail)[]
}

export interface EducationDetail {
  text: Bi
  /** Optional source link, e.g. the micro-credential announcement. */
  href: string
}

export const EDUCATION: EducationItem[] = [
  {
    period: { en: 'Sep. 2024 – Jun. 2027 (expected)', zh: '2024 年 9 月 – 2027 年 6 月（预计）' },
    institution: { en: 'Communication University of China, Beijing', zh: '中国传媒大学（北京）' },
    title: {
      en: 'MA in Art Studies, specialising in Art Criticism',
      zh: '艺术学硕士，艺术批评方向',
    },
    details: [
      { en: 'GPA: 3.98 · Rank: 2/18', zh: 'GPA：3.98 · 排名：2/18' },
      {
        en: 'Micro-credential: Digital Cultural Heritage and Museum Management, Sep. 2025 – Jan. 2026',
        zh: '微专业：数字文化遗产与博物馆管理，2025 年 9 月 – 2026 年 1 月',
      },
      {
        en: 'Micro-credential: Intelligent Audiovisual Media and Interaction, Mar. – Jul. 2026',
        zh: '微专业：智能视听媒介与交互，2026 年 3 月 – 7 月',
      },
    ],
  },
  {
    period: { en: 'Sep. 2020 – Jun. 2024', zh: '2020 年 9 月 – 2024 年 6 月' },
    institution: { en: 'Shandong Normal University, Jinan', zh: '山东师范大学（济南）' },
    title: { en: 'BA in Drama, Film and Television Literature', zh: '戏剧影视文学学士' },
    details: [{ en: 'GPA: 4.09 · Rank: 2/98', zh: 'GPA：4.09 · 排名：2/98' }],
  },
]

/* ------------------------------------------------------------------ *
 *  Research philosophy — the Research Philosophy page. The author's
 *  statement, the Su Shi poem, and the three photographs interpreting it.
 *  Photo captions are deliberate placeholders: the author will add the
 *  images and the reading of each one later.
 * ------------------------------------------------------------------ */
export const PHILOSOPHY: {
  beyondTitle: Bi
  photoNote: Bi
  photoCoda: Bi
  reflection: { lead: Bi; paragraphs: Bi[]; closing: Bi }
} = {
  beyondTitle: { en: 'Beyond the Frame', zh: '画框之外' },
  photoNote: {
    en: 'Three photographs of my own, in dialogue with Su Shi’s poem, reflecting on the relationship between where we stand, what we see and what remains unseen.',
    zh: '三张我自己拍的照片，与苏轼的诗对话，思考我们站立的位置、所看见的，以及仍然未被看见的，三者之间的关系。',
  },
  photoCoda: {
    en: 'And there, among them, was the very window through which I had once looked.',
    zh: '而就在它们之中，正是那扇我曾透过它望出去的窗。',
  },
  reflection: {
    lead: {
      en: 'Every window reveals a world, yet every window also conceals one.',
      zh: '每一扇窗都展现一个世界，但每一扇窗也遮蔽着一个世界。',
    },
    paragraphs: [
      {
        en: 'As researchers, we are both observers of the world and participants within it. Our positions shape what we can see, what we come to know, and what escapes our attention.',
        zh: '作为研究者，我们既是世界的观察者，也是身处其中的参与者。我们的位置塑造了我们能看见什么、能够认识到什么，以及什么逃过了我们的注意。',
      },
      {
        en: 'For me, research is a continual movement between immersion and distance, between being within and stepping outside.',
        zh: '对我而言，研究是在沉浸与距离之间、在身处其中与迈步其外之间的持续运动。',
      },
      {
        en: 'It requires the sensitivity to remain attentive to the world we inhabit, the critical capacity to question what we take for granted, and the creative imagination to see beyond the frames through which we have learned to look.',
        zh: '它需要一种敏感，使我们持续留意自己所居的世界；一种批判能力，使我们质疑习以为常之物；以及一种创造性的想象，使我们越过那些我们习以为常的观看框架。',
      },
    ],
    closing: {
      en: 'To be within, yet able to step beyond.',
      zh: '身处其中，却能迈步其外。',
    },
  },
}

export const POEM: {
  title: Bi
  byline: Bi
  lines: string[]
  translation: string[]
} = {
  title: { en: 'Written on the Wall at West Forest Temple', zh: '题西林壁' },
  byline: { en: 'Su Shi (1037–1101), Song dynasty', zh: '苏轼（1037–1101）· 宋朝' },
  lines: [
    '横看成岭侧成峰，远近高低各不同。',
    '不识庐山真面目，只缘身在此山中。',
  ],
  translation: [
    'It’s a range viewed in face and peaks viewed from the side,',
    'Assuming different shapes viewed from far and wide.',
    'Of Mountain Lu we cannot make out the true face,',
    'For we are lost in the heart of the very place.',
  ],
}

export interface PoemPhoto {
  num: string
  title: Bi
  caption: Bi
  /** Optional real image, e.g. '/images/philosophy-1.jpg'. */
  image?: string
}

/* ------------------------------------------------------------------ *
 *  Research philosophy essay — the opening of the Research Philosophy
 *  page. Author-supplied text, four numbered parts after a Heidegger
 *  epigraph. Chinese is a faithful rendering.
 * ------------------------------------------------------------------ */
export interface EssayPart {
  num: string
  title: Bi
  paragraphs: Bi[]
  /** Short closing lines, set apart from the prose (part 04). */
  closing?: Bi[]
}

export const ESSAY: {
  epigraph: { quote: Bi; source: Bi }
  opening: Bi[]
  parts: EssayPart[]
} = {
  epigraph: {
    quote: {
      en: 'A boundary is not that at which something stops but, as the Greeks recognized, the boundary is that from which something begins its presencing.',
      zh: '边界并非某物止步之处；正如希腊人所认识到的，边界是某物开始显现之处。',
    },
    source: {
      en: 'Martin Heidegger, Building Dwelling Thinking (1951)',
      zh: 'Martin Heidegger，《筑·居·思》（1951）',
    },
  },
  opening: [
    { en: 'I grew up on a boundary.', zh: '我成长在一条边界上。' },
    { en: 'It was there that my questions about the world began.', zh: '正是在那里，我对世界的问题开始萌生。' },
  ],
  parts: [
    {
      num: '01',
      title: { en: 'Growing up in between', zh: '在夹缝中成长' },
      paragraphs: [
        {
          en: 'I grew up in a remote village on the boundary between two cities in eastern China, Qingdao and Weifang. A river separates the two, and my childhood unfolded along its banks.',
          zh: '我成长在中国东部青岛与潍坊两座城市交界处的一个偏远村庄。一条河将两地分开，我的童年就在河岸边展开。',
        },
        {
          en: 'About fifteen kilometres from my village lies the hometown of Mo Yan, the only Chinese citizen to have won the Nobel Prize in Literature. If you have ever read his novels, you may have encountered a certain rawness in his portrayal of rural life. To me, that rawness feels remarkably familiar.',
          zh: '离我村庄约十五公里，是莫言的故乡。他是唯一获得诺贝尔文学奖的中国公民。如果你读过他的小说，或许会遇见他对乡村生活那种粗粝的刻画。对我来说，那种粗粝感熟悉得令人心惊。',
        },
        {
          en: 'A newborn baby abandoned by the river. Mothers leaving their families and villages in pursuit of love they had found online. Couples exchanging spouses to make a life together. My own father being bullied by his partner on the riverbank…',
          zh: '被遗弃在河边的初生婴儿。为了追寻在网上找到的爱情而抛下家庭与村庄的母亲。为了共同生活而交换配偶的夫妻。我自己的父亲在河岸上被伴侣欺凌……',
        },
        {
          en: 'These were fragments of the world I grew up in.',
          zh: '这些就是我成长于其中的世界的碎片。',
        },
        {
          en: 'Administratively, my village belongs to Qingdao, a coastal city internationally renowned for its beer. People in downtown Qingdao sometimes joke that the city belongs to the world.',
          zh: '在行政区划上，我的村庄属于青岛，一座因啤酒而闻名国际的沿海城市。青岛市里人有时会开玩笑说，这座城市属于世界。',
        },
        {
          en: 'Yet the story of this international reputation begins, in part, in villages like mine, where farmers like my parents grow the grain that goes into the beer.',
          zh: '然而，这种国际声誉的故事，一部分正是始于像我村庄这样的地方，始于像我父母这样的农民，他们种出酿成啤酒的粮食。',
        },
      ],
    },
    {
      num: '02',
      title: { en: 'Looking inward', zh: '向内看' },
      paragraphs: [
        {
          en: 'To live on the margins is to help shape a world in whose stories you rarely appear.',
          zh: '生活在边缘，意味着参与塑造一个你很少出现在其中的世界。',
        },
        {
          en: 'In China, farmers have contributed enormously to successive waves of economic transformation while bearing many of their costs. Their contributions, however, have rarely translated into equivalent social recognition.',
          zh: '在中国，农民为历次经济转型贡献巨大，也承担了其中的许多代价。然而，他们的贡献很少转化为相应的社会认可。',
        },
        {
          en: 'It took me years to understand that the experiences I witnessed growing up were intimately connected to the broader transformation of rural and urban China.',
          zh: '我花了多年才明白，我成长中所目睹的经历，与城乡中国的更广泛转型紧密相连。',
        },
        {
          en: 'What happens to individual lives amid rapid social change? And whose remain invisible?',
          zh: '在急速的社会变迁中，个体的生命会怎样？而谁的命运始终隐形？',
        },
        {
          en: 'These questions shaped my undergraduate studies in Dramatic Literature, Film and Television at Shandong Normal University. Through film criticism, cultural studies and creative writing, I explored rural identities, women’s experiences and the cultural representation of ethnic minorities. These explorations became a window through which I began to understand the world I inhabited and my own place within it.',
          zh: '这些问题塑造了我在山东师范大学的本科学习：戏剧影视文学。通过电影批评、文化研究与文学创作，我探索了乡村身份、女性经验以及少数民族的文化再现。这些探索成为一扇窗，让我开始理解自己所处的世界，以及我在其中的位置。',
        },
        {
          en: 'Yet much of this intellectual journey remained inward-looking.',
          zh: '然而，这段思想旅程很大程度上仍然是向内看的。',
        },
      ],
    },
    {
      num: '03',
      title: { en: 'Looking outward', zh: '向外看' },
      paragraphs: [
        {
          en: '*What could my research actually do for the people whose lives I was writing about?*',
          zh: '*我的研究究竟能为那些我书写其生活的人做些什么？*',
        },
        {
          en: 'During my master’s studies at the Communication University of China, my intellectual journey began to turn outward.',
          zh: '在中国传媒大学攻读硕士期间，我的思想旅程开始转向外部。',
        },
        {
          en: 'Through my training in art theory and art criticism, I encountered a range of philosophical and aesthetic writings. I was particularly drawn to Aristotle’s *Poetics*, Lessing’s *Laocoön*, the philosophical writings of Zhuangzi, and the Chinese painter Shitao’s *Remarks on Painting*.',
          zh: '在艺术理论与艺术批评的训练中，我接触到一系列哲学与美学著作，尤其被亚里士多德的《诗学》、莱辛的《拉奥孔》、庄子的哲学著作以及中国画家石涛的《苦瓜和尚画语录》所吸引。',
        },
        {
          en: 'What fascinated me about Aristotle’s *Poetics* was the relationship between *poiein* (to make), *poiesis* (making or creation), and *technē* (art or craft).',
          zh: '亚里士多德《诗学》最令我着迷的，是 *poiein*（制作）、*poiesis*（创作或创造）与 *technē*（技艺）三者之间的关系。',
        },
        {
          en: '**How is art made? And what makes art possible?**',
          zh: '**艺术是如何被制作的？又是什么让艺术成为可能？**',
        },
        {
          en: 'These questions gradually shifted my attention from the artwork itself to the materials, technologies, labour and social relations that sustain artistic practice.',
          zh: '这些问题逐渐把我的注意力从作品本身转向支撑艺术实践的材料、技术、劳动与社会关系。',
        },
        {
          en: '**The invisibility of those who help make things possible.**',
          zh: '**那些让事物得以发生的人所承受的隐形。**',
        },
        {
          en: 'Just as farmers like my parents helped bring my hometown to international prominence yet rarely appeared in its stories, rural projectionists brought cinema to countless villages yet rarely found a place in the histories of cinema.',
          zh: '正如像我父母这样的农民帮助我的家乡获得国际声誉，却很少出现在家乡的故事中；乡村放映员把电影带到无数村庄，却很少在电影史中占有一席之地。',
        },
        {
          en: 'When we speak of cinema, mainstream film histories and theoretical discussions have largely been shaped around canonical films, celebrated directors, actors and other prominent figures. Yet what about the machines that made projection possible, the projectionists who travelled between villages, the collectors who rescued discarded equipment, and the communities whose memories of cinema survive largely outside established film histories?',
          zh: '当我们谈论电影时，主流电影史与理论讨论大多围绕经典影片、知名导演、演员及其他重要人物展开。然而，那些让放映成为可能的机器、往返于村庄之间的放映员、抢救被遗弃设备的收藏者，以及那些电影记忆主要存续于既有电影史之外的社群，又处于怎样的位置？',
        },
        {
          en: '*Where do these histories reside? Who preserves them? And how might they become accessible to others?*',
          zh: '*这些历史安放于何处？谁来保存它们？它们又如何才能为他人所触及？*',
        },
        {
          en: 'With limited information available online, I began travelling across China, visiting film museums, archives, former film studios and private collections.',
          zh: '由于网上可获得的信息有限，我开始走遍中国，参观电影博物馆、档案馆、旧制片厂与私人收藏。',
        },
        {
          en: 'Along the way, I became increasingly interested in digital humanities. I began learning digital mapping, database design and knowledge organisation, exploring how digital methods might help document, connect and make accessible the dispersed traces of film heritage. For me, this was also a practical way of engaging with the humanities.',
          zh: '一路走来，我愈发对数字人文产生兴趣。我开始学习数字制图、数据库设计与知识组织，探索数字方法如何帮助记录、连接并开放电影遗产那些分散的痕迹。对我而言，这也是参与人文学科的一种实践方式。',
        },
      ],
    },
    {
      num: '04',
      title: { en: 'Making the invisible visible', zh: '让隐形变得可见' },
      paragraphs: [
        {
          en: 'What becomes invisible? Why does it become invisible? And what can we do about it?',
          zh: '什么变得隐形了？为什么变得隐形？我们又能够做些什么？',
        },
        {
          en: 'I believe that humanistic scholarship calls for both critical inquiry and creative imagination, grounded in a sustained sensitivity to the world around us.',
          zh: '我相信，人文学术既需要批判性的探究，也需要创造性的想象，并植根于对我们周围世界持续而敏锐的感知。',
        },
        {
          en: 'To remain attentive to what is easily overlooked, to question what is taken for granted, and to imagine what might otherwise be possible.',
          zh: '留意那些容易被忽视之物，质疑那些被视为理所当然之事，并想象那原本可能的样子。',
        },
        {
          en: 'Through such a practice, I hope to bring overlooked experiences, forgotten memories and marginalised lives into public view, giving visibility and a name to those who have remained unnamed.',
          zh: '通过这样的实践，我希望把被忽视的经验、被遗忘的记忆与被边缘化的生命带入公众视野，为那些始终无名者赋予可见性与名字。',
        },
      ],
      closing: [
        { en: 'Between the rural and the urban.', zh: '在乡村与城市之间。' },
        { en: 'From looking inward to looking outward.', zh: '从向内看到向外看。' },
        { en: 'From the invisible to the visible.', zh: '从隐形到可见。' },
        { en: 'What I once understood as a boundary was, in fact, where everything began.', zh: '我一度以为是边界的地方，事实上，正是一切开始之处。' },
      ],
    },
  ],
}

export const POEM_PHOTOS: PoemPhoto[] = [
  {
    num: '01',
    title: { en: 'Through the Window, Winter', zh: '窗外的冬天' },
    caption: {
      en: 'Bare branches stretching into the winter light. Life, stripped of its leaves, reveals the beauty of its structure.',
      zh: '光秃的枝桠伸向冬日的光线。生命褪去叶片，显露出自身结构的美。',
    },
    image: '/images/philosophy-1.png',
  },
  {
    num: '02',
    title: { en: 'Through the Window, Summer', zh: '窗外的夏天' },
    caption: {
      en: 'Leaves unfold, sunlight filters through, and life flourishes before my eyes. How beautiful the world appears through a window.',
      zh: '叶片舒展，阳光透过，生命在我眼前蓬勃生长。透过一扇窗望出去，世界多美。',
    },
    image: '/images/philosophy-2.png',
  },
  {
    num: '03',
    title: { en: 'Beyond the Window', zh: '窗外之外' },
    caption: {
      en: 'Only when I stepped outside did I realise how much of the world my window had left unseen. Beyond its frame were countless other lives, equally beautiful, equally alive.',
      zh: '直到我走出门外，才意识到那扇窗让我错过了世界的多少。窗框之外是无数其他的生命，同样美丽，同样鲜活。',
    },
    image: '/images/philosophy-3.png',
  },
]

/* ------------------------------------------------------------------ *
 *  Publications — grouped by kind, newest first within each group.
 *  Real entries supplied by the author; each is bilingual. English
 *  citations are the canonical record; Chinese is a faithful rendering.
 * ------------------------------------------------------------------ */
export interface Publication {
  text: Bi
  venue: Bi
  /** Optional note shown as a small tag, e.g. "CSSCI" or "Forthcoming". */
  note?: Bi
  /** Optional explanatory popover shown from an ⓘ beside the note tag. */
  tooltip?: { title: Bi; body: Bi }
  /** Optional abstract, shown in an expandable "Overview" panel. */
  abstract?: Bi[]
  /** Optional outbound links, e.g. the full text on CNKI. */
  links?: { label: Bi; href: string }[]
}

/** A conference paper with a title, or a general conference presentation. */
export interface ConferencePaper {
  name: Bi
  date: Bi
  /** Optional presentation photo, with a bilingual caption. */
  photo?: { src: string; caption: Bi }
  /** Paper title, shown in italics. Omit for general presentations. */
  paperTitle?: Bi
  /** Acceptance / selectivity note, e.g. "Paper accepted. …". */
  acceptance?: Bi
  /** Organiser line. */
  organiser: Bi
  /** Optional abstract, shown in an expandable "Overview" panel. */
  abstract?: Bi[]
}

export interface PublicationGroup {
  key: string
  label: Bi
  items: Publication[]
  /** Optional list of titled conference papers, rendered as a sub-section. */
  papers?: ConferencePaper[]
  /** Optional second sub-section (presentations without a paper title). */
  secondary?: {
    label: Bi
    items: ConferencePaper[]
  }
  /** Optional count override for the group badge (e.g. 12 pieces in one line). */
  count?: number
}

export const CSSCI_NOTE: { title: Bi; body: Bi } = {
  title: { en: 'CSSCI (Chinese Social Sciences Citation Index)', zh: 'CSSCI（中文社会科学引文索引）' },
  body: {
    en: 'Developed by Nanjing University, CSSCI is one of China’s leading citation indexes for the humanities and social sciences. Journals are selected through a rigorous evaluation process combining bibliometric indicators and expert assessment. Inclusion is widely recognised as a mark of academic distinction within China’s research community.',
    zh: 'CSSCI 由南京大学研发，是中国人文社会科学领域最具影响力的引文索引之一。期刊的入选须经过结合文献计量指标与专家评审的严格评估。入选 CSSCI 在中国学术界被普遍视为学术水准的重要标志。',
  },
}

export const CSCD_NOTE: { title: Bi; body: Bi } = {
  title: { en: 'CSCD (Chinese Science Citation Database)', zh: 'CSCD（中国科学引文数据库）' },
  body: {
    en: 'A selective citation index covering scientific and technological research in China. The journal is included in its core collection and publishes interdisciplinary research, including studies on cultural heritage conservation and digital technologies.',
    zh: 'CSCD 是一个覆盖中国科学研究成果的精选引文索引。该刊被收录于核心库，刊载跨学科研究，包括文化遗产保护与数字技术方面的研究。',
  },
}

export const PUBLICATIONS: PublicationGroup[] = [
  {
    key: 'conferences',
    label: { en: 'Conferences & Academic Activities', zh: '会议与学术活动' },
    items: [],
    papers: [
      {
        name: { en: 'Beijing International Film Festival Young Scholars Forum', zh: '北京国际电影节青年学者论坛' },
        date: { en: 'April 2026', zh: '2026 年 4 月' },
        paperTitle: {
          en: 'Ontological Nostalgia in the Digital Age: Rethinking Cinema through the Film Museum',
          zh: '数字时代的本体论乡愁：通过电影博物馆重新思考电影',
        },
        acceptance: {
          en: 'Paper accepted. One of 52 papers selected from more than 497 submissions.',
          zh: '论文入选。从 497 篇以上投稿中入选的 52 篇之一。',
        },
        organiser: {
          en: 'Jointly organised by the Beijing International Film Festival, the School of Arts and Communication at Beijing Normal University, and Film Art.',
          zh: '由北京国际电影节、北京师范大学艺术与传媒学院及《电影艺术》联合主办。',
        },
        abstract: [
          {
            en: 'As digital technologies increasingly detach moving images from their traditional material supports, the film museum becomes a site where cinema’s material existence is rediscovered, reconstructed and reimagined. Drawing on media archaeology, this paper traces the musealisation of cinema through three dialectically related processes: dematerialisation, institutionalisation and rematerialisation.',
            zh: '随着数字技术日益使活动影像脱离其传统的物质载体，电影博物馆成为一个重新发现、重构与重新想象电影物质存在的场所。本文借鉴媒介考古学，通过三个辩证相关的过程追踪电影的博物馆化：去物质化、制度化与再物质化。',
          },
          {
            en: 'Building on Svetlana Boym’s distinction between restorative nostalgia and reflective nostalgia, the paper examines two approaches to cinema’s material past. Restorative nostalgia seeks to reconstruct a coherent and continuous history of cinema through archival research and technological restoration. Reflective nostalgia, by contrast, foregrounds historical ruptures, material fragments and the irreversibility of loss.',
            zh: '在斯维特兰娜·博伊姆对修复型乡愁与反思型乡愁的区分基础上，本文考察对待电影物质过去的两种路径。修复型乡愁试图通过档案研究与技术修复重建一段连贯而连续的电影史；反思型乡愁则凸显历史的断裂、物质的碎片以及丧失的不可逆性。',
          },
          {
            en: 'It is through this shift from the desire to restore the past to a reflection on its irrecoverability that the ontological dimension of nostalgia comes into view. The more museums attempt to recover cinema’s material existence, the more apparent the impossibility of fully restoring its former modes of being becomes. Within this paradox of an ever-closer yet ultimately unattainable return, the question of what cinema is remains perpetually open.',
            zh: '正是通过从恢复过去的欲望转向对其不可恢复性的反思，乡愁的本体论维度得以显现。博物馆越是试图恢复电影的物质存在，完全恢复其先前存在方式的不可能性就越发明显。在这一不断接近却终究无法抵达的回归悖论之中，“电影是什么”的问题始终悬而未决。',
          },
        ],
      },
      {
        name: { en: 'Cross-Strait, Hong Kong and Macao Arts Forum', zh: '海峡两岸暨港澳艺术论坛' },
        date: { en: 'September 2026', zh: '2026 年 9 月' },
        paperTitle: {
          en: 'Beyond Film Preservation: Digital Approaches to Safeguarding China’s Film Heritage Systems',
          zh: '超越电影保护：中国电影遗产体系数字化守护路径',
        },
        acceptance: {
          en: 'Paper accepted. The only paper by a master’s student from mainland China selected for the forum.',
          zh: '论文入选。论坛入选论文中唯一一篇来自中国大陆硕士生的论文。',
        },
        organiser: {
          en: 'Jointly organised by the China Federation of Literary and Art Circles and the Hong Kong Federation of Literary and Art Circles.',
          zh: '由中国文学艺术界联合会与香港文联联合主办。',
        },
        abstract: [
          {
            en: 'Chinese film heritage is embodied not only in film texts but also in technical equipment, production processes, industrial spaces and the practical knowledge of film workers. However, these resources are distributed across film archives, museums, former film studios and private collections, with considerable differences in their classification, metadata description and digital organization. While the digitization of individual objects preserves their physical appearance and basic information, it often fails to capture the historical relationships between them, leaving the technological systems underlying film production, circulation and exhibition inadequately documented and interpreted.',
            zh: '中国电影遗产不仅存在于影片文本之中，也存在于技术设备、制作工艺、工业空间以及电影从业者的实践知识之中。然而，这些资源分散于电影档案馆、博物馆、旧电影制片厂与私人收藏，其分类方式、元数据描述与数字组织存在较大差异。对单个对象的数字化虽保存了其外观与基本信息，却往往难以呈现对象之间的历史关联，使支撑电影生产、流通与放映的技术体系得不到充分的记录与阐释。',
          },
          {
            en: 'To address this issue, this study proposes a Technical System Preservation (TSP) framework based on a survey of 42 film heritage preservation and exhibition sites in China. It conceptualizes film heritage through four interconnected dimensions: hardware, production processes, spatial environments and technical knowledge. It further explores the application of heterogeneous metadata integration, 3D modelling, GIS-based spatial mapping and knowledge graphs to the relational preservation of film heritage. A prototype platform, Film Geo Atlas, is developed to preliminarily examine approaches to the structured organization, spatial representation and semantic linkage of diverse heritage resources.',
            zh: '为解决这一问题，本研究基于对中国 42 处电影遗产保存与展示场所的调查，提出“技术体系保护”（TSP）框架。该框架从硬件、制作工艺、空间环境与技术知识四个相互关联的维度来界定电影遗产，并进一步探讨异构元数据整合、三维建模、基于 GIS 的空间制图与知识图谱在电影遗产关联性保存中的应用。研究开发了原型平台 Film Geo Atlas，初步检验对多元遗产资源进行结构化组织、空间呈现与语义关联的方法。',
          },
        ],
      },
      {
        name: { en: 'International Young Film Scholars Forum, Xiamen University', zh: '厦门大学国际青年电影学者论坛' },
        date: { en: 'July 2025', zh: '2025 年 7 月' },
        paperTitle: {
          en: 'The Visible Mummy: Spatiotemporal Narratives in Film Museums through the Philosophy of Zhuangzi',
          zh: '可见的木乃伊：通过庄子哲学看电影博物馆中的时空叙事',
        },
        acceptance: { en: 'Abstract accepted. One of 39 participants selected from more than 500 submissions.', zh: '摘要入选；500 余份投稿中共选出 39 位参会者。' },
        organiser: { en: 'Organised by the School of Film, Xiamen University.', zh: '由厦门大学电影学院主办。' },
        abstract: [
          {
            en: 'Taking André Bazin’s concept of the mummy complex as its starting point, this paper explores the ontological paradox of preserving a time-based art form within the seemingly static space of the museum.',
            zh: '本文以安德烈·巴赞的“木乃伊情结”概念为起点，探讨在看似静止的博物馆空间中保存一种时间性艺术形式的本体论悖论。',
          },
          {
            en: 'Bringing Bazin’s film ontology into dialogue with Zhuangzi’s philosophy of the unity of self and things (物我合一), the paper examines two interconnected narrative strategies — the spatialisation of time and the temporalisation of space. Through the reconstruction of historical environments and the juxtaposition of cinematic artefacts, film museums transform material objects into sites of historical and sensory experience.',
            zh: '本文让巴赞的电影本体论与庄子“物我合一”的哲学展开对话，考察两种相互关联的叙事策略——时间的空间化与空间的时间化。通过历史环境的复原与电影器物的并置，电影博物馆将物质对象转化为历史与感官体验的场所。',
          },
          {
            en: 'The paper proposes the metaphor of the visible mummy to describe a renewed mode of cinematic existence. Here, visibility refers to the spontaneous emergence of cinema’s vitality through the encounter between visitors and objects, as the boundaries between perceiving subject and perceived object begin to dissolve.',
            zh: '本文提出“可见的木乃伊”这一隐喻，用以描述电影一种新的存在方式。在这里，“可见”指的是在参观者与物件的相遇中，电影的活力自发涌现，而感知主体与被感知客体之间的界限开始消融。',
          },
          {
            en: 'What emerges is the possibility of a cinema beyond projection, whose life continues through the interplay of materiality, memory and perception.',
            zh: '由此浮现的，是一种超越放映的电影的可能性：它的生命在物质性、记忆与感知的交互中延续。',
          },
        ],
      },
      {
        name: {
          en: '12th Youth Forum of the Chinese Association for Literary and Art Theory',
          zh: '中国文艺理论学会第十二届青年论坛',
        },
        date: { en: 'July 2024', zh: '2024 年 7 月' },
        paperTitle: {
          en: 'Frontier Imaginaries and the Nomadic Ethos: Memory-Making in Films by Young Directors from Inner Mongolia',
          zh: '边疆想象与游牧精神：内蒙古青年导演电影中的记忆建构',
        },
        acceptance: {
          en: 'Paper accepted. The only paper by a master’s student selected for the forum.',
          zh: '论文入选。论坛入选论文中唯一一篇硕士生论文。',
        },
        organiser: {
          en: 'Organised by the Chinese Association for Literary and Art Theory.',
          zh: '由中国文艺理论学会主办。',
        },
        abstract: [
          {
            en: 'Drawing on memory studies, this paper examines how a new generation of filmmakers from Inner Mongolia negotiates cultural identity, displacement and belonging amid rapid social transformation. Through close readings of films including A Simple Goodbye, The Summer Is Gone, Old Beast and The Cord of Life, it explores the interplay between individual, collective and cultural memory.',
            zh: '本文借鉴记忆研究，考察内蒙古新一代电影创作者如何在急速的社会转型中协商文化身份、离散与归属。通过对《告别》《八月》《老兽》《脐带》等影片的细读，探讨个体记忆、集体记忆与文化记忆之间的相互作用。',
          },
          {
            en: 'The paper traces a shift from externally constructed representations of ethnic difference towards more intimate forms of self-representation, grounded in personal histories, family relationships and everyday experiences.',
            zh: '本文追踪一种转变：从由外部建构的族群差异再现，走向更切身的自我表达，植根于个人经历、家庭关系与日常经验。',
          },
          {
            en: 'It argues that the nomadic ethos finds renewed expression through experiences of mobility, loss and the search for belonging. In doing so, these filmmakers challenge stereotypical images of the grasslands and expand the cinematic imagination of China’s northern frontier.',
            zh: '本文认为，游牧精神通过流动、失去与寻找归属的经验获得了新的表达。借此，这些创作者挑战了对草原的刻板印象，拓展了中国北部边疆的电影想象。',
          },
        ],
      },
    ],
    secondary: {
      label: { en: 'Additional Conference Presentations', zh: '其他会议发言' },
      items: [
        {
          name: { en: 'China Computational Art Conference', zh: '中国计算艺术大会' },
          date: { en: 'October 2026', zh: '2026 年 10 月' },
          organiser: { en: 'Organised by the China Computer Federation (CCF).', zh: '由中国计算机学会（CCF）主办。' },
        },
        {
          name: {
            en: 'National Conference on Digital Cultural Heritage and the 19th National Symposium on Digital Museums and Cultural Heritage Digitisation and Preservation',
            zh: '数字文化遗产全国会议暨第十九届全国数字博物馆与文化遗产数字化保护研讨会',
          },
          date: { en: 'July 2026', zh: '2026 年 7 月' },
          organiser: {
            en: 'Organised by the China Society of Image and Graphics (CSIG).',
            zh: '由中国图象图形学学会（CSIG）主办。',
          },
        },
        {
          name: {
            en: 'Beijing Postgraduate Forum on the History and Philosophy of Science',
            zh: '北京科学技术史与科学哲学研究生论坛',
          },
          date: { en: 'June 2026', zh: '2026 年 6 月' },
          organiser: {
            en: 'Organised by the Department of the History of Science at Tsinghua University.',
            zh: '由清华大学科学史系主办。',
          },
        },
        {
          name: {
            en: '6th Annual Meeting of the Art History Committee of the Chinese Society for Art Theory and Symposium on “Global Perspectives and Local Expressions in Chinese Art History”',
            zh: '中国艺术理论学会艺术史专业委员会第六届年会暨“中国艺术史的全球视野与本土表达”学术研讨会',
          },
          date: { en: 'October 2024', zh: '2024 年 10 月' },
          organiser: {
            en: 'Organised by the Art History Committee of the Chinese Society for Art Theory.',
            zh: '由中国艺术理论学会艺术史专业委员会主办。',
          },
        },
        {
          name: { en: '2nd Northern Frontier Literature and Arts Forum', zh: '第二届北疆文艺论坛' },
          date: { en: 'September 2024', zh: '2024 年 9 月' },
          organiser: {
            en: 'Organised by the Inner Mongolia Federation of Literary and Art Circles.',
            zh: '由内蒙古自治区文学艺术界联合会主办。',
          },
        },
      ],
    },
  },
  {
    key: 'journal',
    label: { en: 'Journal Articles', zh: '期刊论文' },
    items: [
      {
        text: {
          en: 'Liu, X. (Forthcoming). Beyond Film Preservation: Digital Approaches to Safeguarding China’s Film Heritage Systems. Journal of Northwest University (Natural Science Edition).',
          zh: 'Liu, X.（待刊）。超越电影保护：中国电影遗产体系数字化守护路径。《西北大学学报（自然科学版）》。',
        },
        venue: { en: 'Journal of Northwest University (Natural Science Edition)', zh: '《西北大学学报（自然科学版）》' },
        note: { en: 'CSCD Core · WJCI Q2 · Forthcoming', zh: 'CSCD 核心库 · WJCI Q2 · 待刊' },
        tooltip: CSCD_NOTE,
        abstract: [
          {
            en: 'Chinese film heritage is embodied not only in film texts but also in technical equipment, production processes, industrial spaces and the practical knowledge of film workers. However, these resources are distributed across film archives, museums, former film studios and private collections, with considerable differences in their classification, metadata description and digital organization. While the digitization of individual objects preserves their physical appearance and basic information, it often fails to capture the historical relationships between them, leaving the technological systems underlying film production, circulation and exhibition inadequately documented and interpreted.',
            zh: '中国电影遗产不仅存在于影片文本之中，也存在于技术设备、制作工艺、工业空间以及电影从业者的实践知识之中。然而，这些资源分散于电影档案馆、博物馆、旧电影制片厂与私人收藏，其分类方式、元数据描述与数字组织存在较大差异。对单个对象的数字化虽保存了其外观与基本信息，却往往难以呈现对象之间的历史关联，使支撑电影生产、流通与放映的技术体系得不到充分的记录与阐释。',
          },
          {
            en: 'To address this issue, this study proposes a Technical System Preservation (TSP) framework based on a survey of 42 film heritage preservation and exhibition sites in China. It conceptualizes film heritage through four interconnected dimensions: hardware, production processes, spatial environments and technical knowledge. It further explores the application of heterogeneous metadata integration, 3D modelling, GIS-based spatial mapping and knowledge graphs to the relational preservation of film heritage. A prototype platform, Film Geo Atlas, is developed to preliminarily examine approaches to the structured organization, spatial representation and semantic linkage of diverse heritage resources.',
            zh: '为解决这一问题，本研究基于对中国 42 处电影遗产保存与展示场所的调查，提出“技术体系保护”（TSP）框架。该框架从硬件、制作工艺、空间环境与技术知识四个相互关联的维度来界定电影遗产，并进一步探讨异构元数据整合、三维建模、基于 GIS 的空间制图与知识图谱在电影遗产关联性保存中的应用。研究开发了原型平台 Film Geo Atlas，初步检验对多元遗产资源进行结构化组织、空间呈现与语义关联的方法。',
          },
        ],
      },
      {
        text: {
          en: 'Cheng, Y., & Liu, X. (Forthcoming). Constructing Cultural Identity in Contemporary Chinese Documentaries: Narrative Strategies and Semiotic Practices. China Television.',
          zh: 'Cheng, Y., & Liu, X.（待刊）。中国当代纪录片中的文化身份建构：叙事策略与符号实践。《中国电视》。',
        },
        venue: { en: 'China Television', zh: '《中国电视》' },
        note: { en: 'CSSCI · Invited Article · Expected early 2027', zh: 'CSSCI · 邀约稿件 · 预计 2027 年初' },
        tooltip: CSSCI_NOTE,
      },
      {
        text: {
          en: 'Cheng, Y., & Liu, X. (2026). Documentary Films as a Medium of Cross-Cultural Communication: The Representation and Circulation of Traditional Chinese Culture. Chinese Editors Journal, (3), 11–17.',
          zh: 'Cheng, Y., & Liu, X.（2026）。纪录片作为跨文化传播媒介：中国传统文化的再现与流通。《中国编辑》，(3)，11–17。',
        },
        venue: { en: 'Chinese Editors Journal, (3), 11–17', zh: '《中国编辑》，(3)，11–17' },
        note: { en: 'CSSCI', zh: 'CSSCI' },
        tooltip: CSSCI_NOTE,
        abstract: [
          {
            en: 'This article examines how documentaries construct and translate representations of traditional Chinese culture for international audiences. Through selected case studies, it explores how filmmakers select and frame cultural symbols, whose perspectives shape these representations, and how cultural meanings shift across different cultural contexts.',
            zh: '本文考察纪录片如何为国际受众建构并转译中国传统文化的再现。通过选取的案例，文章探讨电影创作者如何选择与框定文化符号、谁的视角塑造了这些再现，以及文化意义如何在不同的文化语境中发生迁移。',
          },
          {
            en: 'It further investigates how digital technologies, distribution platforms and cultural industries shape the visibility and circulation of traditional culture. Particular attention is paid to the tensions between cultural specificity and international intelligibility, asking whether cross-cultural communication facilitates mutual understanding or risks producing cultural simplification, stereotypes and spectacle.',
            zh: '文章进一步探讨数字技术、发行平台与文化工业如何塑造传统文化的可见度与流通。研究特别关注文化特殊性与国际可理解性之间的张力，追问跨文化传播是在促进相互理解，还是可能带来文化简化、刻板印象与奇观化。',
          },
        ],
      },
    ],
  },
  {
    key: 'chapters',
    label: { en: 'Book Chapters & Research Reports', zh: '书章与研究报告' },
    items: [
      {
        text: {
          en: 'Jia, J., & Liu, X. (Forthcoming). Key Issues in the History of Modern and Contemporary Chinese Art Criticism. In J. Yang (Ed.), A History of Modern and Contemporary Chinese Art Criticism (1840–2025). Beijing: Communication University of China Press.',
          zh: 'Jia, J., & Liu, X.（待出）。中国近现代艺术批评史的若干关键问题。载 J. Yang（编）《中国近现代艺术批评史（1840–2025）》。北京：中国传媒大学出版社。',
        },
        venue: { en: 'A History of Modern and Contemporary Chinese Art Criticism (1840–2025), CUC Press', zh: '《中国近现代艺术批评史（1840–2025）》，中国传媒大学出版社' },
        abstract: [
          {
            en: 'This study examines the historical development of Chinese art criticism through three interconnected dimensions: the evolution of critical concepts, the transformation of critical genres and media, and the changing identities of art critics. It investigates how traditional Chinese aesthetic concepts, such as qi yun (spirit resonance), yi jing (artistic conception), and bi mo (brushwork and ink), have been reinterpreted in modern art criticism, alongside the introduction and localization of Western theories. It further explores how different forms of critical writing shape the production and circulation of artistic knowledge, and how critics negotiate their authority across academic, curatorial, institutional and digital contexts. Ultimately, the study examines how the theoretical language, discursive power and institutional structures of Chinese art criticism have been negotiated and reconstructed in modern China.',
            zh: '本研究从三个相互关联的维度考察中国艺术批评的历史发展：批评观念的演变、批评文体与媒介的转变，以及批评家身份的变迁。研究探讨气韵、意境、笔墨等中国传统美学概念如何在现代艺术批评中被重新阐释，以及西方理论的引入与本土化过程。文章进一步分析不同形式的批评写作如何塑造艺术知识的生产与流通，以及批评家如何在学术、策展、机构与数字等语境中协商其权威。最终，研究考察中国艺术批评的理论话语、话语权力与制度结构如何在现代中国被协商与重建。',
          },
        ],
      },
      {
        text: {
          en: 'Jia, J., & Liu, X. (2026). Reconfiguring Science Communication in the Age of Generative AI: Production Trends and Changing Dynamics of Short-Form Science Videos. In M. Fu & Y. Zhou (Eds.), Visualizing Science: Theoretical Innovation and Paradigm Shifts in Science Communication. Beijing: Communication University of China Press.',
          zh: 'Jia, J., & Liu, X.（2026）。生成式人工智能时代的科学传播重构：短视频科学视频的生产趋势与动态变化。载 M. Fu、Y. Zhou（编）《可视化科学：科学传播的理论创新与范式转变》。北京：中国传媒大学出版社。',
        },
        venue: { en: 'Visualizing Science: Theoretical Innovation and Paradigm Shifts in Science Communication, CUC Press', zh: '《可视化科学：科学传播的理论创新与范式转变》，中国传媒大学出版社' },
        abstract: [
          {
            en: 'This chapter examines how generative AI is reshaping the production ecosystem of short-form science communication, focusing on the tensions between technological empowerment and human creative agency. While AI tools lower production barriers, improve efficiency and expand creative possibilities, they also raise concerns about content homogenization, scientific accuracy, authorship and the diminishing role of human judgment.',
            zh: '本章考察生成式人工智能如何重塑短视频科学传播的生产生态，聚焦技术赋能与人的创作能动性之间的张力。人工智能工具虽降低了生产门槛、提升了效率并拓展了创作可能，却也引发了对内容同质化、科学准确性、著作归属以及人的判断力被削弱等问题的担忧。',
          },
          {
            en: 'The chapter explores how its integration reshapes creative workflows, platform dynamics and the relationship between human creators and intelligent systems. It asks a central question: as scientific content becomes increasingly co-produced by humans and AI, how can creators retain control over knowledge selection, narrative interpretation and scientific accountability? Ultimately, it argues for a human-centred approach to AI-assisted science communication that balances technological innovation with creative autonomy, epistemic responsibility and public trust.',
            zh: '本章探讨人工智能的引入如何重塑创作流程、平台动力，以及人类创作者与智能系统之间的关系。文章提出一个核心问题：当科学内容日益由人与人工智能共同生产时，创作者如何保持对知识选择、叙事阐释与科学责任的掌控？最终，文章主张一种以人为中心的人工智能辅助科学传播路径，在技术创新与创作自主、认知责任及公众信任之间取得平衡。',
          },
        ],
      },
      {
        text: {
          en: 'Co-author, Research Report on Media Convergence and Narrative Innovation in Major Cultural Events (2026). The report was adopted as a policy brief by national-level regulatory authorities, with its findings receiving recognition at the ministerial level.',
          zh: '合著，《重大文化活动中媒体融合与叙事创新研究报告》（2026）。该报告被国家主管部门采纳为政策简报，其研究发现获得部级层面认可。',
        },
        venue: { en: 'Research report adopted as a national policy brief', zh: '被采纳为国家政策简报的研究报告' },
        note: { en: '2026', zh: '2026' },
      },
    ],
  },
  {
    key: 'criticism',
    label: { en: 'Literary & Art Criticism', zh: '文艺批评' },
    count: 12,
    items: [
      {
        text: {
          en: 'Since 2023, published 12 pieces of art criticism in China Art News and other newspapers and media outlets.',
          zh: '自 2023 年起，在《中国美术报》等报刊及媒体平台发表艺术批评 12 篇。',
        },
        venue: { en: 'China Art News and other outlets', zh: '《中国美术报》等报刊与媒体' },
      },
    ],
  },
]

/* ------------------------------------------------------------------ *
 *  Awards — shown on the CV page only. Newest first.
 * ------------------------------------------------------------------ */
export interface Award {
  /** Display date as the author wrote it, e.g. 'Nov. 2026'. */
  date: Bi
  title: Bi
  /** Awarding body / organiser. Omit when none. */
  org?: Bi
  /** Extra context, e.g. selectivity or a competition division. */
  note?: Bi
}

export const AWARDS: Award[] = [
  {
    date: { en: 'Nov. 2026', zh: '2026 年 11 月' },
    title: { en: 'National Scholarship, China', zh: '国家奖学金' },
    org: {
      en: 'Awarded by the Ministry of Education of the People’s Republic of China.',
      zh: '由中华人民共和国教育部颁发。',
    },
    note: {
      en: 'One of only two master’s recipients at the Institute of Arts Studies in 2026. The university-wide award-to-enrolment ratio for master’s students was approximately 2.1%.',
      zh: '2026 年艺术研究院仅有两名硕士研究生获此奖学金，我是其中之一。全校硕士研究生的获奖人数与在校生人数之比约为 2.1%。',
    },
  },
  {
    date: { en: 'Nov. 2025 & Nov. 2026', zh: '2025 & 2026 年 11 月' },
    title: {
      en: 'First-Class Postgraduate Scholarship; Outstanding Student',
      zh: '一等学业奖学金；优秀学生',
    },
    org: { en: 'Communication University of China', zh: '中国传媒大学' },
    note: { en: 'Awarded in two consecutive years.', zh: '连续两年获评。' },
  },
  {
    date: { en: 'Sep. 2026', zh: '2026 年 9 月' },
    title: {
      en: 'Third Prize, “Pomegranate Blossoms, Shared Dreams” AIGC Creative Competition',
      zh: '三等奖，“Pomegranate Blossoms, Shared Dreams”（石榴花开 · 同心筑梦）AIGC 创意大赛',
    },
    org: {
      en: 'Digital Economy City Alliance (DEC40) and the International Telecommunication Union (ITU)',
      zh: '数字经济城市联盟（DEC40）· 国际电信联盟（ITU）',
    },
  },
  {
    date: { en: 'May 2026', zh: '2026 年 5 月' },
    title: {
      en: 'Third Prize, Inaugural AI Agent Hackathon (Qingkesong)',
      zh: '三等奖，首届 AI Agent 黑客松（青客松）',
    },
  },
  {
    date: { en: 'May 2026', zh: '2026 年 5 月' },
    title: {
      en: 'Third Prize, “Breaking Boundaries, Fostering Innovation” Vibe Coding Science and Engineering Exhibition',
      zh: '三等奖，“破界 · 创新”Vibe Coding 理工展',
    },
    org: { en: 'Communication University of China', zh: '中国传媒大学' },
  },
  {
    date: { en: 'Oct. 2024', zh: '2024 年 10 月' },
    title: {
      en: 'Second Prize for Conference Paper, Sixth Annual Meeting of the Art History Committee and Symposium on “Global Perspectives and Local Expressions in Chinese Art History”',
      zh: '会议论文二等奖，中国艺术学理论学会艺术史专业委员会第六届年会暨“中国艺术史的全球性视野与在地性表达”学术研讨会',
    },
    org: { en: 'Chinese Society for Art Theory', zh: '中国艺术学理论学会' },
  },
  {
    date: { en: 'Aug. 2023 & Aug. 2024', zh: '2023 & 2024 年 8 月' },
    title: {
      en: 'Second Prize, China Creative Competition and National Digital Art and Design Competition',
      zh: '二等奖，中国创意设计大赛 · 全国数字艺术设计大赛',
    },
    note: { en: 'Awarded in two consecutive years.', zh: '连续两年获评。' },
  },
  {
    date: { en: 'Jul. 2024', zh: '2024 年 7 月' },
    title: { en: 'Outstanding Graduate of Shandong Province', zh: '山东省优秀毕业生' },
  },
  {
    date: { en: 'May 2024', zh: '2024 年 5 月' },
    title: { en: 'Outstanding Undergraduate Thesis', zh: '优秀本科毕业论文' },
    note: {
      en: 'Top 2%; awarded to only two students in the programme.',
      zh: '前 2%；全专业仅两名学生获评。',
    },
  },
  {
    date: { en: 'Jul. 2023', zh: '2023 年 7 月' },
    title: { en: 'Selected for Exhibition, Kepu Cup National Photography Exhibition', zh: '入选，科蕾杯全国摄影展' },
  },
  {
    date: { en: 'Jul. 2023', zh: '2023 年 7 月' },
    title: { en: 'Bronze Award, China–UK International Creative Competition', zh: '铜奖，中英国际创意大赛' },
  },
  {
    date: { en: 'Jul. 2023', zh: '2023 年 7 月' },
    title: {
      en: 'Third Prize, Second College Student Sustainable Design Competition',
      zh: '三等奖，第二届大学生可持续设计大赛',
    },
  },
  {
    date: { en: 'May 2023', zh: '2023 年 5 月' },
    title: {
      en: 'First Prize, Long-Form Review; Third Prize, Short-Form Review',
      zh: '长评一等奖；短评三等奖',
    },
    org: {
      en: 'Shandong Taishan University Student Film Criticism Competition, Undergraduate Division',
      zh: '山东泰山大学生影评大赛 · 本科生组',
    },
  },
  {
    date: { en: 'Aug. 2022', zh: '2022 年 8 月' },
    title: {
      en: 'Provincial Excellence Award, National College Student Advertising Art Competition',
      zh: '省级优秀奖，全国大学生广告艺术大赛',
    },
  },
  {
    date: { en: 'Apr. 2022', zh: '2022 年 4 月' },
    title: {
      en: 'Bronze Award, Sixth International Environmental and Public Interest Design Competition',
      zh: '铜奖，第六届国际环保公益设计大赛',
    },
  },
  {
    date: { en: 'Jan. 2022', zh: '2022 年 1 月' },
    title: {
      en: 'Outstanding Video Production Team, “Rural Outreach Through the Lens”',
      zh: '“镜头中的三下乡”优秀视频制作团队',
    },
    org: {
      en: 'Central Committee of the Communist Youth League of China',
      zh: '共青团中央',
    },
  },
]
