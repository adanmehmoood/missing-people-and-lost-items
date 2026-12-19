import { samplePeople } from './reference-photos';
const portraitIndex:Record<string,number>={'Ahmed Raza':0,'Zainab Fatima':1,...Object.fromEntries(samplePeople.map((p,i)=>[p.name,i+2]))};
export function previewPortrait(item:{title:string;is_demo:boolean;kind:string}){
 if(!item.is_demo||item.kind!=='missing_person')return null;
 const index=portraitIndex[item.title];if(index===undefined)return null;
 return {src:'/images/portraits/preview-atlas-v1.png',position:`${(index%4)*100/3}% ${Math.floor(index/4)*100/3}%`};
}
