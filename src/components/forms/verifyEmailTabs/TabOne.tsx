'use client';
import { useToast } from '@/hooks/use-toast';
import { useMutationRequest } from '@/hooks/useMutateData';
import { useGlobalStore } from '@/stores/global-store';
import { ApiEndpoints } from '@/utils/enums/endpoints-enums';
import { formSchemaForgotPasswordOne } from '@/schema/forgot-password.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { GradientButton } from '../../_atoms/GradientButton';
import Loader from '../../_atoms/Loader';
import TabDivider from '../../_atoms/TabDivider';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../../ui/form';
import { Input } from '../../ui/input';
import { formSchemaSendOtp } from '@/schema/email-verification.schema';

type FormTypeSendOtp = z.infer<typeof formSchemaSendOtp>;

type TabOneProps = {
    setTab: (tab: number) => void;
    tab: number;
};

const TabOne = ({ setTab, tab }: TabOneProps) => {
    const updateState = useGlobalStore((state) => state.updateState);
    const { email } = useGlobalStore((state) => state.verifyEmailState);

    const { toast } = useToast()
    const form = useForm<z.infer<typeof formSchemaSendOtp>>({
        resolver: zodResolver(formSchemaSendOtp),
        defaultValues: {
            email,
        },
    });

    const mutation = useMutationRequest<FormTypeSendOtp>({
        endpoint: ApiEndpoints.SEND_OTP,
        onSuccess: (response) => {
            toast({
                variant: "success",
                title: "OTP sent to your mail",
            })
            setTab(tab + 1);
        },
    });


    function onSubmit(values: z.infer<typeof formSchemaSendOtp>) {
        // Update the store with the email value
        updateState("verifyEmailState", {
            email: values.email,
        });
        mutation.mutate({ email: values.email });
    }

    return (
        <section className='px-5 h-full justify-center py-14 lg:justify-normal md:px-20 lg:px-40 lg:py-28 flex flex-col items-center gap-8'>
            <p className='text-xl w-[400px] font-semibold'>Verify Email &#128075;</p>
            <Form {...form}>
                <form noValidate onSubmit={form.handleSubmit(onSubmit)} className='mt-6 h-[244px] w-[401px]'>
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className='font-semibold h-6'>Email</FormLabel>
                                <FormControl>
                                    <Input
                                        type='email'
                                        className='h-[50px] w-[400px]'
                                        placeholder="Enter your email"
                                        {...field} />
                                </FormControl>
                                <FormMessage className='text-red-500' />
                            </FormItem>
                        )}
                    />

                    <div className='mt-11 flex flex-col gap-11 items-center'>
                        <GradientButton disabled={mutation.isPending} type='submit' className='font-supreme h-[50px] w-[400px]'>
                            {mutation.isPending ? (<Loader />) : "Get Code"}
                        </GradientButton>
                    </div>
                </form>
            </Form>
        </section>
    );
};

export default TabOne;
