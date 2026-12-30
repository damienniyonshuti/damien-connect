(() => {
  const dialog = document.getElementById("dialog");
  const content = document.getElementById("dialog-content");
  const toast = document.getElementById("toast");
  let toastTimer;
  const escapeV = v => String(v || "").replace(/\\/g,"\\\\").replace(/\r?\n/g,"\\n").replace(/;/g,"\\;").replace(/,/g,"\\,");
  function vCard(p) {
    const lines = ["BEGIN:VCARD","VERSION:3.0","N:"+escapeV(p.lastName)+";"+escapeV(p.firstName)+";;;","FN:"+escapeV([p.firstName,p.lastName].filter(Boolean).join(" "))];
    if(p.title) lines.push("TITLE:"+escapeV(p.title));
    if(p.phone) lines.push("TEL;TYPE=CELL:"+escapeV(p.phone));
    if(p.email) lines.push("EMAIL;TYPE=INTERNET:"+escapeV(p.email));
    if(p.socials) Object.values(p.socials).filter(Boolean).forEach(url=>lines.push("URL:"+escapeV(url)));
    if(p.city) lines.push("NOTE:"+escapeV(p.city));
    return lines.concat("END:VCARD","").join("\r\n");
  }
  function downloadVcard(text, filename) {
    const url = URL.createObjectURL(new Blob([text], {type:"text/vcard;charset=utf-8"}));
    const a = document.createElement("a"); a.href=url; a.download=filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),10000);
  }
  function show(message) {
    toast.textContent=message; toast.classList.add("show"); clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>toast.classList.remove("show"),2600);
  }
  function open(markup) { content.innerHTML=markup; if(!dialog.open) dialog.showModal(); }
  function close() { dialog.close(); }
  document.getElementById("close").addEventListener("click",close);
  dialog.addEventListener("click",e=>{ if(e.target===dialog)close(); });
  async function copyLink() {
    try { await navigator.clipboard.writeText(location.href); show("Link copied"); close(); }
    catch { const input=document.createElement("textarea");input.value=location.href;content.appendChild(input);input.select(); show("Select and copy the link"); }
  }
  document.getElementById("share").addEventListener("click",async()=>{
    if(navigator.share){try{await navigator.share({title:"Damien Niyonshuti",text:"Let's connect.",url:location.href});return;}catch(e){if(e.name==="AbortError")return;}}
    open('<h2 id="dialog-title">Share this profile</h2><p>Pass this digital contact card along.</p><p class="share-url" id="share-url"></p><button class="sheet-button" id="copy-link">Copy profile link</button>');
    document.getElementById("share-url").textContent=location.href;
    document.getElementById("copy-link").onclick=copyLink;
  });
  document.getElementById("exchange").addEventListener("click",()=>{
    open('<h2 id="dialog-title">Let’s exchange contacts.</h2><p>Create a contact card to share directly with Damien.</p><form id="exchange-form"><div class="field"><label for="visitor-name">Your name</label><input id="visitor-name" name="name" autocomplete="name" required placeholder="Full name"></div><div class="field"><label for="visitor-email">Email (optional)</label><input id="visitor-email" name="email" type="email" autocomplete="email" placeholder="you@example.com"></div><div class="field"><label for="visitor-phone">Phone (optional)</label><input id="visitor-phone" name="phone" type="tel" autocomplete="tel" placeholder="+1"></div><button class="sheet-button" type="submit">Create my contact card</button><p class="sheet-note">Your details stay on your device until you choose to share them.</p></form>');
    document.getElementById("exchange-form").addEventListener("submit",async e=>{
      e.preventDefault();
      const data=new FormData(e.currentTarget);
      const names=String(data.get("name")).trim().split(/\s+/);
      if(!names[0]) return;
      const person={firstName:names.shift(),lastName:names.join(" "),phone:String(data.get("phone")),email:String(data.get("email"))};
      const card=vCard(person), filename="Contact.vcf";
      const file=new File([card],filename,{type:"text/vcard"});
      if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file],title:"My contact card"});close();return;}catch(err){if(err.name==="AbortError")return;}}
      downloadVcard(card,filename);show("Contact card downloaded");close();
    });
  });
})();
