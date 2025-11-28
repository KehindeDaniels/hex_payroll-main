"use client";

import TabOne from '@/components/forms/verifyEmailTabs/TabOne';
import TabTwo from '@/components/forms/verifyEmailTabs/TabTwo';
import { useMemo, useState } from 'react';


const Signup = () => {
    const [tab, setTab] = useState<number>(1);

    const RenderedTab = useMemo(() => {
        switch (tab) {
            case 0:
                return <TabOne tab={tab} setTab={setTab} />;
            case 1:
                return <TabTwo tab={tab} setTab={setTab} />;
            default:
                return null;
        }
    }, [tab]);

    return <>{RenderedTab}</>;
};

export default Signup;
