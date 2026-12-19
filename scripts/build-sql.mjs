import {readFile,writeFile,readdir} from 'node:fs/promises';
const files=(await readdir('supabase/migrations')).filter(f=>f.endsWith('.sql')).sort();
let output='-- FINDBACK SETUP: fresh Supabase project only. Run once in SQL Editor.\n-- Contains only schema, policies and fictional demonstration records.\nbegin;\n';
for(const file of files){output+='\n-- '+file+'\n'+(await readFile('supabase/migrations/'+file,'utf8')).replace(/^begin;\s*$/gmi,'').replace(/^commit;\s*$/gmi,'');}
output+='\n'+await readFile('supabase/seed.sql','utf8')+'\ncommit;\n';
await writeFile('supabase/SETUP.sql',output);console.log('Created supabase/SETUP.sql (atomic schema + fictional seed).');
