let input = document.querySelector("input");
let rootelm = document.querySelector(".data");
let word = "cat";
let base_url = `https://api.unsplash.com/search/photos?query=${word};client_id=NeNNhEiIjZiYetgyx7Q2b1tQTW7q5hWYz7MeJyQAVmQ`;

function handlekeypress(e) {
  word = e.target.value;
  if (word.trim().length > 0) {
    base_url = `https://api.unsplash.com/search/photos?query=${word};client_id=NeNNhEiIjZiYetgyx7Q2b1tQTW7q5hWYz7MeJyQAVmQ`;

    setTimeout(() => {
      getdata(base_url);
    }, 1000);
  }
}

input.addEventListener("keyup", handlekeypress);
let arr = [];

async function getdata(url) {
  arr = [];
  rootelm.innerHTML = "";
  let response = await fetch(url);
  let data = await response.json();

  data.results.forEach((elem) => {
    arr.push(elem.urls.regular);
  });
  createUI(arr);
}
getdata(base_url);

function createUI(data) {
  data.forEach((elm) => {
    let img = document.createElement("img");
    img.src = elm;
    rootelm.append(img);
  });
}
