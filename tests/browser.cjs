const {chromium}=require('playwright-core'),path=require('path'),assert=require('node:assert/strict');
(async()=>{
 const dir=path.resolve(process.argv[2]);
 const ctx=await chromium.launchPersistentContext('',{executablePath:process.env.TEST_BROWSER,channel:'chromium',headless:true,args:['--disable-extensions-except='+dir,'--load-extension='+dir,'--disable-background-networking']});
 try{
 const popup=await ctx.newPage();popup.setDefaultTimeout(5000);
 await popup.goto('chrome://extensions/');const id=await popup.locator('extensions-item').first().getAttribute('id');
 const url='chrome-extension://'+id+'/';
 await popup.goto(url+require(path.join(dir,'manifest.json')).action.default_popup);
 const p=await ctx.newPage();p.setDefaultTimeout(4500);
 await p.route('http://localhost:4567/',r=>r.fulfill({contentType:'text/html',body:'<input id="a"><textarea id="t"></textarea><div id="ed" contenteditable="true"></div><input type=password id="pass">'}));
 await p.goto('http://localhost:4567/');
 await p.waitForTimeout(400);
 assert.equal(await popup.inputValue('#email-input'),'');
 await popup.fill('#email-input','chosen@example.invalid');await popup.fill('#trigger-input','invalid');await popup.click('#save-btn');
 await popup.waitForSelector('#status-message:not(.hidden)');
 await popup.reload();await popup.waitForFunction(()=>document.querySelector('#email-input').value==='chosen@example.invalid');
 await p.fill('#a','invalid');assert.equal(await p.inputValue('#a'),'chosen@example.invalid');
 await p.fill('#pass','invalid');assert.equal(await p.inputValue('#pass'),'invalid');
 await p.locator('#t').evaluate(t=>{t.value='invalid';t.dispatchEvent(new InputEvent('input',{bubbles:true,isComposing:true}))});
 assert.equal(await p.inputValue('#t'),'invalid');
 await p.locator('#t').dispatchEvent('input');assert.equal(await p.inputValue('#t'),'chosen@example.invalid');
 await p.locator('#ed').pressSequentially('invalid');assert.equal(await p.innerText('#ed'),'chosen@example.invalid');
 console.log('Blank, sync persistence, suffix recursion, password skip, composition, textarea and rich editor passed');
 }finally{await ctx.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
