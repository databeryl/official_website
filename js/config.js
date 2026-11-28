/* ==========================================================
   DATABERYL WEBSITE — SETTINGS
   This is the only file you need to edit to connect the
   enquiry form to your Google Form.
   ========================================================== */

window.DATABERYL_CONFIG = {
  // Your Google Form: "Databeryl Website Enquiries" (https://forms.gle/RqGFR4N2351PUTU99)
  googleFormId: '1FAIpQLSf_-AoZY5FDePw0NWUCPyjRcTCqa3qq4Q7LVIfX_SPbbJ92SQ',

  // Question codes from your Google Form (already filled in).
  // HOW TO GET THEM (30 seconds):
  //   1. Open https://forms.gle/RqGFR4N2351PUTU99 in Chrome
  //   2. Press F12 (or right-click > Inspect) and open the "Console" tab
  //   3. Paste this line and press Enter:
  //      FB_PUBLIC_LOAD_DATA_[1][1].map(q => q[1] + ': entry.' + q[4][0][0]).join('\n')
  //   4. It prints 7 lines like "Industry: entry.123456789" - copy each number below.
  entries: {
    industry: 'entry.1754469086', // Industry
    services: 'entry.1355172169', // Service needed
    name:     'entry.226829366', // Name
    business: 'entry.918940720', // Business name
    email:    'entry.767696327', // Email
    phone:    'entry.1766710573', // Phone / Whatsapp
    overview: 'entry.1272026678'  // Project Overview
  },

  contact: {
    email: 'sales.databeryl@gmail.com',
    phone: '+91 86239 09534'
  }
};
