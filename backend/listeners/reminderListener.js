const appointmentEvents = require('../events/appointmentEvents');

appointmentEvents.on('appointment-booked', (payload) => {
  try {
    const { appointmentNo, doctorName, date, timeSlot } = payload || {};
    console.log(
      `[REMINDER] start ${new Date().toISOString()} | ${appointmentNo} | ${doctorName} | ${date} ${timeSlot}`
    );

    setTimeout(() => {
      try {
        console.log(
          `[REMINDER] done ${new Date().toISOString()} | SMS reminder sent for ${appointmentNo}`
        );
      } catch (err) {
        console.error('[REMINDER] error in async callback:', err);
      }
    }, 2000);
  } catch (err) {
    console.error('[REMINDER] error handling appointment-booked:', err);
  }
});
