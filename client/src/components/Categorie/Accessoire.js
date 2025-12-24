import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Product from '../Home/Product'; // Mettez à jour le chemin d'importation ici

const Accessoire = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get('/api/products')
      .then((response) => {
        console.log(response);
        if (response.data) {
          const filteredProducts = response.data.filter(product => product.category === 'Accessoire');
          setProducts(filteredProducts);
        } else {
          setError('No data received');
        }
      })
      .catch((error) => {
        setError('Error fetching data');
      });
  }, []);

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div>
      <h1> </h1>
      <h1> </h1>
      <h1>Products</h1>
      <div className="row">
        {products.map((product) => (
          <Product 
            key={product._id}
            id={product._id}
            name={product.name}
            price={product.price}
            category={product.category}
            image={product.image}
          />
        ))}
      </div>
    </div>
  );
};

export default Accessoire;
