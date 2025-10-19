const base_url = `https://api.thecatapi.com/v1/images/search?limit=1`;

function fetch(url) {
  return new Promise((resolve, reject) => {
    let xhr = new XMLHttpRequest();
    xhr.open("GET", url);
    // xhr.onreadystatechange();
    xhr.onload = () => resolve(JSON.parse(xhr.response));
    xhr.onerror = () => reject("Error fetching API");
    xhr.send();
  });
}

fetch(base_url)
  .then((response) => {
    console.log(response[0].url);
  })
  .catch((error) => {
    console.log(error);
  });
