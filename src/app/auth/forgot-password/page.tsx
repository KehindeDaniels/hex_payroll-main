"use client";

import TabOne from '@/components/forms/forgotPasswordTabs/TabOne';
import TabThree from '@/components/forms/forgotPasswordTabs/TabThree';
import TabTwo from '@/components/forms/forgotPasswordTabs/TabTwo';
import { useMemo, useState } from 'react';

const Page = () => {
    const [tab, setTab] = useState<number>(0);

    const RenderedTab = useMemo(() => {
        switch (tab) {
            case 0:
                return <TabOne tab={tab} setTab={setTab} />;
            case 1:
                return <TabTwo tab={tab} setTab={setTab} />;
            case 2:
                return <TabThree tab={tab} />;
            default:
                return null;
        }
    }, [tab]);

    return <>{RenderedTab}</>;
};

export default Page;
