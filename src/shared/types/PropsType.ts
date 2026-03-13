import type { ReactNode } from "react";

export interface IModalProps {
  showModal: boolean;
  closeModalWindow: () => void;
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}
