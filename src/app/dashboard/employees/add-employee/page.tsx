"use client";
import AddEmployeeDivider from "@/components/_atoms/AddEmployeeTabDivider";
import DocumentsForm from "@/components/forms/addEmployeeForms/DocumentsForm";
import NextOfKinForm from "@/components/forms/addEmployeeForms/NextOfKinForm";
import PaymentsForm from "@/components/forms/addEmployeeForms/PaymentsForm";
import PersonalDataForm from "@/components/forms/addEmployeeForms/PersonalDataForm";
import WorkDataForm from "@/components/forms/addEmployeeForms/WorkDataForm";
import { useToast } from "@/hooks/use-toast";
import { useMutationRequest } from "@/hooks/useMutateData";
import { useGlobalStore } from "@/stores/global-store";
import { formSchemaAddEmployeeFive } from "@/schema/add-employee.schema";
import { ApiEndpoints } from "@/utils/enums/endpoints-enums";
import { QueryKeys } from "@/utils/enums/query-keys-enums";
import { AppRoutes } from "@/utils/enums/routes-enums";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeftIcon, MoveLeft } from "lucide-react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { z } from "zod";
import { toast } from "sonner";

const AddEmployeePage = () => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  // Read tab from URL, default to 0
  const initialTab = Number(searchParams.get("tab")) || 0;
  const [tab, setTabState] = useState(initialTab);

  // Update URL when tab changes
  const setTab = useCallback(
    (newTab: number) => {
      setTabState(newTab);
      const params = new URLSearchParams(Array.from(searchParams.entries()));
      params.set("tab", String(newTab));
      router.replace(`${pathname}?${params.toString()}`);
    },
    [router, pathname, searchParams]
  );

  // Keep tab in sync if URL changes externally
  useEffect(() => {
    const urlTab = Number(searchParams.get("tab")) || 0;
    if (urlTab !== tab) setTabState(urlTab);
  }, [searchParams]);

  const queryClient = useQueryClient();
  const updateState = useGlobalStore((state) => state.updateState);
  const addEmployeeState = useGlobalStore((state) => state.addEmployeeState);
  const resetField = useGlobalStore((state) => state.resetState);

  const {
    employee_photo,
    employee_id,
    first_name,
    last_name,
    date_of_birth,
    email,
    phone_number,
    address,
    state,
    country,
    gender,

    designation,
    department_id,
    payroll_active,
    department,
    work_mode,
    manager,
    payment_amount,
    payment_type,
    probation_status,
    probation_length,
    probation_salary,
    date_joined,

    offer_letter,
    contract_agreement,
    curriculum_vitae,
    cover_letter,

    bank_account_number,
    bank_name,
    bank_code,
  } = addEmployeeState;

  const addEmployeeMutation = useMutationRequest({
    endpoint: ApiEndpoints.EMPLOYEES,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QueryKeys.EMPLOYEES],
        refetchType: "all",
      });
      toast.success("Employee created successfully");
      resetField("addEmployeeState");
      router.push(AppRoutes.EMPLOYEES);
    },
  });

  const onSubmit = (values: z.infer<typeof formSchemaAddEmployeeFive>) => {
    updateState("addEmployeeState", {
      next_of_kin_name: values.next_of_kin_name,
      next_of_kin_address: values.next_of_kin_address,
      next_of_kin_phone: values.next_of_kin_phone,
    });

    const formData = new FormData();

    //documents
    if (employee_photo) formData.append("employee_photo", employee_photo[0]);
    if (offer_letter) formData.append("offer_letter", offer_letter[0]);
    if (contract_agreement)
      formData.append("contract_agreement", contract_agreement[0]);
    if (curriculum_vitae)
      formData.append("curriculum_vitae", curriculum_vitae[0]);
    if (cover_letter) formData.append("cover_letter", cover_letter[0]);

    formData.append("first_name", first_name);
    formData.append("last_name", last_name);
    if (date_of_birth) {
      formData.append("date_of_birth", date_of_birth.toISOString());
    }
    formData.append("email", email);
    formData.append("phone_number", phone_number);
    formData.append("address", address);
    formData.append("department_id", department_id);
    formData.append("state", state);
    formData.append("country", country);
    formData.append("designation", designation);
    if (gender) formData.append("gender", gender);
    if (date_joined) formData.append("date_joined", date_joined.toISOString());

    //workdata fields
    formData.append("employee_id", employee_id);
    if (work_mode) formData.append("work_mode", work_mode);
    if (payroll_active)
      formData.append("payroll_active", payroll_active.toString());
    if (probation_status) formData.append("probation_status", probation_status);
    if (payment_type) formData.append("payment_type", payment_type);
    if (manager) formData.append("manager", manager);
    if (department) formData.append("department", department);
    if (payment_amount)
      formData.append("salary_amount", payment_amount.toString());
    if (probation_salary)
      formData.append("probation_salary", probation_salary.toString());
    if (probation_length?.from)
      formData.append(
        "probation_starts_at",
        probation_length.from.toISOString()
      );
    if (probation_length?.to)
      formData.append("probation_ends_at", probation_length.to?.toISOString());

    //payment fields
    if (bank_account_number)
      formData.append("bank_account_number", bank_account_number);
    if (bank_name) formData.append("bank_name", bank_name);
    if (bank_code) formData.append("bank_code", bank_code);

    //next of kin fields
    formData.append("next_of_kin_name", values.next_of_kin_name);
    formData.append("next_of_kin_address", values.next_of_kin_address);
    formData.append("next_of_kin_relationship", values.next_of_kin_relationship);
    if (values.next_of_kin_phone) {
      formData.append("next_of_kin_phone", values.next_of_kin_phone);
    }

    addEmployeeMutation.mutate(formData);
  };

  const renderedTab = () => {
    switch (tab) {
      case 0:
        return <PersonalDataForm tab={tab} setTab={setTab} />;
      case 1:
        return <WorkDataForm tab={tab} setTab={setTab} />;
      case 2:
        return <DocumentsForm tab={tab} setTab={setTab} />;
      case 3:
        return <PaymentsForm tab={tab} setTab={setTab} />;
      case 4:
        return (
          <NextOfKinForm
            tab={tab}
            setTab={setTab}
            onSubmit={onSubmit}
            isPending={addEmployeeMutation.isPending}
          />
        );
      default:
        return null;
    }
  };

  return (
    <section>
      <div className="mb-[32px] mt-[25px] flex text-[24px] font-[600] gap-[8px] items-center">
        <MoveLeft
          className="size-[35px] "
          strokeWidth={1.5}
          onClick={() => router.back()}
        />
        Add New Employee
      </div>
      <AddEmployeeDivider tab={tab} />
      <section className="mt-[24px] mb-[48px] shadow-[0_4px_15px_2px_rgba(0,0,0,0.05)] py-[24px] px-[58px]">
        {renderedTab()}
      </section>
    </section>
  );
};

export default AddEmployeePage;
