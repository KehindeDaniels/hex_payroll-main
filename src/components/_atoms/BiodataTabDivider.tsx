import React from 'react'
import Heading from './Heading'

type Props = {
    tab: number
    name: string
}

const BiodataTabDivider = ({ tab, name }: Props) => {
    const BiodataTabs = [{
        title: 'Personal Data',
        tab: 1
    },
    {
        title: 'Documents',
        tab: 2
    },
    {
        title: 'Payment',
        tab: 3
    },
    {
        title: 'Next of Kin',
        tab: 4
    },
    ]


    const dividerStyle = {
        background: "linear-gradient(90deg, #890BFF 0%, #9B1AFD 14.29%, #AB26FB 28.57%, #B932FA 42.86%, #C63EF8 57.14%, #DD55F7 85.71%, #E761F6 100%)",
    };
    return (
        <div className='w-full mb-8 md:mb-4 flex flex-col gap-6'>
            <div>
                <p className="capitalize font-bold text-2xl w-full text-center">
                    {name} Employee Biodata
                </p>
            </div>
            <section className='flex justify-center items-center px-2'>
                {BiodataTabs.map((tabs, i) => (
                    <div key={i} className='flex justify-center items-center'>
                        <div className='grid place-items-center'>
                            <div className={`w-11 grid place-items-center text-lg h-11 border-2 rounded-full ${tab >= i ? 'border-purple-800' : ''} `}>{tabs.tab}</div>
                            <p className={`hidden md:flex text-sm lg:text-lg ${tab >= i ? 'text-purple-800' : ''}`}>{tabs.title}</p>
                        </div>
                        {i < BiodataTabs.length - 1 && <div style={tab >= i + 1 ? dividerStyle : {}} className='w-14 h-[1px] bg-gray-400 mx-2 lg:mb-5 sm:w-28' />}
                    </div>
                ))}

            </section>
        </div>
    )
}

export default BiodataTabDivider