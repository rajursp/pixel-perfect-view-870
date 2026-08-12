import { useAppSelector } from "@/v2/store";

export const useSelectLeavingFrom = () => useAppSelector((s) => s.findRideSearch.leavingFrom);
