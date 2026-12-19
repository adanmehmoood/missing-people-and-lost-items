// Online illustrative photography. Never use stock portraits as missing-person evidence.
const pexels=(id:number,slug:string,credit:string,alt:string)=>({src:`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1000`,alt,source:`https://www.pexels.com/photo/${slug}-${id}/`,credit:credit+' / Pexels'});
export const photos={
 community:{src:'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85',alt:'Illustrative community photograph, not a case or recovery',source:'https://images.unsplash.com/photo-1511632765486-a01980e01a18',credit:'Unsplash'},
 backpack:{src:'https://images.unsplash.com/photo-1622560257067-108402fcedc0?auto=format&fit=crop&w=800&q=80',alt:'Illustrative backpack stock photograph',source:'https://unsplash.com/photos/brown-leather-backpack-on-white-wall-OFHkPCkhYEY',credit:'Wiser by the Mile / Unsplash'},
 watch:{src:'https://images.unsplash.com/photo-1694656937152-b2377c0b5de7?auto=format&fit=crop&w=800&q=80',alt:'Illustrative silver wristwatch stock photograph',source:'https://unsplash.com/photos/a-watch-sitting-on-top-of-a-white-sheet-jmhVnGRB834',credit:'Puru Raj / Unsplash'},
 keys:{src:'https://images.unsplash.com/photo-1643804926339-e94f0a655185?auto=format&fit=crop&w=800&q=80',alt:'Illustrative keys on a table, not case evidence',source:'https://unsplash.com/photos/a-bunch-of-keys-sitting-on-top-of-a-wooden-table-PxiAc1aElFQ',credit:'Filip Szalbot / Unsplash'},
 wallet:{src:'https://images.unsplash.com/photo-1614330315526-166f2d71e544?auto=format&fit=crop&w=800&q=80',alt:'Illustrative leather wallet, not a real found item',source:'https://unsplash.com/photos/brown-leather-bifold-wallet-on-gray-concrete-floor-Zf80cYcxSFA',credit:'Emil Kalibradov / Unsplash'},
 headphones:{src:'https://images.unsplash.com/photo-1625245488600-f03fef636a3c?auto=format&fit=crop&w=800&q=80',alt:'Illustrative white headphones stock photograph',source:'https://unsplash.com/photos/white-wireless-headphones-on-white-surface-IaTuyBQ4gTw',credit:'Matt Birchler / Unsplash'},
 laptop:{src:'https://images.unsplash.com/photo-1657524433787-a30cefc92661?auto=format&fit=crop&w=800&q=80',alt:'Illustrative laptop workspace stock photograph',source:'https://unsplash.com/photos/a-laptop-on-a-desk-fSSO5U_iwzk',credit:'Lasse Jensen / Unsplash'},
 hospital:pexels(21073473,'interior-of-a-hospital','ratnawati setiabudi','Illustrative hospital corridor, not a listed Pakistan center'),
 glasses:pexels(1366999,'eyewear-on-notebook','9 Diana','Illustrative eyeglasses and notebook, not case evidence'),
 camera:pexels(20524086,'digital-camera-eyeglasses-and-notebook-on-table','Han','Illustrative camera, glasses and notebook on a table'),
 notebook:pexels(6193658,'eyeglasses-lying-on-an-open-notebook','Pexels contributor','Illustrative notebook and stationery for reporting guidance'),
 library:pexels(1370295,'assorted-books-on-book-shelves','Element5 Digital','Illustrative library shelves for the research center'),
 volunteers:pexels(7156189,'volunteers-packing-up-donations','Gustavo Fring','Illustrative volunteers packing donations, not FindBack staff'),
 rescue:pexels(38813535,'emergency-room-entrance-with-ambulance-at-hospital','Atypeek Dgn','Illustrative ambulance at a hospital, not a Pakistan service listing'),
 phone:pexels(16168366,'a-smart-phone-on-a-table','Atahan Demir','Illustrative smartphone stock photograph, not a real found item'),
 lens:pexels(2179865,'black-camera-zoom-lens-on-wooden-table','Garrett Morrow','Illustrative camera lens on a wooden table'),
 team:pexels(6476254,'team-having-a-meeting','Mikael Blomkvist','Illustrative team meeting, not actual FindBack staff'),
 hands:pexels(5080678,'holding-hands','Anna Tarazevich','Illustrative hands symbolizing support, not a recovery'),
 suitcase:pexels(8212226,'variety-of-items-inside-a-suitcase','Kindel Media','Illustrative packed suitcase and travel belongings'),
 books:pexels(14819808,'books-in-the-bookshelves','Musa Tuğrul Karataş','Illustrative books on library shelves'),
 support:pexels(19894154,'woman-and-man-hands-reaching-each-other','Sachu Zayn','Illustrative hands reaching out for support'),
 study:pexels(9572688,'college-students-studying-in-a-library','Tima Miroshnichenko','Illustrative study group in a library, not FindBack researchers'),
};
export { missingOutcomes as demoOutcomes } from './missing-outcomes';
