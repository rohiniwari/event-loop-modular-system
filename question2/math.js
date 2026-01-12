// function to check whether a number is prime
function checkPrime(num) {
  // prime numbers must be greater than 1
  if (num <= 1) {
    return false;
  }

  // check divisibility from 2 to sqrt(num)
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

// export using ES Modules
export { checkPrime };
