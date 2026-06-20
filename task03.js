function fakeApiCallWithError(shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) reject("Erreur API");
      else resolve({ data: "Succès API" });
    }, 2000);
  });
}

async function awaitCallWithErrorHandling() {
  try {
    const res = await fakeApiCallWithError(true);
    console.log(res.data);
  } catch (err) {
    console.log("Erreur utilisateur: réessayez plus tard");
    console.error(err);
  }
}

awaitCallWithErrorHandling();
