import { useEffect, useState } from "react";
import { useRouteError, useNavigate } from "react-router-dom";

const ErrorPage = () => {
  useEffect(() => {
    document.title = "Ошибка :с";
  }, []);

  const secondsToRedirect = 5;
  const [timeForRedirect, setTimeForRedirect] = useState(secondsToRedirect);
  const error = useRouteError();
  const navigate = useNavigate();
  console.log(error);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTimeForRedirect((prev) => {
        if (prev <= 0) {
          clearInterval(intervalId);
          navigate("/", { replace: true });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // //

  return (
    <>
      <h1>{error.status}</h1>
      <p>Такой страницы нет(</p>
      <p>
        <i>{error.statusText}</i>
      </p>
      <p>
        <i>{error.data}</i>
      </p>
      <h3>Редирект на главную страницу через: {timeForRedirect}</h3>
    </>
  );
};

export default ErrorPage;
