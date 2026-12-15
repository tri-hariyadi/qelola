import { cn } from '@client/lib/utils';
import { TransactionTable } from '@client/qelolafin/components';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@uicomponents/tabs';

const triggerStyle = cn(
  'flex-0 group-data-[variant=line]/tabs-list:after:bg-theme-bg-default',
  'data-active:text-theme-txt-default data-active:hover:text-theme-txt-default',
  'dark:data-active:text-theme-txt-default dark:data-active:hover:text-theme-txt-default',
);

type TransactionTabsContentProps = Readonly<{
  data: Array<{
    account: {
      id: string;
      name: string;
      balance: number;
      account_name: string;
      account_number: string;
      hex_color: string;
    };
    transactions: Array<{
      id: string;
      accountId: string;
      categoryId: string;
      type: string;
      date: string;
      amount: number;
      purpose: string;
      note: string;
      createdAt: string;
      updatedAt: string;
      account: null;
      category: {
        name: string;
        image_url: string;
        userId: string;
        description: string;
        isGeneral: boolean;
      };
      summary: Any;
    }>;
  }>;
}>;

const TransactionTabsContent = ({ data }: TransactionTabsContentProps) => {
  return (
    <Tabs defaultValue="bri" className="w-full">
      <TabsList
        variant="line"
        className="w-full justify-start h-auto bg-transparent p-0 border-b border-border-gray-soft rounded-none gap-6"
      >
        {data.map(({ account }) => (
          <TabsTrigger key={`tabs-${account.name}`} value={account.name} className={triggerStyle}>
            <span className="title-sm-smbold">{account.name}</span>
          </TabsTrigger>
        ))}
      </TabsList>

      {data.map(({ account, transactions }) => {
        return (
          <TabsContent key={`tab-content-${account.name}`} value={account.name} className="mt-8.25">
            <div className="flex gap-4.5 px-6 py-5 mb-5  bg-text-black-soft-alt dark:bg-dark-secondary rounded-[16px]">
              <div className="flex items-center flex-1 gap-4.5">
                <div className="h-10 w-10 aspect-square bg-theme-bg-default rounded-full flex justify-center items-center">
                  <span className="title-sm-mid text-white">
                    {account.name.charAt(0).toUpperCase()}
                  </span>
                </div>

                <div className="flex-1">
                  <span className="block title-md-smbold text-theme-primitive-700">
                    {account.name}
                  </span>
                  <span className="block title-sm-smbold text-theme-txt-default">
                    {account.balance}
                  </span>
                </div>
              </div>

              <div className="px-3 py-1 bg-bg-success-soft rounded-full self-baseline">
                <span className="body-md-mid text-text-success-badge">savings</span>
              </div>
            </div>

            <TransactionTable />
          </TabsContent>
        );
      })}
    </Tabs>
  );
};

export default TransactionTabsContent;
