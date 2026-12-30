// Demonstration School — short URL redirect to its Apps Script Parent Portal
// Replace the URL below with Demonstration's real /exec Web App URL.

const TARGET = "https://script.google.com/a/*/macros/s/AKfycbzCSqznyUMmbWrg_sCJpx7q9VRMYVBpGCRFF_joujLcNbZ6dzjF9b_Vz9DKXF8ImkA0Qg/exec";

module.exports = (req, res) => {
  res.writeHead(302, { Location: TARGET });
  res.end();
};
