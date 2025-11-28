"use client";

import TabOne from '@/components/forms/signupTabs/TabOne';
import TabThree from '@/components/forms/signupTabs/TabThree';
import TabTwo from '@/components/forms/signupTabs/TabTwo';
import { useMemo, useState } from 'react';


const Signup = () => {
    const [tab, setTab] = useState<number>(0);

    const RenderedTab = useMemo(() => {
        switch (tab) {
            case 0:
                return <TabOne tab={tab} setTab={setTab} />;
            case 1:
                return <TabTwo tab={tab} setTab={setTab} />;
            case 2:
                return <TabThree tab={tab} setTab={setTab} />;
            default:
                return null;
        }
    }, [tab]);

    return <>{RenderedTab}</>;
};

export default Signup;
