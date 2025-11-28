import { toast } from '@/hooks/use-toast';
import { useMutationRequest } from '@/hooks/useMutateData';
import { ApiEndpoints } from '@/utils/enums/endpoints-enums';
import { X } from 'lucide-react';
import Image from "next/image";
import { useRouter } from 'next/navigation';
import { FaChevronRight } from 'react-icons/fa6';
import { DialogClose, DialogContent, DialogHeader, DialogTitle, } from '../ui/dialog';
import Loader from '../_atoms/Loader';

type Props = {
    plan: string
}

const SubscriptionModal = ({ plan }: Props) => {

    const router = useRouter();
    const subscriptionMutation = useMutationRequest({
        endpoint: ApiEndpoints.INITIATE_SUBSCRIPTION,
        onSuccess: (response) => {
            toast({
                variant: "success",
                title: "Subscription Initiated",
                description: "You will be redirected to the payment page.",
            });
            router.push(response.data.authorization_url);
        },
    });

    const paymentMethods = [
        // {
        //     id: 1,
        //     bankName: "Guarantee Trust Bank",
        //     lastDigits: "5199 **** 9898",
        //     label: "Card",
        //     iconUrl: "/GTBank_logo.svg",
        // },
        // {
        //     id: 2,
        //     bankName: "Polaris Bank",
        //     lastDigits: "20****26",
        //     label: "Bank Account",
        //     iconUrl: "/polaris.svg",
        // },
        // {
        //     id: 3,
        //     bankName: "Paypal",
        //     label: "",
        //     iconUrl: "/paypal.svg",
        // },
        // {
        //     id: 4,
        //     bankName: "Stripe",
        //     label: "",
        //     iconUrl: "/stripe.svg",
        // },
        {
            id: 5,
            bankName: "Paystack",
            label: "",
            iconUrl: "/paystack.svg",
            payment_method: "PAYSTACK"
        },
    ];

    const onSubmit = () => {
        subscriptionMutation.mutate({
            plan_id: plan,
            payment_method: "PAYSTACK",
        });
    };

    return (
        <DialogContent className='bg-white px-14 py-11 w-fit overflow-auto'>
            <DialogHeader className='flex flex-row justify-between items-center'>
                <div />
                <DialogTitle className='w-fit flex items-center'>
                    Select Checkout Method
                </DialogTitle>
                <DialogClose
                    className='justify-end focus:outline-none'>
                    <X className='size-6' />
                </DialogClose>
            </DialogHeader>
            <div className="space-y-4 w-[400px] h-fit my-12">
                {paymentMethods.map((method) => (
                    <button
                        key={method.id}
                        onClick={() => onSubmit()}
                        className="flex w-full items-center h-[84px] justify-between bg-white p-4 rounded-lg border hover:bg-gray-100 transition pointer-click"
                    >
                        <div className="flex justify-between items-center space-x-4">
                            <Image
                                height={50}
                                width={50}
                                src={method.iconUrl}
                                alt={`${method.bankName} logo`}
                                className="w-[50px] h-[50px] border rounded-full"
                            />
                            <div>
                                <h3 className="text-sm font-medium text-gray-800">
                                    {method.bankName}
                                </h3>
                            </div>
                            {method.label && (
                                <span className="ml-2 px-2 py-1 text-xs text-[#1B1C1E] bg-[#DAB3FF] rounded-md">
                                    {method.label}
                                </span>
                            )}
                        </div>
                        {subscriptionMutation.isPending ? <div><Loader /></div> : <FaChevronRight className="text-gray-400" />}
                    </button>
                ))}
            </div>

        </DialogContent>

    )
}

export default SubscriptionModal