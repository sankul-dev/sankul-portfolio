// Everything the site says lives here.
// `missing` lists what a chapter still needs. It shows as a note while running
// `npm run dev` (or with ?draft in the address) and never to ordinary visitors.
// A chapter with no `body` is left out of the public site.

export const person = {
  name: 'Sankul Dwivedi',
  email: 'sankul.m.tech.2028@gmail.com',
  github: 'https://github.com/sankul-dev',
  linkedin: 'https://www.linkedin.com/in/sankul2028',
};

export const hero = {
  title: 'I’m Sankul Dwivedi. I build software that turns readings into decisions.',
  body: 'I’ve published an AI model that is right on 95% of its test reviews, turned a college idea into a sports booking platform, and guided around 1,000 learners. I’m now doing my M.Tech in AI and Data Science in Pune, and I’m ready for a full-time role.',
};

export const chapters = [
  {
    id: 'work',
    nav: 'Work',
    title: 'I’ve worked with code, data and people',
    body: ['I started with two internships while I was still at college. My first full-time job put me between technology and the people trying to learn it.'],
    jobs: [
      {
        group: 'Job',
        place: 'PHN Technology',
        role: 'June 2025 to August 2026',
        did: 'Guided around 1,000 learners on what to learn next, and put together three courses for people upskilling in tech. I worked on dashboards and the learning portal too, and built up my own SQL along the way.',
      },
      {
        group: 'Internships',
        place: 'Ovaa Technologies',
        role: 'Frontend Development Intern',
        when: 'March to May 2024',
        did: 'Built the React front end of a website for a breeders association.',
      },
      {
        place: 'SKF India',
        role: 'Data Analyst Intern',
        when: 'January to March 2024',
        did: 'Built dashboards in Power BI and Grafana, and worked on a website for the quality management system.',
      },
    ],
  },
  {
    id: 'mtech',
    nav: 'M.Tech',
    title: 'Why I went back for AI and Data Science',
    body: [
      'At PHN I was helping other people grow in tech, and I wanted to go further in it myself. I already had the computer science degree. AI and Data Science is where I can build things that matter and keep learning as the field moves.',
      'I’m now in the two-year, full-time M.Tech at G H Raisoni International Skill Tech University, Pune. Alongside it I’m working through 11 courses with Tutedude, and SQL is already done.',
      'My first semester produced two projects. CellSort AI, for Advances in AI, was guided by Dr Priyanka Singh and grades used battery cells. The other, for Prompt Engineering, reads a product review and tells you whether it is positive or negative.',
      'What CellSort taught me is that a model is only as good as how closely its training data matches the real world.',
    ],
  },
  {
    id: 'college',
    nav: 'College',
    title: 'Four floors, two tables and one good idea',
    body: [
      'I did my B.E. in Computer Science and Engineering at Indira College of Engineering and Management, Pune, under SPPU.',
      'Our classroom was on the fourth floor. The table tennis tables were at the bottom, there were only two, and there was no lift. You could walk all the way down just to find them taken. So in second year we built an Android app that told you whether a table was free.',
      'Then we asked why it should stop at table tennis. Seeing what Playo does made me more curious, and by final year the idea had become Catch Your Table, a booking platform for sports venues.',
    ],
    jobs: [
      {
        place: 'General Secretary',
        role: 'Final year, all departments',
        did: 'Headed the student council for the whole college, from computer to mechanical to civil. Before that I was debate coordinator in third year and president of FESA, the first-year association.',
      },
      {
        place: 'Basketball captain',
        role: 'First year to fourth year',
        did: 'Led the college team to wins three years in a row against other departments, and played in SPPU inter-university competitions.',
      },
      {
        place: 'Also along the way',
        role: 'First and second year',
        did: 'Built a voice assistant that ran on the laptop itself, and completed a full stack development course from PICT.',
      },
    ],
  },
  {
    id: 'school',
    nav: 'School',
    title: 'It started at school, with my hand always up',
    body: [
      'I started school in Lucknow, Uttar Pradesh, on the ICSE board. After third standard I moved to Pune, where I studied in CBSE schools through to twelfth, choosing physics, chemistry and maths for the last two years.',
      'I was class monitor and prefect at the same time, so I often wore two badges at once. From eighth to tenth I led the assembly for the whole school, from first standard to tenth. I gave speeches on that stage too.',
    ],
    jobs: [
      {
        place: 'Captain, basketball and football',
        role: 'National-level basketball from ninth standard',
        did: 'Third place in both sports at the Sakal Schoolympics, third in netball at zonals, and matches at district and CBSE cluster level.',
      },
    ],
  },
];

export const projects = [
  {
    name: 'Catch Your Table',
    what: 'A booking platform for courts, turfs and nets. Players see live availability and pay online, owners run their venues, and the database itself refuses a double booking. The Android app does it from your phone: find a venue, hold a slot, pay, and get a QR code for your booking.',
    made: 'React, TypeScript, Express, PostgreSQL, React Native with Expo',
    links: [['Open the site', 'https://catch-your-table.vercel.app'], ['Get the Android app', 'https://github.com/sankul-dev/catch-your-table/releases/tag/app-latest'], ['Read the code', 'https://github.com/sankul-dev/catch-your-table']],
  },
  {
    name: 'Study Roadmap',
    what: 'This grew out of guiding learners at PHN. Pick a goal and it gives you a week-by-week plan to become a data analyst, machine learning engineer or generative AI developer, with free sources and a reason for every topic. AI fits the plan to you, and you can tick off progress and plan again.',
    made: 'Gemini API, Docker, Azure Container Apps',
    links: [['Make a study plan', 'https://study-roadmap.happygrass-e84a29d7.austriaeast.azurecontainerapps.io']],
  },
  {
    name: 'Amazon review sentiment',
    what: 'Reads a product review and says whether it is positive or negative, and was right on 95% of 5,000 test reviews. The DistilBERT model is small enough to run inside your browser, with no server behind it.',
    made: 'Python, DistilBERT, ONNX',
    links: [['Try it', 'https://sankul-dev.github.io/amazon-reviews-sentiment/'], ['Read the code', 'https://github.com/sankul-dev/amazon-reviews-sentiment']],
  },
  {
    name: 'Order Support Lab',
    what: 'A working order system with switches that break it on purpose, so I can practise finding, fixing and writing up real incidents.',
    made: 'Spring Boot, React, PostgreSQL, Prometheus, Grafana',
    links: [['Read the code', 'https://github.com/sankul-dev/order-support-lab']],
  },
  {
    name: 'School analytics dashboard',
    what: 'Money, staffing and capacity for more than 35 schools, with a box where you can write your own SQL against the data.',
    made: 'SQL, JavaScript, Chart.js',
    links: [['Read the code', 'https://github.com/sankul-dev/SQL-DB-Dashboard']],
  },
];
