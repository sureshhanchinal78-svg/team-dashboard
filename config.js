/* =========================================================================
   SHARED CONFIGURATION FOR BOTH LINKS (index.html & entry.html)
   Edit this ONE file and upload to GitHub — both the Dashboard link and
   the Staff Data Entry link automatically load these settings.
========================================================================= */
window.APP_CONFIG = {
  // STEP 1: Paste your Firebase Web App config here (from Firebase Console)
  firebase: {
    apiKey: "AIzaSyAVTCQ1JU0onIu7Vk8-8ETkeWeny-Ph7lA",
    authDomain: "team-performance-ops.firebaseapp.com",
    projectId: "team-performance-ops",
    storageBucket: "team-performance-ops.firebasestorage.app",
    messagingSenderId: "476565418914",
    appId: "1:476565418914:web:239161ff19224f3fe078fb",
  },

  // STEP 2: PIN Lock settings (change "1234" to your own 4-8 digit PIN)
  security: {
    adminPin: "1234",          // Unlocks Admin Panel on BOTH index.html & entry.html
    lockDashboardView: false,  // Set to true to also require a PIN before viewing Dashboard
    dashboardPin: "1234",      // PIN to open Dashboard when lockDashboardView is true
  },

  // STEP 3: Branch & Branch Manager roster (leave bm: "" if typed manually)
  branches: [
    { branch: "Sirsi", bm: "Ganesh Shetty" },
    { branch: "Amargol", bm: "Mahantesh Matti" },
    { branch: "Gokul Road", bm: "Shekhar Telegoudar" },
    { branch: "Kusugal Road", bm: "Shrinivas Gutti" },
    { branch: "Haveri", bm: "Shrinivas Gutti" },
    { branch: "Hubli", bm: "" },
    { branch: "Dharwad", bm: "" },
    { branch: "Dandeli", bm: "" },
    { branch: "Karwar", bm: "" },
  ],

  paymentTypes: ["Full Payment", "In House", "Out House", "Cash"],
  branchCodes: ["402", "512", "103", "CPO"],

  collections: {
    sales: "sales_entries",
    crm: "crm_entries",
    accessories: "accessories_entries",
    warranty: "warranty_entries",
    financeRetail: "finance_retail_entries",
    financeTL: "finance_tl_entries",
  },
};
