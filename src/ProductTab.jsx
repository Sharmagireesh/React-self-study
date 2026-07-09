import Product from "./Product.jsx";
import "./Product.css";
function ProductTab(){
    let options = ["hello", "hii"];
   
    return (
        <>
        <Product title = "pen" price = "50" features = {options} />
        
        </>
    ); 
}
export default ProductTab;