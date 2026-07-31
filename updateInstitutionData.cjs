const fs = require('fs');
let content = fs.readFileSync('src/data/mockData.js', 'utf8');

const institutions = ['Christ University - Bangalore', 'Christ University - Delhi NCR', 'Christ University - Pune'];

// Add institution to students
let studentIndex = 0;
content = content.replace(/department: '([^']+)',/g, (match, p1) => {
  const inst = institutions[studentIndex % 3];
  studentIndex++;
  return `department: '${p1}', institution: '${inst}',`;
});

// Add institution to mentors
let mentorIndex = 0;
content = content.replace(/dept: '([^']+)',/g, (match, p1) => {
  // To ensure every combination has a mentor, we'll try to rotate more evenly.
  const inst = institutions[mentorIndex % 3];
  mentorIndex++;
  return `dept: '${p1}', institution: '${inst}',`;
});

fs.writeFileSync('src/data/mockData.js', content);
console.log('Updated mockData.js successfully with institution field.');
