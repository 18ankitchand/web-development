const course={name:'HTML',completed:false};
const serialized=JSON.stringify(course);
console.log(serialized,JSON.parse(serialized).name);
