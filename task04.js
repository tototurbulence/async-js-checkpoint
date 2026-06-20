function apiCall1() {
  return new Promise(res => setTimeout(() => res("API1"), 1500));
}

function apiCall2() {
  return new Promise(res => setTimeout(() => res("API2"), 2000));
}

async function concurrentRequests() {
  const results = await Promise.all([apiCall1(), apiCall2()]);
  console.log(results);
}

concurrentRequests();
