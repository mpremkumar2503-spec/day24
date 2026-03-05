import { useEffect, useState } from "react";

function ProductFilter() {

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    const fetchData = async () => {

      const productRes = await fetch("https://fakestoreapi.com/products");
      const productData = await productRes.json();

      setProducts(productData);

      const categoryRes = await fetch("https://fakestoreapi.com/products/categories");
      const categoryData = await categoryRes.json();

      setCategories(categoryData);
    };

    fetchData();
  }, []);

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter(p => p.category === selectedCategory);

  return (
    <div>

      <h2>Products</h2>

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >

        <option value="all">Select Category</option>

        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}

      </select>

      <div>

        {filteredProducts.map((product) => (
          <div key={product.id}>

            <h4>{product.title}</h4>
            <p>${product.price}</p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default ProductFilter;