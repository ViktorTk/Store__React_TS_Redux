import { memo, useCallback } from "react";
import { useDispatch } from "react-redux";
import {
  decrementProductInCart,
  incrementProductInCart,
} from "../../../../../data/slices/cartSlice";
import Button from "../../../Button/Button";
import styles from "./CartItem.module.css";

const CartItem = (props) => {
  const { id, title, category, photo, price, count } = props;

  const dispatch = useDispatch();

  const handleIncrement = useCallback(() => {
    dispatch(incrementProductInCart({ id }));
  }, [dispatch, id]);

  const handleDecrement = useCallback(() => {
    dispatch(decrementProductInCart({ id }));
  }, [dispatch, id]);

  return (
    <div className={styles["cart-item"]}>
      <img src={photo} alt={title} style={{ width: "100px" }} />
      <div>
        <span>{title}</span>
        <span>{category}</span>
        <span>{price * count} р.</span>
        <Button onHandleClickButton={handleDecrement}>-</Button>
        <span>{count}</span>
        <Button onHandleClickButton={handleIncrement}>+</Button>
      </div>
    </div>
  );
};

export default memo(CartItem);
