// scripts/extract-pdf-content.js
// Simple PDF extraction script using pdf-parse. Generates public/content.json.
const fs = require('fs');
const path = require('path');
const pdf = require('pdf-parse');

const pdfPath = path.resolve(__dirname, '..', '..', 'Website_EN.pdf');
const outputPath = path.resolve(__dirname, '..', 'public', 'content.json');

// Placeholder mapping – adjust headings as needed.
function mapContent(text) {
    // Very naive split by double newlines to simulate sections.
    const sections = text.split(/\n\n+/);
    const content = {};
    // Example: first section -> home, second -> ai overview, etc.
    // In a real implementation, you'd parse headings.
    content.home = { title: sections[0] || 'Home', body: sections[1] || '' };
    content.ai = {
        overview: { title: sections[2] || 'AI Overview', body: sections[3] || '' },
        reportCreation: {
            title: sections[4] || 'AI Report Creation',
            body: sections[5] || '',
            tabs: ['Workflow', 'Benefits', 'FAQ']
        },
        staffingPlanning: {
            title: sections[6] || 'AI Staffing & Planning',
            body: sections[7] || '',
            tabs: ['Features', 'Process', 'FAQ']
        }
    };
    content.platform = { title: sections[8] || 'Platform', body: sections[9] || '' };
    content.security = { title: sections[10] || 'Security', body: sections[11] || '' };
    content.about = { title: sections[12] || 'About', body: sections[13] || '' };
    content.contact = { title: sections[14] || 'Contact', body: sections[15] || '' };
    content.legal = { imprint: sections[16] || '', privacy: sections[17] || '' };
    return content;
}

fs.readFile(pdfPath, (err, data) => {
    if (err) {
        console.error('Failed to read PDF:', err);
        process.exit(1);
    }
    pdf(data).then(function (data) {
        const json = mapContent(data.text);
        fs.mkdirSync(path.dirname(outputPath), { recursive: true });
        fs.writeFileSync(outputPath, JSON.stringify(json, null, 2), 'utf-8');
        console.log('Content JSON generated at', outputPath);
    }).catch(err => {
        console.error('PDF parse error:', err);
        process.exit(1);
    });
});
