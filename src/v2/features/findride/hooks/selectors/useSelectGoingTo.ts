import { useAppSelector } from "@/v2/store";

export const useSelectGoingTo = () => useAppSelector((s) => s.findRideSearch.goingTo);
