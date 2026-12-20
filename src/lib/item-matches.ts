type Item = {id:string;kind:string;city:string;category:string;occurred_on:string;is_demo:boolean;title:string};
export function possibleItemMatches<T extends Item>(item:T,candidates:T[]):T[]{
 const opposite=item.kind==='lost_item'?'found_item':item.kind==='found_item'?'lost_item':null;
 if(!opposite||!item.category.trim())return [];
 const normalize=(s:string)=>s.trim().toLowerCase();
 return candidates.filter(c=>c.id!==item.id&&c.kind===opposite&&c.is_demo===item.is_demo&&normalize(c.city)===normalize(item.city)&&normalize(c.category)===normalize(item.category)&&Math.abs(Date.parse(c.occurred_on)-Date.parse(item.occurred_on))<=30*86400000).sort((a,b)=>Math.abs(Date.parse(a.occurred_on)-Date.parse(item.occurred_on))-Math.abs(Date.parse(b.occurred_on)-Date.parse(item.occurred_on))).slice(0,6);
}
