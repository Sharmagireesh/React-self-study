export default function ProductCard({ name, price, inStock }) {
 return (
   <div>
     <h3>{name}"helo</h3>
     <p>Rs. {price}</p>
     <span>{inStock ? 'Available' : 'Out of stock'}</span>
   </div>
 );
}
 

