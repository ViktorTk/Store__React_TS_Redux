import { useState, useEffect, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import ProductsAPI from "../data/api/ProductsAPI";
import { ProductDTO } from "../data/dto/ProductDTO";
import Modal from "../shared/components/Modal/Modal";
import ImagesGallery from "../shared/components/ImagesGallery/ImagesGallery";

const DetailsOfProduct = () => {
  useEffect(() => {
    document.title = "Подробнее о товаре";
  }, []);

  const [product, setProduct] = useState({});
  const [isError, SetIsError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showModalImages, setShowModalImages] = useState<boolean>(false); // модалка - все фото товара

  const { productID } = useParams<{ productID: string }>();

  useEffect(() => {
    const fFetchQuery = async (): Promise<void> => {
      try {
        const response = await ProductsAPI.getById(productID);
        setProduct(new ProductDTO(response));
        SetIsError(null);
      } catch (error) {
        console.error(`Ошибка при загрузке данных товара: ${error}`);
        SetIsError("Ошибка при загрузке данных товара :c");
      } finally {
        setIsLoading(false);
      }
    };

    fFetchQuery();
  }, [productID]);

  const handleCloseModal = useCallback(() => {
    setShowModalImages(false);
  }, []);

  if (isLoading) return <h2>ID товара получен, загрузка данных...</h2>;
  if (isError) return <h2>{isError}</h2>;
  if (!product) return <h2>Товар не найден :c</h2>;

  // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // //

  return (
    <>
      {showModalImages ? (
        <Modal
          showModal={showModalImages}
          closeModalWindow={handleCloseModal}
          header={null}
          footer={null}
        >
          <ImagesGallery imagesArray={product.images} />
        </Modal>
      ) : null}
      <Link to={"/products"}>К товарам</Link>
      <h2>Описание товара:</h2>
      <h3>Название: {product.title}</h3>
      <img
        style={{
          display: "block",
          cursor: "zoom-in",
          objectFit: "contain",
          width: "min(600px, 100%)",
        }}
        src={product.getMainPhoto()}
        alt={product.title}
        onClick={() => setShowModalImages(true)}
      />
      <p>Категория: {product.category.name}</p>
      <p>Цена: {product.getFormattedPrice()}</p>
    </>
  );
};

export default DetailsOfProduct;
