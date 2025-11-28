"use client";

import { GradientButton } from '@/components/_atoms/GradientButton';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useMutationRequest } from '@/hooks/useMutateData';
import { useGlobalStore } from '@/stores/global-store';
import { ApiEndpoints } from '@/utils/enums/endpoints-enums';
import { AppRoutes } from '@/utils/enums/routes-enums';
import { formSchemaSignupTwo } from '@/schema/signup.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { toast } from 'sonner';

const Oauth = () => {
    const router = useRouter()
    const resetFields = useGlobalStore((state) => state.resetState)
    const signupState = useGlobalStore((state) => state.signupState);
    const searchParams = useSearchParams()
    const provider = searchParams.get("provider")
    const provider_id = searchParams.get("provider_id")
    const { company_name, industry, website } = signupState
    const form = useForm<z.infer<typeof formSchemaSignupTwo>>({
        resolver: zodResolver(formSchemaSignupTwo),
        defaultValues: {
            company_name,
            industry,
            website
        },
    });


    const signupMutation = useMutationRequest({
        endpoint: ApiEndpoints.GOOGLE_SIGNUP,
        onSuccess: () => {
            toast.success('Error downloading CSV', {
                description: "Welcoome to Hex",
            })
            resetFields("signupState")
            router.push(AppRoutes.LOGIN);
        },
    });


    async function onSubmit(values: z.infer<typeof formSchemaSignupTwo>) {
        if (provider && provider_id) {
            const signupData = {
                provider_name: provider,
                provider_id,
                website: values.website,
                industry: values.industry,
                company_name: values.company_name,
            };

            const signupResponse = signupMutation.mutate(signupData);
        }
    }

    return (
        <section className='pt-28 px-[159px] h-full flex justify-center'>
            <div className='w-fit h-fit'>
                <p className='w-[400px] mb-10 font-semibold'>A little about your Company? &#129300;</p>
                <div style={{
                    background: "linear-gradient(90deg, #890BFF 0%, #9B1AFD 14.29%, #AB26FB 28.57%, #B932FA 42.86%, #C63EF8 57.14%, #DD55F7 85.71%, #E761F6 100%)",
                }} className=" h-[2px] rounded-full" />

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className='mt-6 h-[456px] w-[401px]'>
                        <div className='flex flex-col gap-6 h-fit w-[400px]'>
                            <FormField
                                control={form.control}
                                name="company_name"
                                render={({ field }) => (
                                    <FormItem className='h-fit'>
                                        <FormLabel className='font-semibold h-6'>Company Name</FormLabel>
                                        <FormControl>
                                            <Input type='text' className='h-[50px] w-[400px]' placeholder="My company name" {...field} />
                                        </FormControl>
                                        <FormMessage className='text-red-500' />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="industry"
                                render={({ field }) => (
                                    <FormItem className='w-[400px]'>
                                        <FormLabel>Departments</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger className='w-[400px] h-[50px]'>
                                                    <SelectValue placeholder="Select a department" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent className='bg-white'>
                                                <SelectItem value="ENGINEERING">Engineering</SelectItem>
                                                <SelectItem value="TECHNOLOGY">Technology</SelectItem>
                                                <SelectItem value="MEDICINE">Medicine</SelectItem>
                                                <SelectItem value="CONSTRUCTION">Construction</SelectItem>
                                                <SelectItem value="OTHERS">Others</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage className='text-xs text-red-500' />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="website"
                                render={({ field }) => (
                                    <FormItem className='h-[82px]'>
                                        <FormLabel className='font-semibold h-6'>Website</FormLabel>
                                        <FormControl >
                                            <Input type='text'
                                                className='px-4 py-6 h-[50px] w-[400px]' placeholder="https://example.com" {...field} />
                                        </FormControl>
                                        <FormMessage className='text-red-500 ' />
                                    </FormItem>
                                )}
                            />
                        </div>


                        <div className={`mt-11 flex flex-col w-[400px] items-center`}>
                            <GradientButton type='submit' className='font-supreme h-[50px] w-[400px]'>
                                Finish
                            </GradientButton>
                        </div>

                        <div className="mt-11 text-[#1B1C1E] text-base font-semibold text-center w-[400px]">
                            Already have have an account?
                            <Link
                                href={AppRoutes.LOGIN}
                                className="ml-1 bg-gradient-to-r from-[#890BFF] via-[#AB26FB] to-[#E761F6] bg-clip-text text-transparent"
                            >
                                Sign in
                            </Link>
                        </div>
                    </form>
                </Form>
            </div>
        </section>
    );
};

export default Oauth;


