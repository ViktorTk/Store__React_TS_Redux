import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../../Button/Button";
import styles from "./ProductCard.module.css";

const ProductCard = (props) => {
  const {
    id,
    title,
    category,
    formattedPrice,
    photo,
    fAddProduct,
    fSearchProductPhotoArray,
  } = props;

  const [added, setAdded] = useState<boolean>(false);

  const fToggleAddedProduct = (idx: number) => {
    setAdded(true);
    fAddProduct(idx);

    const timeoutId = setTimeout(() => {
      setAdded(false);
    }, 1000);

    return () => clearTimeout(timeoutId);
  };

  // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // //

  return (
    <div className={styles["product-card"]}>
      <div className={styles["product-card__section-top"]}>
        <h2>{title}</h2>
        <p>{category}</p>

        <div className={styles["top-price-and-stock"]}>
          <p>
            Стоимость: <span>{formattedPrice}</span>
          </p>
        </div>
      </div>

      <div className={styles["product-card__section-middle"]}>
        <img
          className={styles["product-image"]}
          src={photo}
          alt={title}
          onClick={() => fSearchProductPhotoArray(id)}
        />
      </div>

      <div className={styles["product-card__section-bottom"]}>
        <Button
          onHandleClickButton={() => fToggleAddedProduct(id)}
          className={added ? styles["button__product-cart-added"] : ""}
          disabled={added}
        >
          {added ? "Товар добавлен!!!" : "Добавить в корзину"}
        </Button>
        <Link to={`${id}`}>Подробнее по товару</Link>
      </div>
    </div>
  );
};

export default ProductCard;
