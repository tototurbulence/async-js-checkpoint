function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function iterateWithAsyncAwait(array) {
  for (const value of array) {
    console.log(value);
    await delay(1000);
  }
}

// Example
iterateWithAsyncAwait([1,2,3,4,5]);
