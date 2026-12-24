/* Private preview: puts every page in one document so it can be viewed inside Claude. Run: node src/preview.js */
const fs=require('fs'),path=require('path'),P=path.join(__dirname,'../preview');
const {pages,top,foot,SK,arts,OUT}=require('./build.js');
fs.rmSync(P,{recursive:true,force:true});fs.cpSync(OUT+'/assets',P+'/assets',{recursive:true});
const rel=h=>h.replace(/src="\/assets\//g,'src="assets/');
const data=Object.fromEntries(pages.map(p=>[p.url,{t:p.title,n:p.nav===undefined?p.url:p.nav,b:rel(p.body)}]));
fs.writeFileSync(P+'/assets/pages.js','window.SK_PREVIEW='+JSON.stringify(data).replace(/</g,'\\u003c')+';\nwindow.SK_FACTS='+JSON.stringify({s:SK.services.map(s=>`${s.name} (/services/${s.id}/): ${s.intro} Offers: ${s.offers.map(o=>o[0]).join('; ')}.`),t:SK.team.map(t=>`${t.name}, ${t.role}: ${t.bio}`),a:arts.map(a=>`${a.title} (/insights/${a.id}/)`)})+';\n');
fs.copyFileSync(__dirname+'/preview-client.js',P+'/assets/preview-client.js');
fs.writeFileSync(P+'/index.html',`<!DOCTYPE html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Skoenix Global</title>
<meta name="claude:search" content="Preview of the rebuilt Skoenix Global consultancy website: services, example projects, insights, team, contact and free tools (data maturity check, reporting cost calculator, demo dashboard, role brief builder). Bold red pages built around the SX logo, with an interactive opening where three revenue figures become one.">
<link rel="stylesheet" href="assets/style.css"></head><body>${top('')}<main id="main">${data['/'].b}</main>${foot}
<script src="assets/pages.js"></script><script src="assets/site.js"></script><script src="assets/preview-client.js"></script></body></html>`);
