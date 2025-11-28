import React, { Suspense } from 'react'
import Oauth from './oauth'

type Props = {}

const Page = (props: Props) => {
    return (
        <Suspense>
            <Oauth />
        </Suspense>)
}

export default Page