import { memo } from "react";
import style from "./Button.module.css";

const Button = (props) => {
  const {
    type,
    children,
    className = "",
    disabled = false,
    onHandleClickButton,
  } = props;

  return (
    <button
      type={type}
      className={`${style["button"]} ${className}`}
      onClick={onHandleClickButton}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default memo(Button);
