const report = require('multiple-cucumber-html-reporter');
const path = require('path');

report.generate({
  jsonDir: path.join(__dirname, '../cypress/reports/cucumber-json'),
  reportPath: path.join(__dirname, '../cypress/reports/cucumber-html'),
  metadata: {
    browser: {
      name: 'chrome',
      version: 'latest',
    },
    device: 'Local Machine',
    platform: {
      name: 'macOS',
    },
  },
  customData: {
    title: 'Saucedemo Cypress Cucumber Test Report',
    data: [
      { label: 'Project', value: 'Saucedemo Cypress Automation' },
      { label: 'Release', value: '1.0.0' },
      { label: 'Execution Start Time', value: new Date().toLocaleString() },
      { label: 'Framework', value: 'Cypress + Cucumber BDD' },
    ],
  },
  pageTitle: 'Saucedemo Cucumber Report',
  reportName: 'Saucedemo Cypress Cucumber Test Report',
  displayDuration: true,
  durationInMS: true,
});

console.log('✅ Cucumber HTML report generated at: cypress/reports/cucumber-html/index.html');
