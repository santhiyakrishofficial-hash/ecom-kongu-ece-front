import { Link } from "react-router-dom";
import { products } from "../data/productData";

function Products() {
  return (
    <div>
      <h2>Products</h2>

      <div>
        {products.map((product) => (
          <Link key={product._id} to={`/product/${product._id}`}>
            <div>
              <img src={product.image} alt={product.name} />
              <h4>{product.name}</h4>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Products;
