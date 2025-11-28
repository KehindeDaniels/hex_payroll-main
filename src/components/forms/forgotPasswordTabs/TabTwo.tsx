'use client';
import { useToast } from '@/hooks/use-toast';
import { useMutationRequest } from '@/hooks/useMutateData';
import { useGlobalStore } from '@/stores/global-store';
import { axiosRequest } from '@/utils/axios';
import { ApiEndpoints } from '@/utils/enums/endpoints-enums';
import { formSchemaVerifyEmail } from '@/schema/email-verification.schema';
import { formSchemaForgotPasswordTwo } from '@/schema/forgot-password.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { GradientButton } from '../../_atoms/GradientButton';
import Loader from '../../_atoms/Loader';
import TabDivider from '../../_atoms/TabDivider';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '../../ui/form';
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '../../ui/input-otp';

type FormTypeForgotPassword = z.infer<typeof formSchemaVerifyEmail>;

type TabOneProps = {
    setTab: (tab: number) => void;
    tab: number;
};

const TabOne = ({ setTab, tab }: TabOneProps) => {
    const [timer, setTimer] = useState(0);
    const { updateState, forgotPasswordState } = useGlobalStore((state) => state);
    const { otp, email } = forgotPasswordState
    const { toast } = useToast()
    const form = useForm<z.infer<typeof formSchemaForgotPasswordTwo>>({
        resolver: zodResolver(formSchemaForgotPasswordTwo),
        defaultValues: {
            otp
        },
    });

    useEffect(() => {
        if (timer > 0) {
            const timeoutId = setTimeout(() => setTimer(timer - 1), 1000);
            return () => clearTimeout(timeoutId);
        }
    }, [timer]);

    const resendOtp = async () => {
        if (!timer) {
            setTimer(60);
            try {
                const res = await axiosRequest.post(ApiEndpoints.SEND_OTP, { email });
                toast({
                    variant: "success",
                    title: "OTP sent to mail",
                })
            } catch (err: unknown) {
                if (err instanceof Error) toast({
                    variant: "destructive",
                    title: err.message || 'Failed to resend OTP',
                })
                console.error(err)
            }
        }
    };

    const mutation = useMutationRequest<FormTypeForgotPassword>({
        endpoint: ApiEndpoints.VERIFY_OTP,
        onSuccess: (response) => {
            if (!timer) setTimer(60);
            toast({
                variant: "success",
                title: "OTP verified",
            })
            setTab(tab + 1);
        },
    });

    function onSubmit(values: z.infer<typeof formSchemaForgotPasswordTwo>) {
        // Update the store with the email value
        updateState("forgotPasswordState", {
            otp: values.otp,
        });
        mutation.mutate({ email, otp: values.otp });
    }

    return (
        <section className='pt-28 px-[159px] h-full flex justify-center'>
            <div className='w-fit h-fit'>
                <div className='mb-10 text-[22px] font-normal'>Forgot Password</div>
                <TabDivider tab={tab} />
                <div className='mt-6 w-[400px] :hover cursor-pointer'
                    onClick={() => setTab(tab - 1)} >
                    <Image
                        alt=''
                        src='/backButton.svg'
                        width={40}
                        height={40}
                        priority
                    /></div>
                <div className='w-[400px] mt-6 font-supreme text-base capitalize'>Please enter the code sent to {email}</div>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className='mt-6 h-[244px] w-[401px]'>
                        <FormField
                            control={form.control}
                            name="otp"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>One-Time Password</FormLabel>
                                    <FormControl>
                                        <InputOTP className='w-[400px] h-[50px]' maxLength={6} {...field}>
                                            <InputOTPGroup>
                                                <InputOTPSlot index={0} />
                                                <InputOTPSlot index={1} />
                                                <InputOTPSlot index={2} />
                                            </InputOTPGroup>
                                            <InputOTPSeparator />
                                            <InputOTPGroup>
                                                <InputOTPSlot index={3} />
                                                <InputOTPSlot index={4} />
                                                <InputOTPSlot index={5} />
                                            </InputOTPGroup>
                                        </InputOTP>
                                    </FormControl>
                                    <FormDescription>
                                        Please enter the one-time password sent to your email.
                                    </FormDescription>
                                    <FormMessage className='text-red-500' />
                                </FormItem>
                            )}
                        />

                        <div className='mt-11 flex flex-col gap-11 items-center'>
                            <GradientButton type='submit' className='font-supreme h-[50px] w-[400px]'>
                                {mutation.isPending ? (<Loader />) : "Verify Code"}
                            </GradientButton>
                            <button
                                disabled={timer > 0}
                                className={`${timer > 0 ? "opacity-80" : "opacity-100"} font-supreme text-primary`}
                                onClick={(e) => {
                                    e.preventDefault();
                                    resendOtp();
                                }}
                            >
                                Didn&apos;t get a code? <span className="ml-1 bg-gradient-to-r from-[#890BFF] via-[#AB26FB] to-[#E761F6] bg-clip-text text-transparent">Resend {timer > 0 && <span>in {timer}s</span>}</span>
                            </button>
                        </div>

                    </form>
                </Form>
            </div>
        </section>
    );
};

export default TabOne;
