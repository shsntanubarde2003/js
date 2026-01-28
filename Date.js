// Current date & time
// const now = new Date();

// // From components: year, monthIndex, day, hours, minutes, seconds, ms
// // Note: monthIndex is 0-based (0=Jan, 11=Dec)
// const d1 = new Date(2025, 7, 19, 14, 30, 0); // Aug 19, 2025 14:30:00

// // From ISO string (recommended for parsing)
// const d2 = new Date("2025-08-19T14:30:00Z");

// // From timestamp (ms since Jan 1, 1970 UTC)
// const d3 = new Date(1724068200000);

// Copy a date
const d4 = new Date(d1);
console.log(d4);



// now.getFullYear();     // 2025
// now.getMonth();        // 0..11
// now.getDate();         // 1..31 (day of month)
// now.getDay();          // 0..6 (0=Sunday)
// now.getHours();        // 0..23
// now.getMinutes();      // 0..59
// now.getSeconds();      // 0..59
// now.getMilliseconds(); // 0..999
// now.getTime();         // timestamp in ms


// const d = new Date();
// d.setFullYear(2030);
// d.setMonth(0);         // January
// d.setDate(15);         // 15th
// d.setHours(9, 30, 0);  // 09:30:00