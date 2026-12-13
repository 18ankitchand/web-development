const lessons=['HTML','CSS','JS'];
const result=await Promise.all(lessons.map(async name=>({name,ready:true})));
console.log(result);
