// Offline PDF export of the static typeset HTML.
const {chromium}=require('playwright');
(async () => {
  const renderer=await chromium.launch({headless:true});
  try {
    const doc=await renderer.newPage({javaScriptEnabled:false,offline:true});
    await doc.goto(require("url").pathToFileURL(process.cwd()+'/book/index.html').href);
    await doc.pdf({path:'book/TryStart.pdf', preferCSSPageSize:true, printBackground:true, tagged:true,timeout:35000});
  }finally{await renderer.close()}
})()
