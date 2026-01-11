
import { generateSecureToken, generateObfuscationKey, xorCipher, randomVarName, encryptTokenForTransport } from '@/lib/secure-generation';

export async function SecureBoot() {
  const token = generateSecureToken();
  const key = generateObfuscationKey();

  const parts = [
    token.slice(0, 8),
    token.slice(8, 16),
    token.slice(16, 24),
    token.slice(24, 32),
  ];

  const encryptedParts = parts.map(p => xorCipher(p, key));

  const keyVar = randomVarName();
  const resultVar = randomVarName();
  const storageVar = 'GlynnsterSecure';

  const cssVarName = `--${randomVarName()}`;

  const metaName = `x-${randomVarName()}`;

  const dataAttr = `data-${randomVarName()}`;

  const hiddenId = randomVarName();

  const ticket = encryptTokenForTransport(token);

  const clientScript = `
    (function() {
      setTimeout(function() {
        var ${keyVar} = "${key}";
        
        function decrypt(str, k) {
          var res = "";
          try {
            var decoded = atob(str);
            for (var i = 0; i < decoded.length; i++) {
              res += String.fromCharCode(decoded.charCodeAt(i) ^ k.charCodeAt(i % k.length));
            }
          } catch(e) {}
          return res;
        }

        function getCssVar(name) {
           return getComputedStyle(document.documentElement).getPropertyValue(name).replace(/['"]/g, '').trim();
        }

        var p1 = getCssVar("${cssVarName}");
        
        var m = document.querySelector('meta[name="${metaName}"]');
        var p2 = m ? m.content : "";

        var d = document.querySelector('[${dataAttr}]');
        var p3 = d ? d.getAttribute("${dataAttr}") : "";

        var h = document.getElementById("${hiddenId}");
        var p4 = h ? h.innerText : "";

        var ${resultVar} = decrypt(p1, ${keyVar}) + decrypt(p2, ${keyVar}) + decrypt(p3, ${keyVar}) + decrypt(p4, ${keyVar});

        window.${storageVar} = window.${storageVar} || {};
        window.${storageVar}.token = ${resultVar};
        window.${storageVar}.ticket = "${ticket}";
        
        if(m) m.remove();
        if(d) d.removeAttribute("${dataAttr}");
        if(h) h.remove();
      }, 500);
    })();
  `;

  return (
    <>
      <style>{`:root { ${cssVarName}: "${encryptedParts[0]}"; }`}</style>
      <meta name={metaName} content={encryptedParts[1]} />
      <div style={{display:'none'}} {...{ [dataAttr]: encryptedParts[2] }}></div>
      <span id={hiddenId} style={{display:'none'}}>{encryptedParts[3]}</span>
      <script dangerouslySetInnerHTML={{ __html: clientScript }} />
    </>
  );
}
