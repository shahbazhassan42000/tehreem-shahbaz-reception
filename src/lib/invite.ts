/** Every fact on the invitation lives here. Keep public/walima.ics in step. */
export const invite = {
  groom: { name: "Shahbaz", father: "Hassan Din" },
  bride: { name: "Tehreem", fullName: "Tehreem Fatima", father: "Muhammad Zahid" },
  startsAt: "2027-03-21T17:00:00+05:00",
  weekday: "Sunday",
  date: "21 March 2027",
  time: "5 o’clock in the evening",
  venue: {
    name: "Grand Palace Marquee",
    address: "Taragarh, Shahdara Town, Lahore",
    mapsUrl:
      "https://www.google.com/maps/place/Grand+Palace+Marquee/@31.6146468,74.2715884,16z/data=!4m6!3m5!1s0x39191c4eb414ab73:0x6b7ee550fa3fd77c!8m2!3d31.6146468!4d74.2715884!16s%2Fg%2F11dymd3m86",
  },
  contacts: [
    { name: "Hassan Din", phone: "0301-4239623", tel: "+923014239623" },
    { name: "Mohib Hafeez", phone: "0322-5200062", tel: "+923225200062" },
  ],
} as const;

/** 5 pm to 10 pm, Lahore time. */
export const googleCalendarUrl = `https://calendar.google.com/calendar/render?${new URLSearchParams({
  action: "TEMPLATE",
  text: `Walima of ${invite.groom.name} & ${invite.bride.fullName}`,
  dates: "20270321T170000/20270321T220000",
  ctz: "Asia/Karachi",
  details: `You are warmly invited to the walima of ${invite.groom.name} and ${invite.bride.fullName}.\n\nDirections: ${invite.venue.mapsUrl}`,
  location: `${invite.venue.name}, ${invite.venue.address}`,
})}`;
