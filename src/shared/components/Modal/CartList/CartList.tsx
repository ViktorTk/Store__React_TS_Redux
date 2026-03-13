import { useMemo } from "react";
import { useAppSelector } from "../../../../app/store";
import CartItem from "./CartItem/CartItem";

const CartList = () => {
  const cart = useAppSelector((state) => state.cart);

  const cartItems = useMemo(() => {
    if (cart.length === 0) {
      return <h3>Нет товаров в корзине</h3>;
    }

    return cart.map((el) => (
      <CartItem
        key={el.id}
        id={el.id}
        title={el.title}
        category={el.category.name}
        photo={el.mainPhoto}
        price={el.price}
        count={el.count}
      />
    ));
  }, [cart]);

  return <div>{cartItems}</div>;
};

export default CartList;
