"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./dialog";
interface ModalProps {
  title?: string;
  description?: string;
  isOpen: boolean;
  onClose: () => void;
  children?: React.ReactNode;
  lg?: boolean;
  sm?: boolean;
  overflow?: boolean;
}
import React from "react";

const Modal = ({
  title,
  description,
  isOpen,
  onClose,
  children,
  lg,
  sm,
  overflow,
}: ModalProps) => {
  const onChange = (open: boolean) => {
    if (!open) {
      onClose();
    }
  };
  return (
    <Dialog open={isOpen} onOpenChange={onChange}>
      <DialogContent
        className={` ${
          sm
            ? "max-w-[580px]"
            : lg
            ? "max-w-[1044px] max-h-[90vh]"
            : "max-w-[800px]"
        } transition-none max-h-[80vh] bg-white rounded-2xl`}
      >
        <DialogHeader>
          <DialogTitle className="w-full text-xl justify-center items-center flex p-6">
            {title ?? ""}
          </DialogTitle>
        </DialogHeader>
        <DialogDescription className="h-0 max-h-0">
          {description ?? ""}
        </DialogDescription>

        <div className={`h-full overflow-hidden`}>{children}</div>
      </DialogContent>
    </Dialog>
  );
};

export default Modal;
