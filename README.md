# DAMIEN. — Personal NFC contact profile

Buildless static site; the deployment directory is `dist/`.

Edit `dist/profile.js` to supply approved phone, email, WhatsApp and social URLs. These values are public to visitors whenever the site is public. Keep the direct links in `dist/index.html` and `dist/damien-niyonshuti.vcf` synchronized with the configuration. The contact details are now supplied by Damien; Forbes and Medium profiles were verified.

The exchange flow creates and shares/downloads a visitor vCard locally, without collecting or storing data. No analytics or external backend is enabled. Test the final public URL and vCard on iPhone and Android before programming the NFC tag.

The portrait is Damien's Forbes Technology Council profile image (384 px, sourced from his published profile with his request to reuse it). The same original image is embedded in the vCard.
