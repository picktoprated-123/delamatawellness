const fs = require('fs');
let data = JSON.parse(fs.readFileSync('content.json', 'utf-8'));
data.pages.home.hero.image = '/laptop-dog.jpg';
data.pages.evaluations.hero.image = '/desk-sign.jpg';
data.pages.therapy.hero.image = '/portrait-1.jpg';
data.pages.therapy.approach.image = '/portrait-2.jpg';
data.pages.coaching.hero.image = '/beige-blazer.jpg';
data.global.brandName = 'Delamata Wellness';

// Add the living room image to somewhere, maybe trust bar or a new feature section?
// Or we can just leave it available for the user to select.
fs.writeFileSync('content.json', JSON.stringify(data, null, 2));
