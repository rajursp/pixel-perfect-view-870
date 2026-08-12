/** UI-ready ride card model rendered on Available Rides. */
export type RideCardModel = {
  id: string;
  routeLabel: string;
  pricePerSeat: number;
  currency: string;
  priceLabel: string;
  scheduleLabel: string;
  seatsLabel: string;
  vehicleLabel: string;
  hostLabel: string;
  verifiedLabel: string;
  tags: string[];
  rideIdLabel: string;
  rideNumber: string;
};
