"use client";

import { useAccount } from "wagmi";
import { USDC_ADDRESS } from "@/lib/tokens";
import PageGate from "@/components/app/PageGate";
import { Card } from "@/components/app/ui";
import { GrowthCard, useVault } from "@/components/app/growth";

export default function GrowthPage() {
  const { address, chain } = useAccount();
  const usdcAddress = chain ? USDC_ADDRESS[chain.id] : undefined;
  const vault = useVault({ address, chain });

  return (
    <PageGate
      title="Growth"
      subtitle="Your balance grows because of the asset it is held in."
    >
      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <GrowthCard vault={vault} usdcAddress={usdcAddress} />

        <Card>
          <p className="text-[15px] font-semibold text-ink">
            What this becomes on mainnet
          </p>
          <p className="mt-2 text-sm text-body">
            On Base mainnet the balance sits in a yield-bearing stablecoin
            (sUSDS or sDAI). You hold the asset, and the asset itself grows.
            Nothing is lent out on your behalf, and Hulli does not pay you a
            rate.
          </p>
          <p className="mt-3 text-sm text-body">
            That distinction matters: a product that promises a rate is a
            different, regulated thing. Hulli only ever puts your money in an
            asset that appreciates, and you can take it out whenever you like.
          </p>
          <div className="mt-5 rounded-xl bg-chrome px-4 py-3">
            <p className="text-xs text-muted">
              The contract on this page is a testnet stand-in so the mechanics
              are real and inspectable. The yield assets it stands in for only
              exist on mainnet.
            </p>
          </div>
        </Card>
      </div>
    </PageGate>
  );
}
