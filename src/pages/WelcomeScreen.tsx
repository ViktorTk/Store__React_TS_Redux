import { useEffect } from "react";
import { Link } from "react-router-dom";

const WelcomeScreen = () => {
  useEffect(() => {
    document.title = "Главная страница";
  }, []);

  // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // //

  return (
    <>
      <h2>Заглавная страница</h2>
      <Link to={"/products"}>К товарам</Link>
    </>
  );
};

export default WelcomeScreen;
