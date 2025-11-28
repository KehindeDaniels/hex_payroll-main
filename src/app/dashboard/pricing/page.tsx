"use client"
import { GradientButton } from '@/components/_atoms/GradientButton'
import Heading from '@/components/_atoms/Heading'
import { subscriptionColumns } from '@/components/table/columns/subscriptionColumn'
import { DataTable } from '@/components/table/data-table'
import { Card, CardContent } from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { useMutationRequest } from '@/hooks/useMutateData'
import { useSubscriptionHistory } from '@/services/queries'
import { useGlobalStore } from '@/stores/global-store'
import { ApiEndpoints } from '@/utils/enums/endpoints-enums'
import { format } from 'date-fns'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { RiErrorWarningLine } from 'react-icons/ri'
import { toast } from 'sonner'

const Page = () => {
    const [daysLeft, setDaysLeft] = useState<number>(0);
    const [selectedOption, setSelectedOption] = useState({
        plan: "STARTER",
        duration: "MONTHLY",
        addons: [],
        payment_method: "PAYSTACK",
        price: 7000
    });
    const [paginate, setPaginate] = useState({
        pageIndex: 0,
        pageSize: 10
    })
    const router = useRouter()
    const { userSessionState } = useGlobalStore(state => state)
    const endDate = userSessionState.data.user.company.subscriptions[0]?.end_date
    const subStatus = userSessionState.data.user.company.subscriptions[0]?.status
    const employees = useGlobalStore.getState().userSessionState.data.user.company._count.employees
    const { data, isSuccess, isFetching } = useSubscriptionHistory({
        page: paginate.pageIndex + 1,
        limit: paginate.pageSize,
    })
    const subscriptions = data?.data.results || []

    const calculateDaysLeft = (endDate: string): number => {
        const parsedEndDate = new Date(endDate);
        if (isNaN(parsedEndDate.getTime())) return 0;
        const now = new Date();
        const diffInMilliseconds = parsedEndDate.getTime() - now.getTime();

        return diffInMilliseconds < 0 ? 0 : Math.ceil(diffInMilliseconds / (1000 * 60 * 60 * 24));
    };

    useEffect(() => {
        if (!endDate) return;
        const updateDaysLeft = () => setDaysLeft(calculateDaysLeft(endDate));
        updateDaysLeft();
        const interval = setInterval(updateDaysLeft, 1000 * 60 * 60 * 24); // Update daily
        return () => clearInterval(interval);
    }, [endDate]);


    const handleChange = (value: string) => {
        if (value === "option-one") {
            setSelectedOption({
                plan: "STARTER",
                duration: "MONTHLY",
                addons: [],
                payment_method: "PAYSTACK",
                price: 7000
            });
            return
        }
        setSelectedOption({
            plan: "PAYG",
            duration: "MONTHLY",
            addons: [],
            payment_method: "PAYSTACK",
            price: 500
        })
    };

    const subscriptionMutation = useMutationRequest({
        endpoint: ApiEndpoints.INITIATE_SUBSCRIPTION,
        onSuccess: (response) => {
            toast.success("Subscription Initiated", {
                description: "You will be redirected to the payment page.",
            });

            router.push(response.data.authorization_url);
        },
    });

    const onSubmit = () => {
        subscriptionMutation.mutate({
            plan: selectedOption.plan,
            duration: selectedOption.duration,
            addons: selectedOption.addons,
            payment_method: selectedOption.payment_method,
        })
    };

    return (
        <>
            <div className='grid grid-cols-3 gap-6 mt-6 mb-28 relative'>
                <div className="col-span-2">
                    {daysLeft > 7 ? null : daysLeft > 0 ? (
                        <div className="flex items-center w-full h-12 px-4 py-2 mb-2 bg-[#F3E7FF] text-[#890BFF] text-base rounded-[8px] font-supreme tracking-[0.25px]">
                            <RiErrorWarningLine className="size-4 mr-2" />
                            Your current plan will expire by {format(new Date(endDate!), "dd/MMM/yy")} ({daysLeft} days remaining)
                        </div>
                    ) : null}

                    {!endDate &&
                        <div className="flex items-center w-full h-12 px-4 py-2 mb-2 bg-[#F3E7FF] text-[#890BFF] text-base rounded-[8px] font-supreme tracking-[0.25px]">
                            <RiErrorWarningLine className="size-4 mr-2" />
                            Your plan has expired! Choose a new plan to continue using Hex
                        </div>}

                    <div className='border rounded-[8px]'>
                        <div className='py-[22px] px-6 w-full'>
                            <div className='borde flex justify-between'>
                                <div className="gap-3 flex items-center">
                                    <p className='text-base xl:text-2xl font-bold'>Choose your plan</p>

                                    <Select defaultValue="ngn">
                                        <SelectTrigger className="w-[100px] xl:w-[159px]">
                                            <SelectValue placeholder="Currency" />
                                        </SelectTrigger>
                                        <SelectContent className="flex justify-center">
                                            <SelectGroup>
                                                <SelectLabel>Currency</SelectLabel>
                                                <SelectItem value="usd">
                                                    <div className="flex items-center gap-2">
                                                        <Image src="/usaflag.svg" width={16} height={16} alt="usa" />
                                                        <span>USD</span>
                                                    </div>
                                                </SelectItem>
                                                <SelectItem value="ngn">
                                                    <div className="flex items-center gap-2">
                                                        <Image src="/nigeriaflag.svg" width={16} height={16} alt="nigeria" />
                                                        <span>NGN</span>
                                                    </div>
                                                </SelectItem>
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>

                                </div>


                                {/* <div
                                    className="flex items-center h-fit gap-4 border rounded-full bg-white">
                                    <span
                                        onClick={handleToggle}
                                        className={`flex text-[10px] justify-center items-center transition-colors cursor-pointer duration-300 w-full md:w-[110px] h-[44px] p-2 rounded-full ${isListSelected
                                            ? "text-white bg-[#0A0535]"
                                            : "text-[#848199]"
                                            }`}
                                    >
                                        MONTHLY
                                    </span>
                                    <span
                                        onClick={handleToggle}
                                        className={`flex text-[10px] justify-center items-center transition-colors cursor-pointer duration-300 w-full md:w-[110px] h-[44px] p-2 rounded-full  ${isListSelected
                                            ? "text-[#848199] bg-white"
                                            : "text-white bg-[#0A0535]"
                                            }`}
                                    >
                                        YEARLY
                                    </span>
                                </div> */}
                            </div>
                        </div>

                        <RadioGroup
                            defaultValue="option-one"
                            className='w-full gap-0'
                            value={selectedOption.plan === "STARTER" ? "option-one" : "option-two"}
                            onValueChange={handleChange}
                        >
                            <label
                                htmlFor="option-one"
                                className="flex items-start gap-4 p-6 border-b cursor-pointer">
                                <RadioGroupItem value="option-one" id="option-one" />
                                <div className='flex justify-between w-full gap-4 xl:gap-0'>
                                    <div className='max-w-[31.5rem]'>
                                        <p className='text-[#131313] text-2xl font-semibold'>Starter</p>
                                        <p className='text-[#616161] text-base font-supreme'>Ideal for small teams or startups looking to streamline HR processes. Get essential tools to manage employee records, payroll, and performance, all in one place.</p>
                                        <ul className='mt-3 list-disc list-inside flex flex-col gap-1 text-[#929292] font-supreme'>
                                            <li>Talent onboarding</li>
                                            <li>20 employees</li>
                                            <li>Automated payroll</li>
                                            <li>Analytics</li>
                                            <li>Smart Hiring (AI powered)</li>
                                            <li>1 Administration seat</li>
                                        </ul>
                                    </div>

                                    <div>
                                        <p className='text-base'>Starts at</p>
                                        <p className='text-[#231D4F] text-2xl font-semibold'>₦7000<span className='text-[#848199] text-sm'>/month</span></p>
                                    </div>
                                </div>
                            </label>
                            <label
                                htmlFor="option-two"
                                className="flex items-start gap-4 p-6 bg-[#E7E6ED] border-b cursor-pointer">
                                <RadioGroupItem value="option-two" id="option-two" />
                                <div className='flex justify-between w-full gap-4 xl:gap-0'>
                                    <div className='max-w-[31.5rem]'>
                                        <p className='text-[#131313] text-2xl flex items-center font-semibold'>Premium <span className='bg-[#100146] px-2 py-1 text-white rounded-[4px] ml-2 text-xs'>Recommended</span></p>
                                        <p className='text-[#616161] text-base font-supreme'>Ideal for small teams or startups looking to streamline HR processes. Get essential tools to manage employee records, payroll, and performance, all in one place.</p>
                                        <ul className='mt-3 list-disc list-inside flex flex-col gap-1 text-[#929292] font-supreme'>
                                            <li>Unlimited employees</li>
                                            <li>Talent onboarding</li>
                                            <li>Automated payroll</li>
                                            <li>Analytics</li>
                                            <li>Unlimited integration</li>
                                            <li>Hiring</li>
                                            <li>1 Administration seat</li>
                                            <li>Schedule and have your meetings</li>
                                            <li>Record interviews for team review</li>
                                            <li>All add-ons included</li>
                                        </ul>
                                    </div>

                                    <div>
                                        <p className='text-base'>Starts at</p>
                                        <p className='text-[#231D4F] text-2xl font-semibold'>₦500<span className='text-[#848199] text-sm'>/employee/month</span></p>
                                    </div>
                                </div>
                            </label>
                        </RadioGroup>

                        <div className='p-6'>
                            <p className='w-fit'>Add-ons</p>
                            <div className='flex gap-6 mt-3'>
                                <Card>
                                    <CardContent className='p-0'>
                                        <div className='p-5 '>
                                            <div className="flex flex-col gap-1">
                                                <p className='text-[#131313] text-base font-semibold'>Advanced Reporting & Analytics</p>
                                                <p className='text-[#424242] text-xs'>Conduct background checks on employees either before extending an offer or as part of the onboarding processafter hiring</p>
                                            </div>
                                            <div className='flex justify-between mt-4'>
                                                {/* <p className='text-[#231D4F] text-3xl text-gradient font-semibold'>$30<span className='text-[#848199] text-sm'>/month</span></p> */}
                                                <GradientButton className="text-white text-xs px-2 py-1">Coming Soon</GradientButton>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardContent className='p-0'>
                                        <div className='p-5 '>
                                            <div className="flex flex-col gap-1">
                                                <p className='text-[#131313] text-base font-semibold'>Customizable Employee Profiles</p>
                                                <p className='text-[#424242] text-xs'>Go beyond the CV by conducting comprehensive code interviews to access practical skill and problem-solving abilities</p>
                                            </div>
                                            <div className='flex justify-between mt-4'>
                                                {/* <p className='text-[#231D4F] text-3xl text-gradient font-semibold'>$12<span className='text-[#848199] text-sm'>/month</span></p> */}
                                                <GradientButton className="text-white text-xs px-2 py-1">Coming Soon</GradientButton>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="shadow-md rounded-[8px] h-fit sticky top-6 self-start w-full" >
                    <div className='bg-[#0B0527] rounded-tr-[8px] rounded-tl-[8px] pl-6 py-9 font-bold text-2xl text-white'>
                        Hex {selectedOption.plan}
                    </div>

                    <div className='px-4 pt-4 flex flex-col gap-4'>
                        <p className="font-bold text-2xl">Subscription</p>

                        <div>
                            <div className='flex justify-between font-semibold text-base'>
                                <p>{selectedOption.plan} Plan</p>
                                <p>₦{selectedOption.price}</p>
                            </div>
                            {selectedOption.plan === "PAYG" &&
                                <div className='flex justify-between font-semibold text-base'>
                                    <p>Total employees</p>
                                    <p> {employees}</p>
                                </div>
                            }

                            <Separator className='my-6' />

                            <div className="flex flex-col gap-4">
                                <div className='flex justify-between font-semibold text-base'>
                                    <p>Subtotal</p>
                                    <p>₦{selectedOption.plan === "PAYG" ? selectedOption.price * employees : selectedOption.price}</p>
                                </div>

                                {/* <div className='flex justify-between font-semibold text-base'>
                                <p>VAT</p>
                                <p>₦{selectedOption.vat}</p>
                            </div> */}
                            </div>
                        </div>

                        <Separator className='my-6' />

                        <div className='flex justify-between font-bold text-2xl'>
                            <p>Total</p>
                            <p>₦{selectedOption.plan === "PAYG" ? selectedOption.price * employees : selectedOption.price}</p>
                        </div>
                        <div className='flex justify-center mt-24 mb-6'>
                            <GradientButton
                                type='button'
                                onClick={onSubmit}
                                className="bg-custom-gradient text-white rounded-[5px] relative overflow-hidden w-full px-6 py-3 text-base h-12 flex justify-center items-center font-supreme">
                                Check Out
                            </GradientButton>
                            {/* <Dialog>
                                <DialogTrigger
                                    type='button'
                                    className="bg-custom-gradient text-white rounded-[5px] relative overflow-hidden w-full px-6 py-3 text-base h-12 flex justify-center items-center font-supreme">
                                    Check Out
                                </DialogTrigger>
                                <SubscriptionModal plan={selectedOption.plan} />
                            </Dialog> */}
                        </div>

                    </div>
                </div>
            </div>
            <div className='mt-12 mb-12'>
                <Heading size="md" alignment="left" as="h3" className="font-medium text-[1.4rem] mb-2">
                    Subscription history
                </Heading>
                <DataTable
                    pagination={paginate}
                    setPagination={(updater: any) =>
                        setPaginate((prev: any) =>
                            typeof updater === "function" ? updater(prev) : updater
                        )}
                    columns={subscriptionColumns}
                    data={subscriptions}
                    count={data?.data.totalResults}
                    isPending={isFetching}
                />
            </div>
        </>
    )
}

export default Page