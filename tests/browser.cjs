const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
(async () => {
  const browser = await chromium.launch({headless:true});
  try {
    const page = await browser.newPage({viewport:{width:1440,height:900}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('dialog', d=>d.accept());
    await page.goto(pathToFileURL(path.resolve(__dirname,'../builder/index.html')).href);
    await page.locator('#self-tests .pass').waitFor();
    const read=()=>page.evaluate(()=>({workspace:state.workspace,selectedId:state.selectedId,selectedScenery:state.selectedScenery,selectedStructureId:state.selectedStructureId,placeMode:state.placeMode,buildings:state.scene.buildings.length,trees:state.scene.trees.length,props:state.scene.props.length,roads:state.scene.roads.length,rotation:state.view.rotation}));
    const tab=n=>page.locator('[data-workspace="'+n+'"]').click();
    const point=selector=>page.evaluate(selector=>{
      const map=document.getElementById('campus-map'), rect=map.getBoundingClientRect();
      const match=el=>selector?!!el?.closest(selector):el===map;
      for(let y=Math.ceil(rect.top+85);y<rect.bottom-10;y+=3){
        for(let x=Math.ceil(rect.left+12);x<rect.right-12;x+=3){
          if(match(document.elementFromPoint(x,y)))return {x,y};
        }
      }
      throw Error('No clickable point for '+selector);
    },selector);
    const clickMap=async selector=>{const p=await point(selector);await page.mouse.click(p.x,p.y);return p;};
    assert.equal((await read()).buildings,0);
    await page.locator('#btn-example').click();
    assert.equal((await read()).buildings,32);
    await clickMap('[data-building-id]');
    assert((await read()).selectedId);
    assert.equal((await read()).workspace,'properties');
    await clickMap(null);
    assert.equal((await read()).selectedId,null);
    await clickMap('[data-prop-id]');
    assert.equal((await read()).selectedScenery.kind,'prop');
    await clickMap(null);
    assert.equal((await read()).selectedScenery,null);
    await clickMap('[data-building-id]');
    const selected=(await read()).selectedId;
    const blank=await point(null);
    await page.mouse.move(blank.x,blank.y);await page.mouse.down();await page.mouse.move(blank.x+30,blank.y+20,{steps:4});await page.mouse.up();
    assert.equal((await read()).selectedId,selected);
    await page.keyboard.press('Escape');
    assert.equal((await read()).selectedId,null);
    await page.locator('#btn-reset-view').click();
    await tab('build');
    const trees=(await read()).trees;
    await page.locator('#btn-add-tree').click();
    assert.equal((await read()).placeMode,'tree');
    assert.equal((await read()).workspace,'properties');
    await clickMap(null);
    assert.equal((await read()).trees,trees+1);
    assert.equal((await read()).selectedScenery.kind,'tree');
    await page.locator('#btn-undo').click();
    assert.equal((await read()).trees,trees);
    await page.locator('#btn-redo').click();
    assert.equal((await read()).trees,trees+1);
    await tab('find');
    await page.locator('#place-search').fill('Reading Room');
    await page.locator('#place-list .destination-result').first().click();
    assert(await page.evaluate(()=>!!state.targetKey));
    await page.locator('#btn-rotate-view').click();
    assert.equal((await read()).rotation,90);
    await tab('files');
    await page.locator('#scene-file').setInputFiles(path.resolve(__dirname,'../examples/campus.scene.json'));
    await page.waitForFunction(()=>state.scene.buildings.length===32&&state.workspace==='build');
    const downloadPromise=page.waitForEvent('download');
    await page.locator('#btn-save-top').click();
    assert.equal((await downloadPromise).suggestedFilename(),'campus.scene.json');
    assert.deepEqual(errors,[]);
    console.log('Browser interaction tests passed.');
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
