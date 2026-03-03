import { useContext, useState, useMemo } from "react";
import { ProductContext } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";

function Catalog() {
  const { products, loading } = useContext(ProductContext);

  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchTitle = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchPrice =
        maxPrice === "" || product.price <= Number(maxPrice);

      return matchTitle && matchPrice;
    });
  }, [products, search, maxPrice]);

  if (loading) {
    return <p>Загрузка...</p>;
  }

  return (
    <div className="catalog">
      <div className="catalog__filters">
        <input
          type="text"
          placeholder="Поиск..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          type="number"
          placeholder="Макс. цена"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>

      <div className="catalog__list">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Catalog;