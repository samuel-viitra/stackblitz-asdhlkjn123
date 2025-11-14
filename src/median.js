function getMedians(n) {
  const divisors = [];
  
  for (let i = 1; i * i <= n; i++) {
    if (n % i === 0) {
      divisors.push(i);
      // If 'i' is not equal to 'n / i' (meaning 'n' is not a perfect square and 'i' is not its square root),
      // then 'n / i' is a distinct divisor.
      if (i !== n / i) {
        divisors.push(n / i);
      }
    }
  }

  divisors.sort((a, b) => a - b);
  
  // get medians of the divisors
  const mid = divisors.length / 2;
  
  if (n % 2 != 0) {
    return getMedians(n - 1)
  } else {
    return [divisors[mid - 1], divisors[mid]];
  } 
}