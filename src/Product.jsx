import "./Product.css";

function Product({ title, price, features = [] }) { //props
    return (
        <div className="Product">
            <h3>{title}</h3>
            <h3>Price : {price}</h3>
            
            
            <ul> 
                Features:
                
                {features.map((feature) => (
                   
                    <li>{feature}</li>
                ))} 
            </ul>
        </div>
    );
}

export default Product;
