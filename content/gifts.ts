// Gift Wishes: a small, optional block below "The Day", plus a quiet footer link.
//
// If a value is ever reset to a "[PLACEHOLDER]", the part that uses it is hidden on the live site
// (and shown with a "TODO" marker while running `npm run dev`).

export const gifts = {
  id: "gift-wishes",
  heading: "Gift Wishes",
  text: "Your presence is the greatest gift. If you’d like to bless us further as we set up our new home, here are a few ideas.",

  wishList: {
    label: "Choose a gift",
    // Google Form: guests pick a gift; a script on the form removes each item once chosen.
    url: "https://docs.google.com/forms/d/e/1FAIpQLSf3BFGnmek55IQ09C1x_ZG9P_zxI-th_O6_zuqNnPet0_KVJg/viewform",
  },

  mpesa: {
    lead: "Prefer to send a gift directly?",
    label: "M-Pesa",
    number: "0716 941 695",
    name: "Roselyda Owuor",
  },

  footerLink: "Gift wishes",
} as const;

/** True once a placeholder like "[NAME]" has been replaced with a real value. */
export const isFilled = (value: string) => value.trim() !== "" && !/^\[.*\]$/.test(value.trim());
