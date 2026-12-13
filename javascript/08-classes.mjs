export class Cart {
  #items=[];
  add(name,price){if(!Number.isFinite(price)||price<0)throw new RangeError('Invalid price');this.#items.push({name,price});}
  total(){return this.#items.reduce((sum,item)=>sum+item.price,0);}
}
const cart=new Cart();cart.add('Notebook',120);console.log(cart.total());
