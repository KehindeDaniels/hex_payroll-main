"use client";
import Modal from "../ui/Modal";
import { CiCircleCheck } from "react-icons/ci";

interface SuccessModalTypes {
  isOpen: boolean;
  onClick: () => void;
  data: string;
  update?: boolean;
}
const SuccessModal = ({ isOpen, onClick, data, update }: SuccessModalTypes) => {
  return (
    <Modal sm isOpen={isOpen} onClose={onClick} title={""}>
      <div className="p-12 flex-col flex justify-center items-center gap-4 min-w-[30rem]">
        <CiCircleCheck fontSize={72} />
        <p>{data}</p>
      </div>
    </Modal>
  );
};

export default SuccessModal;
