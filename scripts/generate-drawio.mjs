import {writeFile} from 'node:fs/promises';
import {diagrams} from './generate-uml.mjs';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const cell=(id,value,style,x,y,w,h,parent='1')=>`<mxCell id="${id}" value="${esc(value)}" style="${esc(style)}" vertex="1" parent="${parent}"><mxGeometry x="${x}" y="${y}" width="${w}" height="${h}" as="geometry"/></mxCell>`;
const pages=[];
for(const d of diagrams){
 let cells='<mxCell id="0"/><mxCell id="1" parent="0"/>';
 cells+=cell('title',d.title,'text;html=0;align=left;verticalAlign=middle;fontSize=26;fontStyle=1;',35,15,d.w-70,40);
 cells+=cell('subtitle',d.subtitle,'text;html=0;align=left;whiteSpace=wrap;fontSize=12;fontColor=#666666;',35,58,d.w-70,35);
 if(d.file==='01-use-case')cells+=cell('boundary','FindBack system','rounded=0;whiteSpace=wrap;html=0;verticalAlign=top;align=left;spacingTop=8;spacingLeft=12;fillColor=none;strokeColor=#aaaaaa;fontStyle=1;',345,95,410,920);
 for(const n of d.nodes){
  let style='whiteSpace=wrap;html=0;fontFamily=Arial;fontSize=14;strokeColor=#444444;fillColor=#fafafa;';
  let value=n.text,x=n.x-n.w/2,y=n.y-n.h/2,w=n.w,h=n.h;
  if(n.shape==='actor'){style+='shape=umlActor;verticalLabelPosition=bottom;verticalAlign=top;fillColor=#ffffff;';w=50;h=85;x=n.x-25;y=n.y-45;}
  else if(n.shape==='ellipse')style+='ellipse;';
  else if(n.shape==='diamond')style+='rhombus;fillColor=#fff3f4;strokeColor=#9b3348;';
  else if(n.shape==='dot'){style+='ellipse;fillColor=#222222;strokeColor=#222222;';if(n.id==='end')style+='shape=doubleEllipse;';w=26;h=26;x=n.x-13;y=n.y-13;}
  else if(n.shape==='class'){
   const rows=n.text.split('\n');const title=rows.shift();
   cells+=cell(n.id,title,'swimlane;html=0;startSize=36;horizontal=1;whiteSpace=wrap;fontStyle=1;fontSize=16;fillColor=#f5f5f5;swimlaneFillColor=#ffffff;strokeColor=#444444;',x,y,w,h);
   const split=rows.findIndex(r=>r.trim().startsWith('+'));const attrs=split<0?rows:rows.slice(0,split);const methods=split<0?[]:rows.slice(split);
   const attrHeight=methods.length?Math.max(35,h-36-methods.length*23):h-36;
   cells+=cell(n.id+'-attributes',attrs.join('\n'),'text;html=0;align=left;verticalAlign=top;spacing=8;whiteSpace=wrap;fontSize=12;',0,36,w,attrHeight,n.id);
   if(methods.length)cells+=cell(n.id+'-methods',methods.join('\n'),'text;html=0;align=left;verticalAlign=top;spacing=8;whiteSpace=wrap;fontSize=12;strokeColor=#aaaaaa;fillColor=none;',0,36+attrHeight,w,h-36-attrHeight,n.id);
   continue;
  }else style+='rounded=1;arcSize=20;';
  cells+=cell(n.id,value,style,x,y,w,h);
 }
 d.edges.forEach(([a,b,label='',dashed=false],i)=>{
  const association=d.file==='01-use-case'||d.file==='02-class';
  const style=`edgeStyle=orthogonalEdgeStyle;rounded=0;html=0;endArrow=${association?'none':'block'};endFill=1;fontSize=11;labelBackgroundColor=#ffffff;strokeColor=#666666;${dashed?'dashed=1;':''}`;
  cells+=`<mxCell id="edge-${i}" value="${esc(label)}" style="${style}" edge="1" parent="1" source="${a}" target="${b}"><mxGeometry relative="1" as="geometry"/></mxCell>`;
 });
 cells+=cell('footnote','FindBack real-service design. Local preview does not create real accounts or grant private data access.','text;html=0;align=left;fontSize=11;fontColor=#666666;',35,d.h-40,d.w-70,30);
 const page=`<diagram id="${d.file}" name="${esc(d.file.slice(3).replaceAll('-',' '))}"><mxGraphModel dx="1400" dy="1100" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="${d.w}" pageHeight="${d.h}" math="0" shadow="0"><root>${cells}</root></mxGraphModel></diagram>`;
 pages.push(page);
 await writeFile(`docs/uml/${d.file}.drawio`,`<?xml version="1.0" encoding="UTF-8"?><mxfile host="app.diagrams.net" type="device">${page}</mxfile>`);
}
await writeFile('docs/uml/FindBack-UML.drawio',`<?xml version="1.0" encoding="UTF-8"?><mxfile host="app.diagrams.net" type="device" pages="4">${pages.join('')}</mxfile>`);
console.log('Created editable four-page FindBack-UML.drawio and four individual draw.io files.');
