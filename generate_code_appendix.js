const fs = require('fs');
const path = require('path');

const dirs = [
  'Server/models',
  'Server/controllers',
  'src/pages'
];

let markdown = '\n### SOURCE CODE APPENDIX\n\nThe following section contains the full source code for the core backend models, controllers, and frontend pages of the StudyNotion application.\n\n';

dirs.forEach(dir => {
  const dirPath = path.join(__dirname, dir);
  if (!fs.existsSync(dirPath)) return;
  
  const files = fs.readdirSync(dirPath);
  files.forEach(file => {
    const filePath = path.join(dirPath, file);
    if (fs.statSync(filePath).isFile()) {
      const content = fs.readFileSync(filePath, 'utf-8');
      markdown += `#### ${dir}/${file}\n`;
      const ext = path.extname(file) === '.jsx' ? 'jsx' : 'javascript';
      markdown += '```' + ext + '\n';
      markdown += content;
      markdown += '\n```\n\n---\n\n';
    }
  });
});

const reportPath = path.join(__dirname, 'StudyNotion_Project_Report.md');
let report = fs.readFileSync(reportPath, 'utf-8');
report = report.replace('<div align="center">\n<b>*** END OF REPORT ***</b>\n</div>', '');
report += markdown;
report += '<div align="center">\n<b>*** END OF REPORT ***</b>\n</div>\n';

fs.writeFileSync(reportPath, report);
console.log('Successfully appended all code files to the report.');
