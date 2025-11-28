"use client";
import InfoAlert from "@/components/_atoms/InfoAlert";
import EmployeeOverview from "@/components/_molecules/EmployeeOverview";
import DocumentsForm from "@/components/forms/employeeDetailsForm/DocumentsForm";
import NextOfKinForm from "@/components/forms/employeeDetailsForm/NextOfKinForm";
import PaymentsForm from "@/components/forms/employeeDetailsForm/PaymentsForm";
import PersonalDataForm from "@/components/forms/employeeDetailsForm/PersonalDataForm";
import WorkDataForm from "@/components/forms/employeeDetailsForm/WorkDataForm";
import { FormLoader, OverViewLoader } from "@/components/skeletonLoaders/EmployeeFormLoader";
import { useEmployee } from "@/services/queries";
import * as Tabs from "@radix-ui/react-tabs";
import { format, isValid } from "date-fns";
import { useParams, useRouter } from "next/navigation";
import { useMemo } from "react";
import { FaArrowLeftLong } from "react-icons/fa6";

const AddEmployee = () => {
    const router = useRouter();
    const params = useParams();
    const employee_id = params?.employeeId;
    const { data } = useEmployee(employee_id)

    const employee = data?.data;

    // Memoized employee data
    const employeeData = useMemo(() => ({
        image: employee?.employee_photo,
        name: (employee?.first_name && employee?.last_name) && `${employee.first_name} ${employee.last_name}`,
        role: employee?.designation,
        status: employee?.status,
        payroll: employee?.payroll_active,
        email: employee?.email,
        phone: employee?.phone_number,
        staffId: employee?.employee_id,
        department: employee?.department?.name,
        dateJoined: (employee?.date_joined && isValid(new Date(employee.date_joined))) && format(new Date(employee.date_joined), "MMMM dd, yyyy"),
        additionalInfo: employee?.email,
    }), [employee]);

    // Memoized tabs
    const tabs = useMemo(() => [
        { value: "personal", label: "Personal Data", content: <PersonalDataForm employee={employee} /> },
        { value: "work", label: "Work Data", content: <WorkDataForm employee={employee} /> },
        { value: "documents", label: "Documents", content: <DocumentsForm employee={employee} /> },
        { value: "payments", label: "Payments", content: <PaymentsForm employee={employee} /> },
        { value: "nextofkin", label: "Next of Kin", content: <NextOfKinForm employee={employee} /> },
    ], [employee]);


    return (
        <div className="flex flex-col gap-6 py-10">
            <FaArrowLeftLong className="hover:cursor-pointer size-6" onClick={() => router.back()} />
            {!employee?.paymentInfo.salary_amount && <InfoAlert
                route={""}
                text={`This employee is missing a salary amount, click the work data tab to add one`}
                triggerText={""}
            />}
            {/* Main content, rendered when data is available */}
            <div className="block md:flex items-stretch gap-[26px]">
                {employee ? <EmployeeOverview employeeData={employeeData} /> : <OverViewLoader />}
                <div className="flex gap-4 w-full min-h-full flex-1 pt-[10px] mt-6 lg:mt-0">
                    <Tabs.Root defaultValue={tabs[0].value} className="flex flex-col w-full gap-[34px]">
                        <Tabs.List className="flex items-start gap-6 w-full">
                            {tabs.map((tab) => (
                                <Tabs.Trigger
                                    key={tab.value}
                                    value={tab.value}
                                    className="text-[10px] md:text-[13px] lg:text-base leading-6 font-semibold text-dark-100 aria-selected:border-b-black aria-selected:text-black aria-selected:border-b-2"
                                >
                                    {tab.label}
                                </Tabs.Trigger>
                            ))}
                        </Tabs.List>
                        {tabs.map((tab) => (
                            <Tabs.Content key={tab.value} value={tab.value} className="w-full h-full">
                                {employee ? tab.content : <FormLoader />}
                            </Tabs.Content>
                        ))}
                    </Tabs.Root>
                </div>
            </div>
        </div>
    );
};

export default AddEmployee;
