import { useCallback, memo } from "react";
import type { MouseEvent, KeyboardEvent } from "react";
import FocusLock from "react-focus-lock";
import Button from "../Button/Button";
import style from "./Modal.module.css";
import type { IModalProps } from "../../types/PropsType";

const Modal = (props: IModalProps) => {
  const {
    showModal,
    closeModalWindow,
    header = null,
    footer = null,
    children,
  } = props;

  const closeModal = useCallback(
    (event: MouseEvent) => {
      if (event.target === event.currentTarget) closeModalWindow();
    },
    [closeModalWindow],
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModalWindow();
    },
    [closeModalWindow],
  );

  // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // //

  if (!showModal) return null;

  return (
    <FocusLock>
      <div
        className={style["modal__overlay"]}
        onClick={closeModal}
        onKeyDown={handleKeyDown}
      >
        <div id="modal__window" className={style["modal__window"]}>
          <Button
            className={style["modal__button-close"]}
            onHandleClickButton={closeModal}
            autoFocus
          >
            &#10006;
          </Button>
          {header && <div className={style["modal__header"]}>{header}</div>}

          <div className={style["modal__main"]}>{children}</div>

          {footer && <div className={style["modal__footer"]}>{footer}</div>}
        </div>
      </div>
    </FocusLock>
  );
};

export default memo(Modal);
