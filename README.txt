PUT IT ONLINE (once)
1. Unzip. Go to app.netlify.com/drop and drag the "foundation-app" folder onto the page.
2. Create a free account to keep the site. You get an https address.
INSTALL
iPhone: open the address in Safari, tap Share, then Add to Home Screen.
Android: open it in Chrome, tap the menu, then Install app or Add to Home screen.
Open it once while online; after that it works offline.
MOVE YOUR CURRENT DATA
In the old app: Settings > Export. In the new installed app: Settings > Restore backup.
FAMILY SYNC (optional)
1. console.firebase.google.com > new project > Realtime Database > Create.
2. Rules tab, paste and Publish:
{"rules":{"budgets":{"$code":{".read":"$code.length >= 20",".write":"$code.length >= 20"}}}}
3. On every phone, in Settings, enter the database address and the same long random family code.
Anyone who has both can read and change the budget, so share them only with family.
Photos stay on each phone (they are included in backups).
