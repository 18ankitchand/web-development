export function table(n) { return Array.from({length:10}, (_,i)=>`${n} × ${i+1} = ${n*(i+1)}`); }
console.log(table(7).join('\n'));
