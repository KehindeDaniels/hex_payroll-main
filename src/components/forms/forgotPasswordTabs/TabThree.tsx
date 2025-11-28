"use client"

import { useToast } from '@/hooks/use-toast'
import { useMutationRequest } from '@/hooks/useMutateData'
import { useGlobalStore } from '@/stores/global-store'
import { formSchemaForgotPasswordThree } from '@/schema/forgot-password.schema'
import { ApiEndpoints } from '@/utils/enums/endpoints-enums'
import { AppRoutes } from '@/utils/enums/routes-enums'
import { zodResolver } from '@hookform/resolvers/zod'
import { EyeClosedIcon, EyeOpenIcon } from '@radix-ui/react-icons'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { GradientButton } from '../../_atoms/GradientButton'
import Loader from '../../_atoms/Loader'
import TabDivider from '../../_atoms/TabDivider'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../../ui/form'
import { Input } from '../../ui/input'

type TabThreeProps = {
    tab: number
};

const TabThree = ({ tab, }: TabThreeProps) => {
    const [showPassword, setShowPassword] = useState(false)
    const router = useRouter()
    const { updateState, forgotPasswordState, resetState } = useGlobalStore((state) => state);
    const { email, otp, password, confirm_password } = forgotPasswordState
    const { toast } = useToast()
    const form = useForm<z.infer<typeof formSchemaForgotPasswordThree>>({
        resolver: zodResolver(formSchemaForgotPasswordThree),
        defaultValues: {
            password,
            confirm_password
        },
    });

    const resetPasswordMutation = useMutationRequest({
        endpoint: ApiEndpoints.RESET_PASSWORD,
        onSuccess: (response) => {
            updateState("userSessionState", response)
            toast({
                variant: "success",
                title: "Password updated successfully",
            })
            resetState("forgotPasswordState")
            router.push(AppRoutes.DASHBOARD)
        },
    });

    function onSubmit(values: z.infer<typeof formSchemaForgotPasswordThree>) {
        updateState("forgotPasswordState", {
            password: values.password,
            confirm_password: values.confirm_password,
        });

        resetPasswordMutation.mutate({ email, password: values.password, otp });

    }

    return (
        <section className='pt-28 px-[159px] h-full flex justify-center'>
            <div className='w-fit h-fit'>
                <p className='text-[22px] w-[400px] mb-10 font-semibold'>Create New Password</p>
                <TabDivider tab={tab} />
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className='mt-10 h-fit w-[401px]'>
                        <div className='flex flex-col gap-6 h-fit w-[400px]'>
                            <FormField
                                control={form.control}
                                name="password"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className='font-semibold'>Password</FormLabel>
                                        <FormControl >
                                            <div className='relative'>
                                                <Input type={showPassword ? 'text' : 'password'}
                                                    className='px-4 py-6 h-[50px] w-[400px]' placeholder="Enter your password" {...field} />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    className="absolute right-5 top-[50%] transform -translate-y-1/2"
                                                >
                                                    {showPassword ? (
                                                        <EyeClosedIcon className="h-5 w-5 text-gray-500" />
                                                    ) : (
                                                        <EyeOpenIcon className="h-5 w-5 text-gray-500" />
                                                    )}
                                                </button>
                                            </div>
                                        </FormControl>
                                        <FormMessage className='text-red-500 ' />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="confirm_password"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className='font-semibold'>Confirm Password</FormLabel>
                                        <FormControl >
                                            <div className='relative'>
                                                <Input type={showPassword ? 'text' : 'password'}
                                                    className='px-4 py-6 h-[50px] w-[400px]' placeholder="Re-enter your password"
                                                    {...field} />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    className="absolute right-5 top-[50%] transform -translate-y-1/2"
                                                >
                                                    {showPassword ? (
                                                        <EyeClosedIcon className="h-5 w-5 text-gray-500" />
                                                    ) : (
                                                        <EyeOpenIcon className="h-5 w-5 text-gray-500" />
                                                    )}
                                                </button>
                                            </div>
                                        </FormControl>
                                        <FormMessage className='text-red-500 ' />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <div className='mt-11 flex flex-col w-[400px] items-center'>
                            <GradientButton type='submit' className='font-supreme h-[50px] w-[400px]'>
                                {resetPasswordMutation.isPending ? <Loader /> : "Finish"}
                            </GradientButton>
                        </div>
                    </form>
                </Form>
            </div>
        </section>

    );
};


export default TabThree