async function fetchUrl(url) {
  const res = await fetch(url);
  return res.json();
}

async function parallelCalls(urls) {
  try {
    const results = await Promise.all(urls.map(fetchUrl));
    console.log(results);
  } catch (e) {
    console.error(e);
  }
}

parallelCalls([
  "https://jsonplaceholder.typicode.com/posts/1",
  "https://jsonplaceholder.typicode.com/posts/2"
]);
