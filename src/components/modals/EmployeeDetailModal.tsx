import React from "react";
import Modal from "../_organisms/Modal";
import { DisplayEmployee } from "@/app/types";
import { format } from "date-fns";

interface EmployeeDetailModalProps {
  showModal: boolean;
  setShowModal: (show: boolean) => void;
  employeeDetail: DisplayEmployee | null;
  modalTitle: string; // Make sure to pass modalTitle as a prop
}

const EmployeeDetailModal: React.FC<EmployeeDetailModalProps> = ({
  showModal,
  setShowModal,
  employeeDetail,
  modalTitle, // Destructure modalTitle
}) => {
  const statusClassName =
    employeeDetail?.status === "Inactive"
      ? "bg-yellow-50 text-yellow-800 px-4 py-1 rounded-full"
      : employeeDetail?.status === "Active"
        ? "bg-green-50 text-green-800 px-4 py-1 rounded-full"
        : "";
  return (
    <div>
      <Modal
        showModal={showModal}
        closeModalPopup={() => setShowModal(false)}
        cardWidth="!w-full !max-w-[400px]"
        baseModal={true} // Update to boolean
        modalTitle={modalTitle} // Pass modalTitle
        cardRadius="rounded-lg !max-h-fit"
      >
        {/* Modal Body: Display employee details */}
        <div className="modal-overlay">
          <div className="modal-content">
            {employeeDetail && (
              <div className="grid gap-2">
                <div className="flex border border-gray-500 size-20 rounded-full mb-5"></div>
                <p className="text-lg font-medium">ID: <span className="ml-2 font-normal text-grey-500/80">{employeeDetail?.id}</span></p>
                <p className="text-lg font-medium">Name: <span className="ml-2 font-normal text-grey-500/80">{employeeDetail?.first_name + " " + employeeDetail?.last_name}</span></p>
                <p className="text-lg font-medium">Designation: <span className="ml-2 font-normal text-grey-500/80">{employeeDetail?.designation}</span></p>
                <p className="text-lg font-medium">Status:  <span className={`ml-2 font-normal text-grey-500/80 ${statusClassName}`} > {employeeDetail?.status} </span></p>
                <p className="text-lg font-medium">Starting Date: <span className="ml-2 font-normal text-grey-500/80">{format((employeeDetail?.date_joined), "MMMM dd, yyyy")}</span></p>
                <p className="text-lg font-medium">Email: <span className="ml-2 font-normal text-grey-500/80">{employeeDetail?.email}</span></p>
                <p className="text-lg font-medium">Department: <span className="ml-2 font-normal text-grey-500/80">{employeeDetail?.department}</span></p>
                <p className="text-lg font-medium">Mobile Number: <span className="ml-2 font-normal text-grey-500/80">{employeeDetail?.phone_number}</span></p>
              </div>
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default EmployeeDetailModal;
