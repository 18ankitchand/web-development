const prices = [100, 250, 80, 400];
console.log(prices.filter(p=>p>=100));
console.log(prices.map(p=>p*0.9));
console.log(prices.reduce((a,b)=>a+b,0));
