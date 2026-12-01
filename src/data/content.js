// All site copy lives here, in both languages, so the layout stays language-agnostic.
// NOTE: the contact address below is a placeholder — replace it with YASIN's real address.

export const content = {
  en: {
    nav: {
      links: [
        { label: 'Home', href: '#home' },
        { label: 'About', href: '#about' },
        { label: 'Ecosystem', href: '#ecosystem' },
        { label: 'Solutions', href: '#solutions' },
        { label: 'Projects', href: '#projects' },
        { label: 'Contact', href: '#contact' },
      ],
      cta: "Let's Talk",
      menu: 'Menu',
      close: 'Close',
    },
    hero: {
      eyebrow: 'Business • Technology • Industry',
      title: ['Building', "What's Next."],
      desc: 'Connecting industrial capabilities, innovative technologies, and investment opportunities to create the next generation of business solutions.',
      primary: 'Explore YASIN',
      secondary: 'Discover Our Ecosystem',
      caption: 'An integrated business ecosystem',
    },
    strip: {
      label: 'Ecosystem',
      items: ['Industry', 'Technology', 'Investment', 'Engineering', 'Innovation', 'Development'],
    },
    about: {
      label: 'About YASIN',
      statement:
        'YASIN is a business ecosystem where industry, technology, and capital are connected inside one coherent structure.',
      body: 'We operate across four connected domains — industrial technology, investment and project development, software, and business development. Each domain strengthens the others, so a single partnership can draw on engineering capability, digital infrastructure, and long-term investment thinking at the same time.',
      items: [
        { term: 'Operating model', value: 'Integrated ecosystem' },
        { term: 'Focus', value: 'Industry · Technology · Investment' },
        { term: 'Approach', value: 'Long-term partnership' },
        { term: 'Scope', value: 'Industrial and digital projects' },
      ],
    },
    ecosystem: {
      label: 'Our Ecosystem',
      title: ['One Ecosystem.', 'Multiple Possibilities.'],
      desc: 'YASIN connects industry, investment, technology, and business development through an integrated approach to creating value.',
      explore: 'Explore',
      cards: [
        {
          id: 'industrial',
          tag: 'Industry',
          title: 'Industrial Solutions',
          desc: 'CNC machinery, industrial equipment, engineering, and manufacturing technologies.',
          image: '/images/industrial.jpg',
        },
        {
          id: 'investment',
          tag: 'Investment',
          title: 'Investment & Development',
          desc: 'Industrial project financing, investment opportunities, and project development.',
          image: '/images/investment.jpg',
        },
        {
          id: 'software',
          tag: 'Technology',
          title: 'Software & Technology',
          desc: 'Digital products, enterprise software, automation, and custom technology solutions.',
          image: '/images/software.jpg',
        },
        {
          id: 'business',
          tag: 'Development',
          title: 'Business & Innovation',
          desc: 'Strategic partnerships, commercial development, and new business opportunities.',
          image: '/images/partnership.jpg',
        },
      ],
    },
    capabilities: {
      label: 'Our Capabilities',
      title: ['Built Around Capabilities.', 'Driven By Results.'],
      desc: 'Our approach combines technical knowledge, industrial capability, and strategic thinking to turn opportunities into meaningful outcomes.',
      asideTitle: 'Four domains, one structure',
      asideBody:
        'Capabilities are shared across the ecosystem, so each project benefits from industrial, digital, and commercial perspectives at once.',
      items: [
        {
          title: 'Industrial Capability',
          desc: 'Machine knowledge, production engineering, and the integration of industrial equipment.',
        },
        {
          title: 'Technology Development',
          desc: 'Software products, enterprise platforms, and automation built around real operations.',
        },
        {
          title: 'Project Execution',
          desc: 'From definition and planning through commissioning and day-to-day operation.',
        },
        {
          title: 'Strategic Partnership',
          desc: 'Bringing capital, industry, and technology together in durable collaborations.',
        },
      ],
    },
    solutions: {
      label: 'Solutions & Services',
      title: ['Solutions Designed', 'For Real-World Challenges.'],
      desc: 'Focused capabilities rather than a long list of services — each one built to work alongside the others.',
      items: [
        {
          icon: 'gear',
          title: 'Industrial Engineering',
          desc: 'Machinery selection, production engineering, and shop-floor layout designed around output.',
        },
        {
          icon: 'layers',
          title: 'Automation & Integration',
          desc: 'Connecting machines, control systems, and data into one continuous production flow.',
        },
        {
          icon: 'code',
          title: 'Enterprise Software',
          desc: 'Custom platforms for operations, logistics, finance, and internal process management.',
        },
        {
          icon: 'browser',
          title: 'Digital Products',
          desc: 'Customer-facing platforms and technology products built for scale and clarity.',
        },
        {
          icon: 'chart',
          title: 'Investment Structuring',
          desc: 'Project definition, feasibility framing, and financing structures for industrial ventures.',
        },
        {
          icon: 'link',
          title: 'Market & Partnership',
          desc: 'Commercial development, market entry, and strategic alliances across regions.',
        },
      ],
    },
    projects: {
      label: 'Selected Projects',
      title: ['Selected Projects.', 'Real Capabilities.'],
      desc: 'Representative areas of work across industrial, digital, and investment-driven projects.',
      note: 'Presented by capability area.',
      link: 'Explore project',
      items: [
        {
          title: 'CNC Production Line Integration',
          category: 'Industry & Automation',
          desc: 'Line layout, machine selection, and the integration of production cells into a continuous workflow.',
          image: '/images/industrial.jpg',
          index: '01',
        },
        {
          title: 'Enterprise Operations Platform',
          category: 'Software & Technology',
          desc: 'A unified platform for operational processes, reporting, and organisational data.',
          image: '/images/software.jpg',
          index: '02',
        },
        {
          title: 'Industrial Project Development',
          category: 'Investment & Development',
          desc: 'Project structuring, phased execution planning, and the alignment of resources around industrial capacity.',
          image: '/images/investment.jpg',
          index: '03',
        },
        {
          title: 'Industrial Facility Programme',
          category: 'Engineering & Delivery',
          desc: 'Facility planning and delivery coordination for manufacturing and assembly operations.',
          image: '/images/hall.jpg',
          index: '04',
        },
      ],
    },
    approach: {
      label: 'Our Approach',
      title: ['From Opportunity', 'To Execution.'],
      desc: 'A disciplined path from first conversation to long-term operation.',
      stages: [
        { n: '01', title: 'Discover', desc: 'Identify opportunities and understand requirements.' },
        { n: '02', title: 'Strategize', desc: 'Develop practical and sustainable approaches.' },
        { n: '03', title: 'Connect', desc: 'Bring together the right capabilities, resources, and partners.' },
        { n: '04', title: 'Execute', desc: 'Turn plans into operational solutions.' },
        { n: '05', title: 'Evolve', desc: 'Continuously improve and create long-term value.' },
      ],
    },
    contact: {
      label: 'Partnership',
      title: ['Have Something', 'In Mind?'],
      desc: "Let's connect ideas, capabilities, and opportunities to build something meaningful.",
      cta: 'Start A Conversation',
      email: 'hello@yasin.example',
      note: 'For partnerships, investment, and industrial enquiries.',
    },
    faq: {
      label: 'FAQ',
      title: ['Your Questions', 'Answered.'],
      desc: 'A short overview of how YASIN works with businesses, investors, and industrial partners.',
      items: [
        {
          q: 'What does YASIN do?',
          a: 'YASIN is a business ecosystem operating across industrial technology, investment and project development, software and digital solutions, and business development. We connect these domains so that a single engagement can draw on industrial, technological, and commercial capability together.',
        },
        {
          q: 'Which industries does YASIN operate in?',
          a: 'Our work is centred on manufacturing and industrial production, engineering, enterprise technology, and industrial investment and development. Projects are usually at the intersection of these areas rather than inside a single sector.',
        },
        {
          q: 'What types of projects does YASIN develop?',
          a: 'Industrial equipment and production projects, automation and systems integration, enterprise software and digital platforms, and investment-led industrial development. Scope ranges from a defined technical engagement to a full project structure.',
        },
        {
          q: 'Does YASIN provide both industrial and technology solutions?',
          a: 'Yes. Industrial and digital capability sit inside the same ecosystem, which is what allows us to design a production line and the software that runs it as one connected solution.',
        },
        {
          q: 'How can businesses collaborate with YASIN?',
          a: 'Collaboration usually begins with a conversation about the opportunity or requirement. From there we define scope, the capabilities involved, and a practical path forward — as a service engagement, a joint project, or a longer-term partnership.',
        },
      ],
    },
    footer: {
      desc: 'A business ecosystem connecting industrial capability, technology, investment, and development.',
      columns: [
        {
          title: 'Navigate',
          links: [
            { label: 'Home', href: '#home' },
            { label: 'About', href: '#about' },
            { label: 'Ecosystem', href: '#ecosystem' },
            { label: 'Approach', href: '#approach' },
          ],
        },
        {
          title: 'Business Areas',
          links: [
            { label: 'Industrial Solutions', href: '#ecosystem' },
            { label: 'Investment & Development', href: '#ecosystem' },
            { label: 'Software & Technology', href: '#ecosystem' },
            { label: 'Business & Innovation', href: '#ecosystem' },
          ],
        },
        {
          title: 'Contact',
          links: [
            { label: 'Solutions', href: '#solutions' },
            { label: 'Projects', href: '#projects' },
            { label: 'FAQ', href: '#faq' },
            { label: 'Start a conversation', href: '#contact' },
          ],
        },
      ],
      social: [
        { label: 'LinkedIn', href: '#' },
        { label: 'Instagram', href: '#' },
        { label: 'X', href: '#' },
      ],
      rights: 'All rights reserved.',
      location: 'International · Industrial & Technology Group',
    },
  },

  fa: {
    nav: {
      links: [
        { label: 'خانه', href: '#home' },
        { label: 'درباره', href: '#about' },
        { label: 'اکوسیستم', href: '#ecosystem' },
        { label: 'راهکارها', href: '#solutions' },
        { label: 'پروژه‌ها', href: '#projects' },
        { label: 'تماس', href: '#contact' },
      ],
      cta: 'گفت‌وگو کنیم',
      menu: 'منو',
      close: 'بستن',
    },
    hero: {
      eyebrow: 'کسب‌وکار • فناوری • صنعت',
      title: ['آینده را', 'می‌سازیم.'],
      desc: 'پیوند توانمندی‌های صنعتی، فناوری‌های نوین و فرصت‌های سرمایه‌گذاری برای خلق نسل تازه‌ای از راهکارهای کسب‌وکار.',
      primary: 'کشف یاسین',
      secondary: 'اکوسیستم ما',
      caption: 'یک اکوسیستم یکپارچه‌ی کسب‌وکار',
    },
    strip: {
      label: 'اکوسیستم',
      items: ['صنعت', 'فناوری', 'سرمایه‌گذاری', 'مهندسی', 'نوآوری', 'توسعه'],
    },
    about: {
      label: 'درباره‌ی یاسین',
      statement:
        'یاسین یک اکوسیستم کسب‌وکار است؛ جایی که صنعت، فناوری و سرمایه در یک ساختار منسجم به یکدیگر متصل می‌شوند.',
      body: 'ما در چهار حوزه‌ی به‌هم‌پیوسته فعالیت می‌کنیم: فناوری صنعتی، سرمایه‌گذاری و توسعه‌ی پروژه، نرم‌افزار و توسعه‌ی کسب‌وکار. هر حوزه دیگری را تقویت می‌کند؛ بنابراین یک همکاری واحد می‌تواند هم‌زمان از توان مهندسی، زیرساخت دیجیتال و تفکر سرمایه‌گذاری بلندمدت بهره ببرد.',
      items: [
        { term: 'مدل فعالیت', value: 'اکوسیستم یکپارچه' },
        { term: 'تمرکز', value: 'صنعت · فناوری · سرمایه‌گذاری' },
        { term: 'رویکرد', value: 'همکاری بلندمدت' },
        { term: 'دامنه‌ی فعالیت', value: 'پروژه‌های صنعتی و دیجیتال' },
      ],
    },
    ecosystem: {
      label: 'اکوسیستم ما',
      title: ['یک اکوسیستم.', 'امکان‌های متعدد.'],
      desc: 'یاسین صنعت، سرمایه‌گذاری، فناوری و توسعه‌ی کسب‌وکار را در رویکردی یکپارچه برای خلق ارزش به هم متصل می‌کند.',
      explore: 'مشاهده',
      cards: [
        {
          id: 'industrial',
          tag: 'صنعت',
          title: 'راهکارهای صنعتی',
          desc: 'ماشین‌آلات CNC، تجهیزات صنعتی، مهندسی و فناوری‌های تولید.',
          image: '/images/industrial.jpg',
        },
        {
          id: 'investment',
          tag: 'سرمایه‌گذاری',
          title: 'سرمایه‌گذاری و توسعه',
          desc: 'تأمین مالی پروژه‌های صنعتی، فرصت‌های سرمایه‌گذاری و توسعه‌ی پروژه.',
          image: '/images/investment.jpg',
        },
        {
          id: 'software',
          tag: 'فناوری',
          title: 'نرم‌افزار و فناوری',
          desc: 'محصولات دیجیتال، نرم‌افزار سازمانی، اتوماسیون و راهکارهای سفارشی.',
          image: '/images/software.jpg',
        },
        {
          id: 'business',
          tag: 'توسعه',
          title: 'کسب‌وکار و نوآوری',
          desc: 'شراکت‌های راهبردی، توسعه‌ی تجاری و فرصت‌های تازه‌ی کسب‌وکار.',
          image: '/images/partnership.jpg',
        },
      ],
    },
    capabilities: {
      label: 'توانمندی‌های ما',
      title: ['ساخته‌شده بر پایه‌ی توانمندی.', 'هدایت‌شده با نتیجه.'],
      desc: 'رویکرد ما تلفیقی از دانش فنی، توان صنعتی و تفکر راهبردی است تا فرصت‌ها به نتایج ملموس تبدیل شوند.',
      asideTitle: 'چهار حوزه، یک ساختار',
      asideBody:
        'توانمندی‌ها در سراسر اکوسیستم مشترک‌اند؛ بنابراین هر پروژه هم‌زمان از نگاه صنعتی، دیجیتال و تجاری بهره می‌برد.',
      items: [
        {
          title: 'توانمندی صنعتی',
          desc: 'دانش ماشین‌آلات، مهندسی تولید و یکپارچه‌سازی تجهیزات صنعتی.',
        },
        {
          title: 'توسعه‌ی فناوری',
          desc: 'محصولات نرم‌افزاری، پلتفرم‌های سازمانی و اتوماسیون متناسب با عملیات واقعی.',
        },
        {
          title: 'اجرای پروژه',
          desc: 'از تعریف و برنامه‌ریزی تا راه‌اندازی و بهره‌برداری روزمره.',
        },
        {
          title: 'شراکت راهبردی',
          desc: 'اتصال سرمایه، صنعت و فناوری در قالب همکاری‌های پایدار.',
        },
      ],
    },
    solutions: {
      label: 'راهکارها و خدمات',
      title: ['راهکارهایی برای', 'مسائل واقعی.'],
      desc: 'توانمندی‌های متمرکز به‌جای فهرستی بلند از خدمات؛ هر یک در کنار دیگری کار می‌کند.',
      items: [
        {
          icon: 'gear',
          title: 'مهندسی صنعتی',
          desc: 'انتخاب ماشین‌آلات، مهندسی تولید و چیدمان کارگاه بر اساس بازدهی.',
        },
        {
          icon: 'layers',
          title: 'اتوماسیون و یکپارچه‌سازی',
          desc: 'اتصال ماشین‌ها، سیستم‌های کنترل و داده‌ها در یک جریان تولید پیوسته.',
        },
        {
          icon: 'code',
          title: 'نرم‌افزار سازمانی',
          desc: 'پلتفرم‌های اختصاصی برای عملیات، لجستیک، مالی و مدیریت فرآیندهای داخلی.',
        },
        {
          icon: 'browser',
          title: 'محصولات دیجیتال',
          desc: 'پلتفرم‌های مشتری‌محور و محصولات فناورانه با نگاه به مقیاس‌پذیری.',
        },
        {
          icon: 'chart',
          title: 'ساختاردهی سرمایه‌گذاری',
          desc: 'تعریف پروژه، ارزیابی امکان‌سنجی و ساختار تأمین مالی طرح‌های صنعتی.',
        },
        {
          icon: 'link',
          title: 'بازار و شراکت',
          desc: 'توسعه‌ی تجاری، ورود به بازار و اتحادهای راهبردی در منطقه.',
        },
      ],
    },
    projects: {
      label: 'پروژه‌های منتخب',
      title: ['پروژه‌های منتخب.', 'توانمندی‌های واقعی.'],
      desc: 'نمونه‌هایی از حوزه‌های فعالیت در پروژه‌های صنعتی، دیجیتال و سرمایه‌گذاری.',
      note: 'بر اساس حوزه‌ی توانمندی.',
      link: 'مشاهده‌ی پروژه',
      items: [
        {
          title: 'یکپارچه‌سازی خط تولید CNC',
          category: 'صنعت و اتوماسیون',
          desc: 'طراحی چیدمان خط، انتخاب ماشین‌آلات و یکپارچه‌سازی سلول‌های تولید در یک جریان کاری پیوسته.',
          image: '/images/industrial.jpg',
          index: '01',
        },
        {
          title: 'پلتفرم عملیات سازمانی',
          category: 'نرم‌افزار و فناوری',
          desc: 'یک پلتفرم یکپارچه برای فرآیندهای عملیاتی، گزارش‌گیری و داده‌های سازمانی.',
          image: '/images/software.jpg',
          index: '02',
        },
        {
          title: 'توسعه‌ی پروژه‌ی صنعتی',
          category: 'سرمایه‌گذاری و توسعه',
          desc: 'ساختاردهی پروژه، برنامه‌ریزی اجرای مرحله‌ای و هم‌راستاسازی منابع با ظرفیت صنعتی.',
          image: '/images/investment.jpg',
          index: '03',
        },
        {
          title: 'برنامه‌ی تأسیسات صنعتی',
          category: 'مهندسی و تحویل',
          desc: 'برنامه‌ریزی فضا و هماهنگی تحویل برای عملیات تولید و مونتاژ.',
          image: '/images/hall.jpg',
          index: '04',
        },
      ],
    },
    approach: {
      label: 'رویکرد ما',
      title: ['از فرصت', 'تا اجرا.'],
      desc: 'مسیری منظم از نخستین گفت‌وگو تا بهره‌برداری بلندمدت.',
      stages: [
        { n: '۰۱', title: 'کشف', desc: 'شناسایی فرصت‌ها و درک دقیق نیازها.' },
        { n: '۰۲', title: 'راهبرد', desc: 'تدوین رویکردهای عملی و پایدار.' },
        { n: '۰۳', title: 'اتصال', desc: 'گرد هم آوردن توانمندی‌ها، منابع و شرکای مناسب.' },
        { n: '۰۴', title: 'اجرا', desc: 'تبدیل برنامه‌ها به راهکارهای عملیاتی.' },
        { n: '۰۵', title: 'تکامل', desc: 'بهبود مستمر و خلق ارزش بلندمدت.' },
      ],
    },
    contact: {
      label: 'همکاری',
      title: ['چیزی در ذهن', 'دارید؟'],
      desc: 'بیایید ایده‌ها، توانمندی‌ها و فرصت‌ها را به هم متصل کنیم و چیزی معنادار بسازیم.',
      cta: 'شروع گفت‌وگو',
      email: 'hello@yasin.example',
      note: 'برای همکاری، سرمایه‌گذاری و پرسش‌های صنعتی.',
    },
    faq: {
      label: 'پرسش‌های متداول',
      title: ['پرسش‌های شما،', 'پاسخ داده‌شده.'],
      desc: 'مروری کوتاه بر نحوه‌ی همکاری یاسین با کسب‌وکارها، سرمایه‌گذاران و شرکای صنعتی.',
      items: [
        {
          q: 'یاسین چه کاری انجام می‌دهد؟',
          a: 'یاسین یک اکوسیستم کسب‌وکار است که در حوزه‌های فناوری صنعتی، سرمایه‌گذاری و توسعه‌ی پروژه، نرم‌افزار و راهکارهای دیجیتال، و توسعه‌ی کسب‌وکار فعالیت می‌کند. این حوزه‌ها را به هم متصل می‌کنیم تا یک همکاری واحد هم‌زمان از توان صنعتی، فناورانه و تجاری بهره ببرد.',
        },
        {
          q: 'یاسین در چه صنایعی فعالیت می‌کند؟',
          a: 'تمرکز ما بر تولید و صنعت، مهندسی، فناوری سازمانی و سرمایه‌گذاری و توسعه‌ی صنعتی است. پروژه‌ها معمولاً در نقطه‌ی تلاقی این حوزه‌ها شکل می‌گیرند، نه در یک بخش واحد.',
        },
        {
          q: 'یاسین چه نوع پروژه‌هایی را توسعه می‌دهد؟',
          a: 'پروژه‌های تجهیزات و تولید صنعتی، اتوماسیون و یکپارچه‌سازی سیستم‌ها، نرم‌افزار سازمانی و پلتفرم‌های دیجیتال، و توسعه‌ی صنعتی مبتنی بر سرمایه‌گذاری. دامنه‌ی کار از یک همکاری فنی مشخص تا ساختار کامل یک پروژه متغیر است.',
        },
        {
          q: 'آیا یاسین هم راهکار صنعتی ارائه می‌دهد و هم فناورانه؟',
          a: 'بله. توان صنعتی و دیجیتال در یک اکوسیستم قرار دارند و همین امکان می‌دهد خط تولید و نرم‌افزاری که آن را اداره می‌کند، به‌صورت یک راهکار به‌هم‌پیوسته طراحی شوند.',
        },
        {
          q: 'کسب‌وکارها چگونه می‌توانند با یاسین همکاری کنند؟',
          a: 'همکاری معمولاً با گفت‌وگو درباره‌ی فرصت یا نیاز آغاز می‌شود. سپس دامنه‌ی کار، توانمندی‌های مورد نیاز و مسیر عملی پیش‌رو را تعریف می‌کنیم؛ در قالب یک همکاری خدماتی، یک پروژه‌ی مشترک یا یک شراکت بلندمدت.',
        },
      ],
    },
    footer: {
      desc: 'یک اکوسیستم کسب‌وکار که توان صنعتی، فناوری، سرمایه‌گذاری و توسعه را به هم متصل می‌کند.',
      columns: [
        {
          title: 'مسیرها',
          links: [
            { label: 'خانه', href: '#home' },
            { label: 'درباره', href: '#about' },
            { label: 'اکوسیستم', href: '#ecosystem' },
            { label: 'رویکرد', href: '#approach' },
          ],
        },
        {
          title: 'حوزه‌های فعالیت',
          links: [
            { label: 'راهکارهای صنعتی', href: '#ecosystem' },
            { label: 'سرمایه‌گذاری و توسعه', href: '#ecosystem' },
            { label: 'نرم‌افزار و فناوری', href: '#ecosystem' },
            { label: 'کسب‌وکار و نوآوری', href: '#ecosystem' },
          ],
        },
        {
          title: 'ارتباط',
          links: [
            { label: 'راهکارها', href: '#solutions' },
            { label: 'پروژه‌ها', href: '#projects' },
            { label: 'پرسش‌ها', href: '#faq' },
            { label: 'شروع گفت‌وگو', href: '#contact' },
          ],
        },
      ],
      social: [
        { label: 'لینکدین', href: '#' },
        { label: 'اینستاگرام', href: '#' },
        { label: 'ایکس', href: '#' },
      ],
      rights: 'تمامی حقوق محفوظ است.',
      location: 'بین‌المللی · گروه صنعتی و فناوری',
    },
  },
}
