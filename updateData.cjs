const fs = require('fs');
let content = fs.readFileSync('src/data/mockData.js', 'utf8');

// 1. Add department to all existing students based on their program
content = content.replace(/program: '([^']+)',/g, (match, p1) => {
  let dept = 'Computer Science';
  if (p1.includes('DS')) dept = 'Data Science';
  else if (p1.includes('BBA') || p1.includes('MBA') || p1.includes('Mgt')) dept = 'Management';
  return `program: '${p1}', department: '${dept}',`;
});

// 2. Add some new mentors for Data Science and Management
const newMentors = `
  { id: 'FAC005', name: 'Dr. Alan Turing', dept: 'Data Science', assigned: 5, max: 20, available: 15 },
  { id: 'FAC006', name: 'Dr. Grace Hopper', dept: 'Data Science', assigned: 3, max: 20, available: 17 },
  { id: 'FAC007', name: 'Prof. Philip Kotler', dept: 'Management', assigned: 8, max: 20, available: 12 },
  { id: 'FAC008', name: 'Dr. Peter Drucker', dept: 'Management', assigned: 4, max: 20, available: 16 },
`;
content = content.replace(/(export const allFacultyMentors = \[[\s\S]*?)(];)/, (match, p1, p2) => {
  return p1 + newMentors + p2;
});

// 3. Add more students for Data Science and Management
const newStudents = `
  { id: 'STU051', name: 'Alice Walker', program: '1MSc DS', department: 'Data Science', mentor: 'Dr. Alan Turing', cgpa: 8.9, attendance: 92.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU052', name: 'Bob Singer', program: '2MSc DS', department: 'Data Science', mentor: 'Dr. Grace Hopper', cgpa: 6.5, attendance: 71.0, riskStatus: 'medium', pendingTasks: 2 },
  { id: 'STU053', name: 'Charlie Day', program: '1BBA A', department: 'Management', mentor: 'Prof. Philip Kotler', cgpa: 7.8, attendance: 85.0, riskStatus: 'low', pendingTasks: 1 },
  { id: 'STU054', name: 'Diana Prince', program: '2MBA B', department: 'Management', mentor: 'Dr. Peter Drucker', cgpa: 9.5, attendance: 99.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU055', name: 'Evan Peters', program: '1MSc DS', department: 'Data Science', mentor: null, cgpa: 5.4, attendance: 60.0, riskStatus: 'high', pendingTasks: 4 },
  { id: 'STU056', name: 'Fiona Gallagher', program: '1BBA B', department: 'Management', mentor: 'Prof. Philip Kotler', cgpa: 8.1, attendance: 88.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU057', name: 'George Lucas', program: '2MBA A', department: 'Management', mentor: null, cgpa: 6.9, attendance: 75.0, riskStatus: 'medium', pendingTasks: 3 },
  { id: 'STU058', name: 'Hannah Montana', program: '2MSc DS', department: 'Data Science', mentor: 'Dr. Alan Turing', cgpa: 9.1, attendance: 95.0, riskStatus: 'low', pendingTasks: 0 },
`;
content = content.replace(/(export const allStudents = \[[\s\S]*?)(];)/, (match, p1, p2) => {
  return p1 + newStudents + p2;
});

// 4. Update reportData to be an object keyed by department
const reportDataMatch = content.match(/export const reportData = \[[\s\S]*?\];/);
if (reportDataMatch) {
  const newReportData = `export const reportData = {
  'Computer Science': [
    { name: 'Jan', value: 40, risk: 24, completed: 35 },
    { name: 'Feb', value: 30, risk: 13, completed: 42 },
    { name: 'Mar', value: 20, risk: 48, completed: 50 },
    { name: 'Apr', value: 27, risk: 39, completed: 65 },
    { name: 'May', value: 18, risk: 22, completed: 78 },
    { name: 'Jun', value: 23, risk: 18, completed: 85 },
  ],
  'Data Science': [
    { name: 'Jan', value: 15, risk: 8, completed: 10 },
    { name: 'Feb', value: 20, risk: 5, completed: 18 },
    { name: 'Mar', value: 12, risk: 15, completed: 25 },
    { name: 'Apr', value: 18, risk: 10, completed: 30 },
    { name: 'May', value: 25, risk: 12, completed: 40 },
    { name: 'Jun', value: 30, risk: 6, completed: 45 },
  ],
  'Management': [
    { name: 'Jan', value: 50, risk: 30, completed: 40 },
    { name: 'Feb', value: 45, risk: 25, completed: 45 },
    { name: 'Mar', value: 55, risk: 20, completed: 50 },
    { name: 'Apr', value: 60, risk: 15, completed: 60 },
    { name: 'May', value: 65, risk: 10, completed: 70 },
    { name: 'Jun', value: 70, risk: 5, completed: 80 },
  ]
};`;
  content = content.replace(reportDataMatch[0], newReportData);
}

fs.writeFileSync('src/data/mockData.js', content);
console.log('Updated mockData.js successfully.');
