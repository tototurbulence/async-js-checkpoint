function fakeApiCall() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ data: "Données récupérées depuis l'API" });
    }, 2000);
  });
}

async function awaitCall() {
  const response = await fakeApiCall();
  console.log(response.data);
}

awaitCall();
