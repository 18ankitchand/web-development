const course={title:'JavaScript',hours:12,topics:['DOM','Functions']};
const {title,hours,...details}=course;
console.log(title,hours,details.topics.join(', '));
