import { Provider } from "react-redux";
import type { ReactNode } from "react";
import { store } from "@/v2/store";

export function V2StoreProvider({ children }: { children: ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
}
