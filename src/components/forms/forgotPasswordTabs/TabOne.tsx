'use client';
import { useToast } from '@/hooks/use-toast';
import { useMutationRequest } from '@/hooks/useMutateData';
import { useGlobalStore } from '@/stores/global-store';
import { formSchemaForgotPasswordOne } from '@/schema/forgot-password.schema';
import { ApiEndpoints } from '@/utils/enums/endpoints-enums';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { GradientButton } from '../../_atoms/GradientButton';
import Loader from '../../_atoms/Loader';
import TabDivider from '../../_atoms/TabDivider';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../../ui/form';
import { Input } from '../../ui/input';

type FormTypeForgotPassword = z.infer<typeof formSchemaForgotPasswordOne>;

type TabOneProps = {
    setTab: (tab: number) => void;
    tab: number;
};

const TabOne = ({ setTab, tab }: TabOneProps) => {
    const { updateState, forgotPasswordState } = useGlobalStore((state) => state);
    const { toast } = useToast()
    const form = useForm<z.infer<typeof formSchemaForgotPasswordOne>>({
        resolver: zodResolver(formSchemaForgotPasswordOne),
        defaultValues: {
            email: forgotPasswordState.email,
        },
    });

    const mutation = useMutationRequest<FormTypeForgotPassword>({
        endpoint: ApiEndpoints.SEND_OTP,
        onSuccess: (response) => {
            toast({
                variant: "success",
                title: "OTP sent to your mail",
            })
            setTab(tab + 1);
        },
    });


    function onSubmit(values: z.infer<typeof formSchemaForgotPasswordOne>) {
        // Update the store with the email value
        updateState("forgotPasswordState", {
            email: values.email,
        });
        mutation.mutate({ email: values.email });
    }

    return (
        <section className='pt-28 px-[159px] h-full flex justify-center'>
            <div className='w-fit h-fit'>
                <div className='mb-10 text-[22px] font-normal'>Forgot Password &#128075;</div>
                <TabDivider tab={tab} />
                <div className='w-[400px] mt-10 font-supreme text-base'>Please enter your email</div>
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
                            <GradientButton type='submit' className='font-supreme h-[50px] w-[400px]'>
                                {mutation.isPending ? (<Loader />) : "Get Code"}
                            </GradientButton>
                        </div>
                    </form>
                </Form>
            </div>
        </section>
    );
};

export default TabOne;
