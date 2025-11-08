const { mergeTimeRanges } = require('./mergeTimeRanges');

const ranges = [
  [0, 5],
  [10, 15],
  [16, 20],
  [5, 10],
  [30, 35]
];

const threshold = 2;
const result = mergeTimeRanges(ranges, threshold);

console.log("Merged Ranges:", result);
