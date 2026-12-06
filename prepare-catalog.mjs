import assert from 'node:assert/strict';
import {readFile,writeFile,stat} from 'node:fs/promises';
const {products,models}=JSON.parse(await readFile('catalog-assets/catalog-update.json','utf8'));
assert.equal(products.length,579);
assert.equal(Object.keys(models).length,579);
assert.equal(new Set(products.map(product=>product.code)).size,579);
assert.equal(new Set(products.map(product=>product.legacyCode)).size,579);
for (const product of products) {
 const m=models[product.code];
 assert.match(product.code,/^(?:AVR|AVN)-\d{3}$/);
 assert.ok(Number.isInteger(product.price)&&product.price>0&&product.tariff);
 assert.ok(m.slots.length && m.size.every(mm=>[100,130,150,180,210,297].includes(mm)));
 for (const slot of m.slots) assert.ok(slot.x>=0&&slot.y>=0&&slot.w>0&&slot.h>0&&slot.x+slot.w<=1.001&&slot.y+slot.h<=1.001,product.code);
 for (const path of [m.artwork,m.preview]) assert.ok((await stat('catalog-assets'+path)).size>500);
}
await writeFile('catalog-products.mjs',
 'export const updatedProducts='+JSON.stringify(products)+';\n'+
 'export const legacyProductCodes=new Set(updatedProducts.map(item=>item.legacyCode));\n'+
 'export const updatedProductCodes=new Set(updatedProducts.map(item=>item.code));\n');
console.log('Catalog validat: 579 de produse și imagini pentru tipar.');
