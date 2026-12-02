/**
 * Find a Ride FAQ content — SEO / AI-answer optimised.
 * Questions are written the way people actually search and ask assistants,
 * answers are self-contained so they can be quoted as a standalone answer.
 */

export type Faq = { q: string; a: string };
export type FaqGroup = { id: string; title: string; blurb: string; faqs: Faq[] };

export const findRideFaqGroups: FaqGroup[] = [
  {
    id: "searching",
    title: "Searching for a ride",
    blurb: "Four ways to find a seat on Duri, and when to use each one.",
    faqs: [
      {
        q: "How do I find a ride on the Duri ridesharing app?",
        a: "Open Find a Ride, enter your leaving-from and going-to locations, choose the travel date (Today, Tomorrow or a date from the picker) and the number of seats you need, then tap Find a Ride. Duri lists the rides that Hosts have already published on that route so you can pick the one that suits you.",
      },
      {
        q: "What is AI Mode and how does the AI-powered ride search work?",
        a: "AI Mode lets you describe your trip in plain language — for example \"I need a seat from Hyderabad to Vijayawada early tomorrow morning under ₹800\" — and the Duri AI agent turns that into a structured search, ranks the matching rides and explains why each one fits. AI Mode is available in the Duri mobile app only; on the web you can use Easy Mode, Host phone search or Ride ID search.",
      },
      {
        q: "Can I search for a ride by the Host's phone number?",
        a: "Yes. If you already know your Host — a colleague, neighbour or someone you have travelled with before — use the \"I know my Rider\" option in the Duri app and enter their phone number. Duri shows the rides that Host has published so you can book a familiar ride in a couple of taps.",
      },
      {
        q: "Someone shared a Ride ID with me. How do I open that exact ride?",
        a: "Use the \"I have a Ride ID\" option and paste the ID (for example DR-48211). Duri opens that specific ride directly, which is the quickest way to join a ride a friend, family member or colleague has shared with you.",
      },
      {
        q: "How do I sort and filter ride results to get the cheapest or earliest ride?",
        a: "On the results page you can sort and filter by departure time, per-seat cost contribution, seats available, Host verification and instant-book availability, so you can pick the ride that is closest to your pickup point, earliest to depart or lowest in cost.",
      },
      {
        q: "What happens if there is no ride on my route?",
        a: "Save your search criteria — route, date, time window and seats. Duri keeps matching in the background, notifies Hosts travelling that corridor about your demand, and alerts you as soon as a ride matches your saved criteria. You do not have to keep searching manually.",
      },
      {
        q: "Does Duri show exact matches only?",
        a: "No. Duri shows exact route matches, suggested rides with a similar route or timing, and en-route rides where your pickup and drop fall along the Host's planned journey. That widens your options without inventing availability.",
      },
      {
        q: "Can I find a ride outside my city or country?",
        a: "Yes. Duri is not restricted to a single city or region — you can find a ride anywhere in the world where the Duri community has published rides. Availability simply depends on Hosts publishing journeys on that route.",
      },
    ],
  },
  {
    id: "booking",
    title: "Booking, seats and approval",
    blurb: "How a booking is confirmed, seat choice and pickup points.",
    faqs: [
      {
        q: "Is every Duri ride confirmed instantly?",
        a: "No. Some rides are instant book and are confirmed immediately, while others require Host approval. Each ride card carries a tag showing which type it is, so you know before you book whether you will get an instant confirmation or wait for the Host to accept.",
      },
      {
        q: "Can I choose which seat I sit in?",
        a: "Yes. Where the Host has enabled seat selection you can pick the seat you are most comfortable in — for example a window seat or a front seat — during booking.",
      },
      {
        q: "Can I choose my own pickup and drop points?",
        a: "Yes. You can set the pickup and drop locations that suit you along the Host's route, subject to the Host's confirmation, so you are not tied to one fixed boarding point.",
      },
      {
        q: "How do I pay for a Duri ride?",
        a: "You pay your share of the trip cost in the app. Duri is cost sharing between co-travellers, so what you pay is a contribution towards the Host's travel costs such as fuel and tolls — not a commercial fare.",
      },
      {
        q: "Can I book a return ride quickly?",
        a: "Yes. The Find a Ride dashboard shows your previous rides so you can rebook the same route in the opposite direction — a common return-trip shortcut — without re-entering all the details.",
      },
      {
        q: "What are daily commute rides and how do I set one up?",
        a: "Some rides are tagged as daily commute rides. Choosing one lets you set up a recurring commute — your home and office locations, departure and return times and weekly schedule — so you are matched with the same corridor automatically instead of booking every single day.",
      },
      {
        q: "Where can I see all the rides I have taken?",
        a: "Ride history holds every ride you have booked and completed, with the route, date, Host and cost details, so you can review past trips and rebook your favourites.",
      },
      {
        q: "Which time zone and currency does Duri use?",
        a: "All ride times and cost contributions are displayed in the time zone and currency you selected in Settings, so an intercity or international trip always reads correctly for you.",
      },
    ],
  },
  {
    id: "safety",
    title: "Safety, trust and verification",
    blurb: "Verified Hosts, in-app communication and trip sharing.",
    faqs: [
      {
        q: "Are Duri Hosts verified?",
        a: "Yes. Hosts who publish rides on Duri are verified users. You can also open a Host's profile to read their bio, completed rides and ratings before you decide to book.",
      },
      {
        q: "Is it safe to travel with a Duri Host?",
        a: "Duri is built around verified Hosts, transparent profiles and ratings, in-app communication, trip sharing with your family and support you can reach during travel hours. You choose the Host, see their history and preferences up front, and travel details stay inside the app.",
      },
      {
        q: "Can I contact the Host before booking?",
        a: "Chat and calling open after your booking is made, which keeps personal contact details private until a ride is actually agreed. Before booking you can still review the Host's profile, bio, verification status and ratings.",
      },
      {
        q: "How do I know where my ride is or whether it is delayed?",
        a: "Once booked you can message or call the Host through the app to check the vehicle's whereabouts, boarding point and any delay, so all trip communication stays in one place.",
      },
      {
        q: "Can my family track my Duri ride?",
        a: "Yes. You can share your ride details with friends and family so they can follow the trip and know when you have arrived.",
      },
      {
        q: "Is my Duri trip insured?",
        a: "Trip insurance cover can be opted into during booking. If you select it, the cover applies to that trip — choose it at the booking step rather than after the ride has started.",
      },
      {
        q: "Can I filter rides by companion preferences?",
        a: "Yes. Rides carry preferences such as no smoking, music, luggage allowance and women co-travellers preferred. You can filter the results so only rides compatible with your own preferences are shown.",
      },
    ],
  },
  {
    id: "availability",
    title: "Availability, cancellation and app",
    blurb: "What Duri is not, cancellation etiquette and where to use it.",
    faqs: [
      {
        q: "Is Duri a taxi or cab service?",
        a: "No. Duri rides are not cabs available on demand. Each ride is a journey a Host has already planned for their own personal reasons and is sharing empty seats on. That is why rides appear for specific routes, dates and times rather than instantly on request.",
      },
      {
        q: "When should I cancel a Duri booking?",
        a: "Cancel as early as you can, and at least 4 hours before departure. Last-minute cancellations leave the Host with an empty seat and other Guests without a ride, so early cancellation keeps the community reliable for everyone.",
      },
      {
        q: "Can I find a ride on the Duri website or do I need the app?",
        a: "You can find and book rides on both the web and the app. The app adds push notifications for booking updates, cancellations, Host approvals and ride management, plus AI Mode search — so the app is recommended once you travel regularly.",
      },
      {
        q: "Why does availability change between searches?",
        a: "Duri never manufactures availability. Rides appear only when Hosts publish them and seats are genuinely free, so results change as Hosts publish new journeys and other Guests book seats.",
      },
      {
        q: "Is Duri good for the environment?",
        a: "Yes. Sharing seats in cars that are already making the journey means fewer vehicles on the same route, which cuts fuel use and emissions per traveller — the green mobility idea Duri is built on.",
      },
    ],
  },
];

export const allFindRideFaqs: Faq[] = findRideFaqGroups.flatMap((g) => g.faqs);

/** Top 3 shown inline on the Find a Ride page. */
export const topFindRideFaqs: Faq[] = [
  allFindRideFaqs[0]!,
  findRideFaqGroups[0]!.faqs[5]!,
  findRideFaqGroups[2]!.faqs[0]!,
];
