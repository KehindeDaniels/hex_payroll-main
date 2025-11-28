"use client";

import BiodataTabDivider from "@/components/_atoms/BiodataTabDivider";
import Heading from "@/components/_atoms/Heading";
import Loader from "@/components/_atoms/Loader";
import DocumentsForm from "@/components/forms/addEmployeeForms/DocumentsForm";
import NextOfKinForm from "@/components/forms/addEmployeeForms/NextOfKinForm";
import PaymentsForm from "@/components/forms/addEmployeeForms/PaymentsForm";
import PersonalDataForm from "@/components/forms/addEmployeeForms/PersonalDataForm";
import { useToast } from "@/hooks/use-toast";
import { useMutationRequest } from "@/hooks/useMutateData";
import { formSchemaAddEmployeeFive } from "@/schema/add-employee.schema";
import { useEmployeeInvitation } from "@/services/queries";
import { useGlobalStore } from "@/stores/global-store";
import { ApiEndpoints } from "@/utils/enums/endpoints-enums";
import { QueryKeys } from "@/utils/enums/query-keys-enums";
import { useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { z } from "zod";


const EmployeeInvitationPage = () => {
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
    const params = useParams()
    const token = params?.token
    const { toast } = useToast()
    const { updateState, resetState, addEmployeeState } = useGlobalStore((state) => state);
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

        offer_letter,
        contract_agreement,
        curriculum_vitae,
        cover_letter,

        bank_account_number,
        bank_name,
        bank_code
    } = addEmployeeState

    const { data, isError, error, isFetching, isSuccess } = useEmployeeInvitation(token as string)

    const tokenError = !token || isError || data?.statusCode === 404

    useEffect(() => {
        if (isSuccess && data?.data?.employee) {
            updateState("addEmployeeState", {
                first_name: data.data.employee.first_name,
                last_name: data.data.employee.last_name,
                email: data.data.employee.email,
            });
        }
    }, [isSuccess, data?.data?.employee]);


    const addEmployeeMutation = useMutationRequest({
        endpoint: `${ApiEndpoints.EMPLOYEE_INVITATION_SUBMIT}/${data?.data.invitationLink.id}`,
        onSuccess: () => {
            queryClient.refetchQueries({
                queryKey: [QueryKeys.EMPLOYEES],
                type: "all",
            });
            toast({
                variant: "success",
                title: "Employee created successfully",
            })
            resetState("addEmployeeState");
        },
    });

    const onSubmit = (values: z.infer<typeof formSchemaAddEmployeeFive>) => {
        updateState("addEmployeeState", {
            next_of_kin_name: values.next_of_kin_name,
            next_of_kin_address: values.next_of_kin_address,
            next_of_kin_phone: values.next_of_kin_phone,
        });

        // console.log("biodata submission", addEmployeeState)
        const formData = new FormData();
        //documents
        if (employee_photo) formData.append("employee_photo", employee_photo[0]);
        if (offer_letter) formData.append("offer_letter", offer_letter[0]);
        if (contract_agreement) formData.append("contract_agreement", contract_agreement[0]);
        if (curriculum_vitae) formData.append("curriculum_vitae", curriculum_vitae[0]);
        if (cover_letter) formData.append("cover_letter", cover_letter[0]);

        if (date_of_birth) formData.append("date_of_birth", date_of_birth.toISOString());
        formData.append("employee_id", employee_id);
        formData.append("first_name", first_name);
        formData.append("last_name", last_name);
        formData.append("email", email);
        formData.append("phone_number", phone_number);
        formData.append("address", address);
        formData.append("state", state);
        formData.append("country", country);
        if (gender) formData.append("gender", gender);

        //payment fields
        if (bank_account_number) formData.append("bank_account_number", bank_account_number);
        if (bank_name) formData.append("bank_name", bank_name);
        if (bank_code) formData.append("bank_code", bank_code);

        //next of kin fields
        formData.append("next_of_kin_name", values.next_of_kin_name);
        formData.append("next_of_kin_address", values.next_of_kin_address);
        if (values.next_of_kin_phone) formData.append("next_of_kin_phone", values.next_of_kin_phone);

        // Log all FormData entries
        // Array.from(formData.entries()).forEach(([key, value]) => {
        //     console.log(`${key}:`, value);
        // });

        addEmployeeMutation.mutate(formData);
    }

    const renderedTab = () => {
        switch (tab) {
            case 0:
                return <PersonalDataForm setTab={setTab} tab={tab} />;
            case 1:
                return <DocumentsForm setTab={setTab} tab={tab} />;
            case 2:
                return <PaymentsForm setTab={setTab} tab={tab} />;
            case 3:
                return <NextOfKinForm
                    tab={tab}
                    setTab={setTab}
                    onSubmit={onSubmit}
                    isPending={addEmployeeMutation.isPending}
                />;
            default:
                return null;
        }
    }

    if (tokenError) {
        return (
            <div className="w-screen h-screen flex justify-center items-center">
                <div className="p-10 text-red-600 font-semibold font-supreme text-xl">
                    Invalid URL provided, please contact your employer
                </div>
            </div>
        );
    }

    if (addEmployeeMutation.isSuccess) {
        return (
            <div className="w-screen h-screen pb-[70px] pt-10 bg-[#F2F2F2] overflow-auto">
                <div className='w-full flex justify-center'>
                    <Heading size="lg" alignment="center" as="h2" className="font-bold text-[22px] lg:text-[32px]">
                        {data?.data.companyName.name} Employee Biodata
                    </Heading>
                </div>

                <div className="mt-10 w-full h-fit flex justify-center items-center">
                    <section className="w-[968px] pt-[50px] lg:pt-[147px] rounded-[30px] bg-white h-screen lg:h-[810px] flex justify-center">
                        <div className="flex flex-col gap-[22px] items-center h-fit">
                            <div className="relative w-[91px] h-[85px] lg:w-[200px] lg:h-[188px]">
                                <Image
                                    src="/biodataComplete.svg"
                                    alt="biodata-complete"
                                    priority
                                    fill
                                    objectFit="cover"
                                />
                            </div>

                            <div className="text-base lg:text-2xl font-semibold text-center">Your Biodata has been updated successfully!!!</div>
                            <div className="text-[14px] lg:text-2xl text-center">You can now close this page</div>
                        </div>
                    </section>
                </div>
            </div>
        );
    }

    if (isFetching) {
        return (
            <div className="h-screen w-screen flex justify-center items-center">
                <Loader />
            </div>
        )
    }
    if (isSuccess) {
        return (
            <div className="w-screen h-screen pb-[70px] pt-10 bg-[#F2F2F2] overflow-auto">
                <BiodataTabDivider tab={tab} name={data?.data.companyName.name} />
                <div className="px-4 -pt-6 xl:-pl-[58px] w-full h-fit flex justify-center items-center">
                    <section className="w-[968px] p-4 sm:p-0 sm:pt-10 sm:px-[66px] rounded-[30px]  bg-white">
                        {renderedTab()}
                    </section>
                </div>
            </div>
        )
    }
};

export default EmployeeInvitationPage;