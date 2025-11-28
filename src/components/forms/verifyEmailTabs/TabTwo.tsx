'use client';
import { GradientButton } from '@/components/_atoms/GradientButton';
import Loader from '@/components/_atoms/Loader';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@/components/ui/input-otp';
import { useToast } from '@/hooks/use-toast';
import { useMutationRequest } from '@/hooks/useMutateData';
import { useGlobalStore } from '@/stores/global-store';
import { formSchemaOtpInput } from '@/schema/email-verification.schema';
import { ApiEndpoints } from '@/utils/enums/endpoints-enums';
import { AppRoutes } from '@/utils/enums/routes-enums';
import { zodResolver } from '@hookform/resolvers/zod';
import Image from "next/image";
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

type TabTwoProps = {
    setTab: (tab: number) => void;
    tab: number;
};
const TabTwo = ({ tab, setTab }: TabTwoProps) => {
    const [timer, setTimer] = useState(0);
    const { verifyEmailState, resetState, updateState } = useGlobalStore((state) => state)

    const router = useRouter()
    const { toast } = useToast()
    const { email, otp } = verifyEmailState

    const form = useForm<z.infer<typeof formSchemaOtpInput>>({
        resolver: zodResolver(formSchemaOtpInput),
        defaultValues: {
            otp,
        },
    });

    useEffect(() => {
        if (!email) {
            // toast({
            //     variant: "default",
            //     title: "Enter your email address",
            // });
            setTab(tab - 1);
        }
    }, [email, tab]);

    // Handle timer countdown
    useEffect(() => {
        if (timer > 0) {
            const timeoutId = setTimeout(() => setTimer(timer - 1), 1000);
            return () => clearTimeout(timeoutId);
        }
    }, [timer]);


    const resendMutation = useMutationRequest({
        endpoint: ApiEndpoints.SEND_OTP,
        onSuccess: (response) => {
            toast({
                variant: "success",
                title: "OTP sent to mail",
            })
        },
    })

    const resendOtp = async () => {
        if (!email) {
            // toast({
            //     variant: "default",
            //     title: "Enter your email address",
            // })
            setTab(tab - 1)
            return
        }

        if (!timer) {
            setTimer(60);
            resendMutation.mutate({ email })
        }
    };

    const mutation = useMutationRequest({
        endpoint: ApiEndpoints.VERIFY_EMAIL,
        onSuccess: (response) => {
            updateState("userSessionState", response)
            if (!timer) setTimer(60);
            toast({
                variant: "success",
                title: "Email verified",
            })
            router.push(AppRoutes.DASHBOARD)
            resetState("signupState")
            // resetState("verifyEmailState")
        },
    })

    function onSubmit(values: z.infer<typeof formSchemaOtpInput>) {
        setTimer(60);
        updateState("verifyEmailState", {
            otp: values.otp,
        });
        mutation.mutate({ email, otp: values.otp });
    }

    return (
        <div className='px-5 h-full justify-center py-14 lg:justify-normal md:px-20 lg:px-40 lg:py-28 flex flex-col items-center gap-8'>
            <p className='text-xl w-[400px] font-semibold'>Verify Email &#128075;</p>

            {email && <div className='w-[400px] hover:cursor-pointer'
                onClick={() => setTab(tab - 1)} >
                <Image
                    alt=''
                    src='/backButton.svg'
                    width={40}
                    height={40}
                    priority
                /></div>}
            <div className='w-[400px] mt-6 font-supreme text-base lowercase'>Please enter the code sent to {email}</div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-9 w-[400px]">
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
                                <FormMessage className='text-xs text-red-500' />
                            </FormItem>
                        )}
                    />

                    <div className='flex flex-col gap-4 items-center'>
                        <GradientButton disabled={mutation.isPending} type='submit' className='font-supreme h-[50px] w-[400px]'>
                            {mutation.isPending ? (<Loader />) : "Verify Code"}
                        </GradientButton>
                        <button
                            type="button"
                            disabled={timer > 0}
                            className={`${timer > 0 ? "opacity-80" : "opacity-100"} first-letter:font-supreme text-primary`}
                            onClick={resendOtp}
                        >
                            Didn&apos;t get a code? <span className='text-purple-500 underline'>Resend</span> in {timer}s
                        </button>
                    </div>
                </form>
            </Form>
        </div>
    );
};

export default TabTwo;
