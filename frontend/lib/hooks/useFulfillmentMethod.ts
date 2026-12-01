"use client";

import { useCallback, useEffect, useState } from "react";
import {
  FULFILLMENT_METHOD_STORAGE_KEY,
  readFulfillmentMethod,
  writeFulfillmentMethod,
  type FulfillmentMethod,
} from "@/lib/fulfillment/method";

export function useFulfillmentMethod() {
  const [method, setMethod] = useState<FulfillmentMethod>("delivery");

  useEffect(() => {
    setMethod(readFulfillmentMethod());

    function handleStorage(event: StorageEvent) {
      if (event.key !== FULFILLMENT_METHOD_STORAGE_KEY) {
        return;
      }
      setMethod(readFulfillmentMethod());
    }

    function handleCustom(event: Event) {
      const detail = (event as CustomEvent<FulfillmentMethod>).detail;
      if (detail === "delivery" || detail === "pickup") {
        setMethod(detail);
      }
    }

    window.addEventListener("storage", handleStorage);
    window.addEventListener("viola:fulfillment-method-changed", handleCustom);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("viola:fulfillment-method-changed", handleCustom);
    };
  }, []);

  const setFulfillmentMethod = useCallback((next: FulfillmentMethod) => {
    writeFulfillmentMethod(next);
    setMethod(next);
  }, []);

  return {
    method,
    isDelivery: method === "delivery",
    isPickup: method === "pickup",
    setFulfillmentMethod,
  };
}