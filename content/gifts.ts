// Gift Wishes: a small, optional block below "The Day", plus a quiet footer link.
//
// TODO: fill in the three bracketed values below.
// Until a value is filled in, the part that uses it is hidden on the live site
// (and shown with a "TODO" marker while running `npm run dev`).

export const gifts = {
  id: "gift-wishes",
  heading: "Gift Wishes",
  text: "Your presence is the greatest gift. If you’d like to bless us further as we set up our new home, here are a few ideas.",

  wishList: {
    label: "View our wish list",
    url: "https://docs.google.com/spreadsheets/d/1ZCeUQ2EqchIh5y0onI7PTpJ1weSC5UIbOrd_B0l8caQ/edit?usp=sharing", // TODO: the Google Sheet's share link
  },

  mpesa: {
    lead: "Prefer to send a gift directly?",
    label: "M-Pesa",
    number: "0716 941 695", // TODO: e.g. "0712 345 678" or a till number
    name: "Roselyda Owuor", // TODO: name the M-Pesa account is registered to
  },

  footerLink: "Gift wishes",
} as const;

/** True once a placeholder like "[NAME]" has been replaced with a real value. */
export const isFilled = (value: string) => value.trim() !== "" && !/^\[.*\]$/.test(value.trim());
