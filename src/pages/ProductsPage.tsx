import { useState, useEffect, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../app/store";
import { fetchProducts } from "../data/slices/productsSlice ";
import { incrementProductInCart } from "../data/slices/cartSlice";
import Modal from "../shared/components/Modal/Modal";
import ImagesGallery from "../shared/components/ImagesGallery/ImagesGallery";
import ProductList from "../shared/components/ProductsList/ProductsList";
import "../app/App.css";

const ProductsPage = () => {
  useEffect(() => {
    document.title = "Перечень товаров";
  }, []);

  const [showModalImages, setShowModalImages] = useState<boolean>(false); // модалка - все фото товара
  const [imagesProduct, setImagesProduct] = useState<string[]>([]); // массив с фотками товара

  const dispatch = useAppDispatch();

  const {
    items: products,
    status,
    error,
  } = useAppSelector((state) => state.products);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  const fIncrementProductInCart = useCallback(
    (idx: number) => {
      const findProduct = products.find((product) => product.id === idx);
      dispatch(incrementProductInCart(findProduct));
    },
    [dispatch, products],
  );

  const fSearchProductPhotoArray = (idx: number) => {
    const findProduct = products.find((product) => product.id === idx);
    const findProductPhotoArray = findProduct?.images || [];

    setImagesProduct(findProductPhotoArray);
    setShowModalImages(true);
  };

  const handleCloseModal = useCallback(() => {
    setShowModalImages(false);
  }, []);

  // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // //

  if (status === "loading") return <div>Загрузка данных...</div>;

  if (status === "failed") return <div>!!! {error} !!!</div>;

  return (
    <>
      {showModalImages ? (
        <Modal
          showModal={showModalImages}
          closeModalWindow={handleCloseModal}
          header={null}
          footer={null}
        >
          <ImagesGallery imagesArray={imagesProduct} />
        </Modal>
      ) : null}

      <ProductList
        products={products}
        fAddProduct={fIncrementProductInCart}
        fSearchProductPhotoArray={fSearchProductPhotoArray}
      />
    </>
  );
};

export default ProductsPage;
