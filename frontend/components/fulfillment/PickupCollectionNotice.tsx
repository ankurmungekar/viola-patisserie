import { STORE_PICKUP_COLLECTION_MESSAGE } from "@/lib/fulfillment/method";

interface PickupCollectionNoticeProps {
  className?: string;
}

export function PickupCollectionNotice({
  className = "",
}: PickupCollectionNoticeProps) {
  return (
    <p
      className={`rounded border border-viola-border bg-viola-topbar/40 px-4 py-3 text-base leading-5 tracking-viola-wide text-viola-text ${className}`}
    >
      {STORE_PICKUP_COLLECTION_MESSAGE}
    </p>
  );
}