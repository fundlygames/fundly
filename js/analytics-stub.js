// Fronty pro Google Analytics, Meta Pixel a Clarity — skutečné skripty načte js/consent.js
// až po souhlasu s cookies. Dřív inline v HTML; samostatný soubor kvůli CSP (audit V3).
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-C01K5JXEGQ');
!function(f){if(f.fbq)return;var n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[]}(window);
fbq('init', '1872298250403527');
fbq('track', 'PageView');
window.clarity = window.clarity || function(){(window.clarity.q = window.clarity.q || []).push(arguments)};
