import { FC, ReactNode } from "react";
import { X } from "lucide-react";
import Heading from "../_atoms/Heading";
import { Button } from "../ui/button";

// Define the prop types for the Modal component
interface ModalProps {
  id?: string;
  showModal: boolean;
  children: ReactNode;
  overlayClass?: string;
  overLayBg?: string;
  overLayOpacity?: string;
  cardWidth?: string;
  cardClass?: string;
  cardBg?: string;
  cardBorder?: string;
  cardBorderColor?: string;
  cardRadius?: string;
  cardPadding?: string;
  cardShadow?: string;
  closeIcon?: boolean;
  modalHeight?: string;
  modalPosition?: string;
  modalAlignment?: string;
  closeIconClass?: string;
  closeModalPopup: () => void;
  modalTitle?: string;
  modalTitleClass?: string;
  modalFooter?: boolean;
  primaryBtnLabel?: string;
  secondaryBtnLabel?: string;
  primaryBtnClick?: () => void;
  modalBodyClass?: string;
  modalFooterClass?: string;
  baseModal?: boolean;
}

const Modal: FC<ModalProps> = ({
  id = "",
  showModal = false,
  children,
  overlayClass = "",
  overLayBg = "bg-neutral-700",
  overLayOpacity = "bg-opacity-25",
  cardWidth = "max-w-lg",
  cardClass = "",
  cardBg = "bg-white",
  cardBorder = "border",
  cardBorderColor = "border-gray-200",
  cardRadius = "rounded-lg",
  cardPadding = "p-6",
  cardShadow = "shadow-card",
  closeIcon = true,
  modalHeight = "min-h-screen",
  modalPosition = "fixed",
  modalAlignment = "justify-center",
  closeIconClass = "",
  closeModalPopup,
  modalTitle,
  modalTitleClass = "",
  modalFooter = false,
  primaryBtnLabel = "",
  secondaryBtnLabel = "",
  primaryBtnClick = () => {},
  modalBodyClass = "",
  modalFooterClass = "",
  baseModal = false,
}) => {
  if (!showModal) return null;

  return (
    <div id={id} className={`animated fadeIn ${modalPosition} z-50 inset-0`}>
      <div className={`flex items-center ${modalHeight} ${modalAlignment}`}>
        {/* Overlay */}
        <div
          className={`transition-opacity duration-700 fixed inset-0 ${overLayBg} ${overLayOpacity} ${overlayClass}`}
          onClick={closeModalPopup}
        />
        {/* Modal Card */}
        <div
          className={`relative w-full m-auto max-h-screen overflow-y-auto ${cardBg} ${cardBorder} ${cardBorderColor} ${cardRadius} ${cardShadow} ${cardClass} ${cardWidth} ${
            baseModal ? "p-0" : cardPadding
          }`}
        >
          {/* Close Icon */}
          {closeIcon && (
            <div
              className={`cursor-pointer absolute top-4 right-6 bg-gray-100 w-10 h-10 rounded-full flex justify-center items-center ${closeIconClass}`}
              onClick={closeModalPopup}
            >
              <X size={30} fontWeight={100} />
            </div>
          )}

          {/* Modal Title */}
          {modalTitle && (
            <div className="px-4 py-4 border-b border-secondary-200">
              <Heading as="h6" className={`font-bold ${modalTitleClass}`}>
                {modalTitle}
              </Heading>
            </div>
          )}

          {/* Modal Body */}
          <div
            className={`${modalBodyClass} ${
              baseModal ? "p-6 border-b border-neutral-200" : ""
            }`}
          >
            {children}
          </div>

          {/* Modal Footer */}
          {modalFooter && (
            <div
              className={`flex items-center justify-end ${modalFooterClass} ${
                baseModal ? "py-2.5 px-4" : "mt-8"
              }`}
            >
              {secondaryBtnLabel && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={closeModalPopup}
                  className="font-medium text-neutral-900"
                >
                  {secondaryBtnLabel}
                </Button>
              )}
              {primaryBtnLabel && (
                <Button
                  variant="default"
                  size="sm"
                  onClick={primaryBtnClick}
                  className="ml-2"
                >
                  {primaryBtnLabel}
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;
