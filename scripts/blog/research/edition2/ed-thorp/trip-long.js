// The same game played longer: how many hours until most perfect counters are ahead? node trip-long.js
const { trips } = require("./trip.js"); for (const hours of [5, 20, 40, 80, 160]) trips({ hour: 125, cut: 10, hours });
