import { useState, useCallback, useMemo, memo } from "react";
import { Outlet } from "react-router-dom";
import { useAppSelector } from "./store";
import Button from "../shared/components/Button/Button";
import Modal from "../shared/components/Modal/Modal";
import CartList from "../shared/components/Modal/CartList/CartList";

const Root = () => {
  const [showModalCart, setShowModalCart] = useState<boolean>(false); // модалка - корзина товаров

  const handleOpenModal = useCallback(() => {
    setShowModalCart(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setShowModalCart(false);
  }, []);

  const cart = useAppSelector((state) => state.cart);

  const totalPrice = useMemo(() => {
    return cart.reduce((acc: number, el) => acc + el.price * el.count, 0);
  }, [cart]);

  // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // //

  return (
    <div className="app-wrapper">
      <header className="header fixed-header">
        <Button onHandleClickButton={handleOpenModal}>Открыть корзину</Button>
        {showModalCart ? (
          <Modal
            showModal={showModalCart}
            closeModalWindow={handleCloseModal}
            header={<h2>Корзина товаров</h2>}
            footer={
              <>
                <span>Итоговая стоимость товаров в корзине:</span>
                <span>
                  <strong>{totalPrice} р.</strong>
                </span>
              </>
            }
          >
            <CartList />
          </Modal>
        ) : null}
      </header>
      <div className="scroll-container">
        <main className="main">
          <Outlet />
        </main>
        <footer className="footer">
          <div className="footer-content">
            <p>© 2026 Магазин товаров. Все права защищены.</p>
            <p>Контакты: info@example.com | +7 (999) 123-45-67</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default memo(Root);
