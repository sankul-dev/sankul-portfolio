# Sankul Dwivedi: portfolio

My story from school to an M.Tech in AI and Data Science, told by one set of dots that rearranges itself for every chapter.

```bash
npm install
npm run dev      # local site, with notes on what each chapter still needs
npm test         # checks the CellSort grading rules
npm run build    # production files in dist/
```

- `src/content.js`: all the text and links about me
- `src/dots.js`: the animated pictures
- `src/main.jsx` and `src/style.css`: page layout and chapter colours
- `src/grade.js`: the battery grading rules used by the interactive demo

Built with React and Vite. The animation is plain canvas and respects the reduced-motion setting.
