"use client"
import CompanyDetails from '@/components/forms/settingsForms/CompanyDetails';
import DefaultSettings from '@/components/forms/settingsForms/DefaultSettings';
import SetupOffice from '@/components/forms/settingsForms/SetupOffice';
import { FormLoader } from '@/components/skeletonLoaders/EmployeeFormLoader';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useGlobalStore } from '@/stores/global-store';
import { useMemo } from 'react';
const Settings = () => {
  // const { data: user } = useGetUser()

  const { userSessionState } = useGlobalStore((s) => s)
  const company = userSessionState.data.user.company

  const tabs = useMemo(() => [
    { value: "company_settings", label: "Company Settings", content: <CompanyDetails company={company} /> },
    { value: "default_settings", label: "Default Settings", content: <DefaultSettings company={company} /> },
    { value: "setup_office", label: "Set Up Office", content: <SetupOffice company={company} /> },
  ], [company]);

  return (
    <div className="flex gap-4 w-full h-full flex-1 pt-[10px] mt-8 lg:mt-0">
      <Tabs defaultValue={tabs[0].value} className="flex flex-col w-full gap-[34px] bg-none h-full">
        <TabsList className="flex justify-start items-start gap-6 w-full bg-transparent">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="data-[state=active]:shadow-none text-base leading-6 font-semibold text-dark-100 shadow-none aria-selected:border-b-black aria-selected:text-black aria-selected:border-b-2"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} className="w-full h-full">
            {company ? tab.content : <FormLoader />}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}

export default Settings