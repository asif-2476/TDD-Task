class StringCalculator {
  add(numbers) {
    if (numbers === "") {
      return 0;
    }

    let delimiter = /,|\n/; // default delimiters: comma OR newline
    let numsPart = numbers;

    // Check for custom delimiter format: //;\n1;2
    if (numbers.startsWith("//")) {
      const parts = numbers.split("\n");
      delimiter = new RegExp(parts[0].slice(2)); // get delimiter after //
      numsPart = parts[1]; // rest of the numbers
    }

    const numStrings = numsPart.split(delimiter);

    const negatives = [];
    let sum = 0;

    for (let str of numStrings) {
      if (str === "") continue;
      const num = parseInt(str, 10);

      if (num < 0) {
        negatives.push(num);
      }
      sum += num;
    }

    if (negatives.length > 0) {
      throw new Error("negative numbers not allowed: " + negatives.join(","));
    }

    return sum;
  }
}

module.exports = StringCalculator;
