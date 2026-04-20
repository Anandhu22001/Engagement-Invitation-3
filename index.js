/**
 * Calculates the difference between now and the end time
 */
function getRemainingTime(et) {
    var dt = Date.parse(et) - Date.parse(new Date());
    
    // Ensure we don't return negative numbers if the date has passed
    if (dt < 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };

    var seconds = Math.floor((dt / 1000) % 60);
    var minutes = Math.floor((dt / 1000 / 60) % 60);
    var hours = Math.floor((dt / (1000 * 60 * 60)) % 24);
    var days = Math.floor(dt / (1000 * 60 * 60 * 24));
    
    return { days, hours, minutes, seconds, total: dt };
}

/**
 * Updates the HTML elements and handles the interval
 */
function initRemainingTime(id, endTime) {
    var clock = document.getElementById(id);
    var daysSpan = clock.querySelector('.days');
    var hoursSpan = clock.querySelector('.hours');
    var minutesSpan = clock.querySelector('.minutes');
    var secondsSpan = clock.querySelector('.seconds');

    function updateRemainingTime() {
        var t = getRemainingTime(endTime);

        // Update the UI with leading zeros
        daysSpan.innerHTML = ('0' + t.days).slice(-2);
        hoursSpan.innerHTML = ('0' + t.hours).slice(-2);
        minutesSpan.innerHTML = ('0' + t.minutes).slice(-2);
        secondsSpan.innerHTML = ('0' + t.seconds).slice(-2);

        // Stop the timer when it reaches zero
        if (t.total <= 0) { 
            clearInterval(timeInterval); 
        }
    }

    updateRemainingTime(); // Run immediately to avoid 1-second delay
    var timeInterval = setInterval(updateRemainingTime, 1000);
}

// SETTING THE TARGET: May 11, 2026
var timeForBigDay = new Date("May 11, 2026 00:00:00");

// RUN THE CLOCK
initRemainingTime('reminder-clock', timeForBigDay);