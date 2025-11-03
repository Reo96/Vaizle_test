
//I wrote a solution that works in three phases:

//Aggregation in O(N) - It iterates through the input, calculates the day index (0=Mon to 6=Sun), and sums all values for that day into a 7-element array, dailySums.

//Interpolation in O(1) - It loops through the dailySums array. If a day is missing (null), it performs two separate circular searches (one backward, one forward) to find the nearest existing values. It then fills the missing slot with the integer mean of those two values.

//Then i converts the completed 7-element array back into the final string-keyed output dictionary.

const solution = (D) => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const dailySums = new Array(7).fill(null);

    for (const [dateString, value] of Object.entries(D)) {
        const date = new Date(dateString);
        const jsDayIndex = date.getDay();
        const customIndex = (jsDayIndex === 0) ? 6 : jsDayIndex - 1;

        if (dailySums[customIndex] === null) {
            dailySums[customIndex] = value;
        } else {
            dailySums[customIndex] += value;
        }
    }

    for (let i = 0; i < 7; i++) {
        if (dailySums[i] === null) {
            let prevIdx = i;
            do {
                prevIdx = (prevIdx - 1 + 7) % 7;
            } while (dailySums[prevIdx] === null);
            const prevVal = dailySums[prevIdx];

            let nextIdx = i;
            do {
                nextIdx = (nextIdx + 1) % 7;
            } while (dailySums[nextIdx] === null);
            const nextVal = dailySums[nextIdx];
            dailySums[i] = Math.floor((prevVal + nextVal) / 2);
        }
    }
    const outputD = {};
    for (let i = 0; i < 7; i++) {
        outputD[days[i]] = dailySums[i];
    }
    return outputD;
};
