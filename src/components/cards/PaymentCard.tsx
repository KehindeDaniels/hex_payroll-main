import React from 'react'

type Props = {}

const PaymentCard = ({ description, amount }: { description: string, amount: string }) => {
    return (
        <div
            style={{
                background: "linear-gradient(2.7deg, #0B0527 6.69%, #181C1E 106.68%)",
            }}
            className='w-[180px] rounded-[8px] px-[14px] py-[10px] text-white'
        >
            <div className='text-sm tracking-[0.15px] mb-4'>{description}</div>
            <div className='font-semibold text-base'>N{amount}</div>

        </div>
    )
}

export default PaymentCard