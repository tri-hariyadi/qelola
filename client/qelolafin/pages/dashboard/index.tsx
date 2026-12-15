import { LayoutHeader } from '@client/qelolafin/components';
import { Button } from '@uicomponents/button';

import { BalanceCard, TransactionTabsContent } from './components';

const LastItemTransaction = [
  {
    account: {
      id: 'G1zDNUUw4bgu29aGDrqD',
      name: 'BRI',
      balance: 2247500,
      account_name: 'Tri Hariyadi',
      account_number: '0529 0102 0767 509',
      hex_color: '#ED7467',
    },
    transactions: [
      {
        id: '8BC4hzHpcNKZLHuPRKtU',
        accountId: 'G1zDNUUw4bgu29aGDrqD',
        categoryId: 'sWppqLSNO5tI0Rk1osUT',
        type: 'expense',
        date: '2026-09-30T08:02:00.000Z',
        amount: 752500,
        purpose: 'Bayar uang kost',
        note: 'Bayar pake bri aja sih',
        createdAt: '2026-09-30T08:11:42.163Z',
        updatedAt: '2026-09-30T08:14:06.440Z',
        account: null,
        category: {
          name: 'Subscription',
          image_url: 'https://vercel.com/public/cat3',
          userId: 'ocm0GlSx6jTRUMqrYAC5YTP4NT92',
          description: '',
          isGeneral: false,
        },
        summary: null,
      },
    ],
  },
  {
    account: {
      id: 'PL1GyX3MEOjym1teNIez',
      name: 'BCA',
      balance: 78000000,
      account_name: 'Tri Hariyadi',
      account_number: '22334411999',
      hex_color: '#579BF8',
    },
    transactions: [],
  },
];

const Dashboard = () => {
  return (
    <div className="flex justify-center">
      <div className="w-full max-w-5xl mb-8">
        <LayoutHeader
          title={
            <span className="headline-sm-smbold">
              <span>Welcome, </span>
              <span className="text-theme-txt-default">Tri</span>
            </span>
          }
          description="Access & manage your account and transactions efficiently."
        />

        <div className="flex flex-col gap-8 w-full">
          <BalanceCard />

          <div className="flex items-center">
            <span className="title-md-smbold flex-1">Recent Transactions</span>
            <Button
              variant="outline"
              className="rounded-[8px] border-border-gray-soft dark:border-border-gray-soft"
            >
              <span className="body-lg-smbold text-text-black-300 dark:text-text-black-soft-alt">
                View All
              </span>
            </Button>
          </div>

          <TransactionTabsContent data={LastItemTransaction} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
