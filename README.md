# DAMIEN. — Personal NFC digital identity

Live website: https://damienniyonshuti.github.io/damien-connect/

This is a static, mobile-first personal digital contact card. GitHub Pages publishes directly from the root of the main branch. No build, dependencies, server, API keys, or backend are required.

- `index.html`: profile and links
- `style.css`: responsive design
- `app.js`: contact exchange and sharing
- `profile.js`: contact configuration, for reference
- `damien-niyonshuti.vcf`: vCard 3.0 with contact information, profile image, and social links
- `damien-forbes.png`: portrait supplied from Damien's Forbes profile

When editing public contact details, keep the HTML links, profile configuration, and vCard synchronized. The website and repository intentionally contain public contact data. The contact-exchange form creates a visitor vCard locally and does not collect or store information.

The NFC tag uses the live website URL. Changes committed to main can be deployed by GitHub Pages without reprogramming the tag. Test native contact import on both iPhone and Android.
