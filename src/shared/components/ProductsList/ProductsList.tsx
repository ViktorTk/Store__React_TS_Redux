import ProductCard from "./ProductCard/ProductCard";
import style from "./ProductsList.module.css";

const ProductsList = (props) => {
  const { products, fAddProduct, fSearchProductPhotoArray } = props;

  // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // //

  return (
    <div className={style["prod__list"]}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          id={product.id}
          title={product.title}
          category={product.category.name}
          formattedPrice={product.formattedPrice}
          photo={product.mainPhoto}
          fAddProduct={fAddProduct}
          fSearchProductPhotoArray={fSearchProductPhotoArray}
        />
      ))}
    </div>
  );
};

export default ProductsList;
