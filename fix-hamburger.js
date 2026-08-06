const fs = require('fs');
const path = require('path');

const dir = 'c:/Users/Shalani A/Documents/Shalan/Client Projects(August)/Painting & Wall Finishing Contractor';
const files = ['about.html', 'services.html', 'pricing.html', 'contact.html', 'faq.html', 'gallery.html', 'home2.html'];

const target = '<a href="signup.html" class="btn btn-primary ripple">Signup</a></div></div></header>';
const replacement = '<a href="signup.html" class="btn btn-primary ripple">Signup</a><button class="mobile-toggle"><i class="fas fa-bars"></i></button></div></div></header>';

let modifiedCount = 0;

files.forEach(f => {
  const filePath = path.join(dir, f);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    if (content.includes(target)) {
      content = content.replace(target, replacement);
      fs.writeFileSync(filePath, content);
      modifiedCount++;
      console.log(`Modified: ${f}`);
    } else {
      console.log(`Target string not found in: ${f}`);
    }
  }
});

console.log(`Finished modifying ${modifiedCount} files.`);
