/* ============================================================
   REVENIRE: edit this file to update the reunion details.
   Leave a value as "" and the site shows "To be announced".
   Public site: put NO phone numbers, addresses or emails here
   unless the person has agreed to it.
   ============================================================ */
window.REVENIRE = {
  batch: "53rd MBBS Batch",
  college: "Government Medical College, Kozhikode",
  admissionYear: 2009,
  dateISO: "2026-12-19T14:30:00+05:30",       // start of day one (IST)
  dateLabel: "Saturday 19 & Sunday 20 December 2026",
  dateNote: "From 2:30 pm on Saturday until noon on Sunday.",
  venue: "Kadavu Resort & Calicut Medical College",
  venueNote: "Saturday at Kadavu Resort, Kozhikode. Sunday at Saju Hall, back in our college.",
  dayVenues: { Saturday: "Kadavu Resort", Sunday: "Saju Hall, Calicut Medical College" },
  venueAddress: "",
  mapUrl: "",
  /* Button under the headline. Leave "" to hide it. Not for the private photo albums. */
  eventLink: "https://www.youtube.com/watch?v=NdFU2YK9e3s",
  eventLinkLabel: "Watch the reunion",
  /* The batch and family photo albums are private on purpose: do not put their links here. */
  listAsOf: "10 December 2026",

  /* Names only: batchmates from the organisers' "Final Family list of Attendees - REVENIRE 53" sheet (column A). Spouses and children are never listed. */
  coming: [
    "Abhinav Chandran","Abna P K","Aishwarya Raj","Akhil M Velayudhan","Akhil Raghavan","Ali Shabith",
    "Ambika Premarajan","Anjali P U","Anjana C","Annie Joseph","Anupama Ramachandran","Archana Della Thomas",
    "Arun Nirmal","Arun Radhakrishnan","Arun Vadakkumpat","Arunnath K","Aswathi P K","Aswin K","Aswin P",
    "Athira R","Ben Xavier","Bijin Joseph","Dan Kuriakose","Deepika T M","Dhyana","Dinnu Gopal","Dinsha",
    "Drishya Dinesh","Emil Prabha","Evelyn M M","Fathima Thasleema T E","Greeshma P R",
    "Gulam Muhammed Shafeeq","Habeeba C","Harsha V S","Indu","Ismail","Jabin Ashraf T P","Jamshad",
    "Jaseem Sajjad K","Jasir","Jassim K P","Jithin Devdas","Jithin Raj","Juhina","Kaleem Ahmed","Manish",
    "Manjima","Minhaj","Mohamed Mansoof K","Mohammed Muhsin","Mohammed Nihad","Muhsina","Najla","Naseef",
    "Neethu N T","Neethu Santosh","Nesva","Netha Hussain","Nikhil M K","Nikitha Ahamed","Nikitha N K",
    "Nimisha P V","Nithya","Nuwais P E","Prathyusha","Rabia","Ramsiya E V","Safna A P","Sai Krishnan",
    "Saify Samad","Sajini","Samily R Nath","Saumya","Shafeeque Ahamed","Shahana M","Shahana P","Shaheen",
    "Shamna K","Shanas K P","Sharafudheen Mammu","Sharmina K T","Sherindas P","Shirin A","Shruthi S Jayaraj",
    "Siyad Ahammad","Smrithi J P","Sona S","Sona Vijay","Soorya K","Sreedevi","Sreeshma Varghese",
    "Sruthi Haridas","Sruthi P","Sruthin M","Syam","Tarun Luke Simon","Uwais P","Vaishak V K","Varada",
    "Varsha S","Varsha V P","Vaseel","Vivek"
  ],

  /* RSVP-sheet name -> slam book name, where the spelling differs. */
  /* Photos for people the slam book has no picture of. Put the image in site/faces/ and add a line:
     "Name exactly as in the list above": "file-name.jpg"   (a square, face-centred photo looks best) */
  extraFaces: {
  },

  aliases: {
    "Neethu Santosh": "Neethu Santhosh", "Dan Kuriakose": "Dan Faustino Kuriakose", "Indu": "Indu V P",
    "Kaleem Ahmed": "Kaleem Ahammed", "Mohammed Muhsin": "Mohamed Muhsin K", "Nikitha Ahamed": "Nikitha K Ahamed",
    "Syam": "Syam S Kumar", "Vaishak V K": "Vaisakh V K",
    "Jannat Jalal": "Jannath", "Naseef": "Muhammed Nasweef M", "Shaheen": "Muhammed Shaheen V K", "Sruthin M": "Sruthin S Valsan", "Shruthi S Jayaraj": "Shruthi Jayaraj", "Aswin K": "Ashwin K",
    "Jithin Devdas": "Jithin Devadas N K", "Swathi": "Swathy Krishnan"
  },

  programme: [
    { day: "Saturday", time: "2:30 pm", title: "Programme begins", note: "At Kadavu Resort." },
    { day: "Saturday", time: "4 pm", title: "Helium balloon release and group photo", note: "In daylight, with Kadavu behind us, in blue denim and white." },
    { day: "Saturday", time: "Then", title: "Tea and snacks", note: "" },
    { day: "Saturday", time: "Evening", title: "Cultural programmes with running dinner", note: "Songs, dances and ramp walks, kids first." },
    { day: "Saturday", time: "Late", title: "DJ", note: "" },
    { day: "Saturday", time: "Night", title: "Stay over", note: "For those who had booked a room." },
    { day: "Sunday",   time: "10 am", title: "Gathering at Saju Hall", note: "In the college, where we sat through our lectures." },
    { day: "Sunday",   time: "Then", title: "Swamiyettan’s tea, and photos in the college garden", note: "One more group photo, this time in college." },
    { day: "Sunday",   time: "Noon", title: "Dispersal", note: "Until the next Revenire." }
  ]
};
