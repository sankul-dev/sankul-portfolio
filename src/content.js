// Everything the site says lives here.
// `missing` lists what a chapter still needs. It shows as a note while running
// `npm run dev` (or with ?draft in the address) and never to ordinary visitors.
// A chapter with no `body` is left out of the public site.

export const person = {
  name: 'Sankul Dwivedi',
  email: 'sankuldwivedi08@gmail.com',
  github: 'https://github.com/sankul-dev',
  linkedin: 'https://www.linkedin.com/in/sankul-dwivedi/',
};

export const hero = {
  title: 'I’m Sankul Dwivedi. I build software that turns readings into decisions.',
  body: 'I’m studying for an M.Tech in AI and Data Science in Pune. This is how I got here, told with one set of dots that keeps rearranging itself.',
};

export const chapters = [
  {
    id: 'school',
    nav: 'School',
    title: 'School came first',
    body: [],
    missing: 'school name and town, years, favourite subjects, first computer, a teacher or moment that mattered, sports or awards',
  },
  {
    id: 'college',
    nav: 'College',
    title: 'Computer engineering, and learning by building',
    body: [
      'I did my bachelor’s in computer science and engineering in Pune, and built things alongside it.',
      'One was a voice assistant in Python, where I worked on speech recognition and responses and presented the project. Another was an Android app that let table tennis players check whether a table was free before walking over.',
      'I have since taken the same kind of problem much further with Catch Your Table, a full booking platform for sports venues.',
    ],
    missing: 'college name, years, final-year project, clubs, results you want shown',
  },
  {
    id: 'work',
    nav: 'Work',
    title: 'Two internships, one after the other',
    body: ['One was about building an interface people could use. The other was about making a manufacturer’s data easy to read.'],
    jobs: [
      {
        place: 'SKF India',
        role: 'Data Analyst Intern',
        when: 'January to March 2024',
        did: 'Built dashboards in Power BI and Grafana, and worked on a website for the quality management system.',
      },
      {
        place: 'OVVA Technologies',
        role: 'Software Engineer Intern',
        when: 'December 2023 to February 2024',
        did: 'Built the React front end of a website for a breeders association.',
      },
    ],
    missing: 'everything after March 2024 (including the battery recycling work), and one result you are proud of from each job',
  },
  {
    id: 'mtech',
    nav: 'M.Tech',
    title: 'Going back to study AI and Data Science',
    body: [
      'I’m now doing my M.Tech in AI and Data Science at G H Raisoni International Skill Tech University, Pune.',
      'In my first semester I took on a problem I had already seen up close on the business side of battery recycling: nobody can quickly tell which used cells still have life in them. That became CellSort AI, my mini project for Advances in AI, guided by Dr Priyanka Singh.',
      'What it taught me is that a model is only as good as how closely its training data matches the real world.',
    ],
    missing: 'why you chose this subject in your own words, start year, what you want to do after it',
  },
];

export const projects = [
  {
    name: 'Catch Your Table',
    what: 'A booking platform for courts, turfs and nets. Players see live availability and pay online, owners run their venues, and the database itself refuses a double booking.',
    made: 'React, TypeScript, Express, PostgreSQL, Expo',
    links: [['Open the site', 'https://catch-your-table.vercel.app'], ['Read the code', 'https://github.com/sankul-dev/catch-your-table']],
  },
  {
    name: 'Amazon review sentiment',
    what: 'Reads a product review and says whether it is positive or negative. The DistilBERT model is small enough to run inside your browser, with no server behind it.',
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
