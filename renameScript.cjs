const fs = require('fs');
const path = require('path');

const directory = 'src';

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  // App Name Replacements
  content = content.replace(/CHRIST\s*UNIVERSITY/g, 'MentEzy');
  content = content.replace(/CHRIST/g, 'MentEzy');
  content = content.replace(/Christ University/g, 'Tech University');
  content = content.replace(/christuniversity/g, 'techuniversity');
  
  // Specific campus replacements if they were "Christ University - Bangalore", etc
  // We already did 'Christ University' -> 'Tech University', so we have 'Tech University - Bangalore', let's change to North Campus
  content = content.replace(/Tech University - Bangalore/g, 'Tech University - North Campus');
  content = content.replace(/Tech University - Delhi NCR/g, 'Tech University - South Campus');
  content = content.replace(/Tech University - Pune/g, 'Tech University - East Campus');
  content = content.replace(/CU-BLR/g, 'TU-NRH');
  content = content.replace(/CU-DEL/g, 'TU-STH');
  content = content.replace(/CU-PNQ/g, 'TU-EST');
  
  // "MentEzy Deemed to be University" -> "MentEzy" (to catch any weird replacements)
  content = content.replace(/MentEzy\s*Deemed to be University/g, 'MentEzy');

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content);
    console.log('Updated:', filePath);
  }
}

function traverseDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      traverseDir(fullPath);
    } else if (fullPath.endsWith('.js') || fullPath.endsWith('.jsx')) {
      replaceInFile(fullPath);
    }
  }
}

traverseDir(directory);
console.log('Done replacing strings.');
