const apiURL = "https://api.spaceflightnewsapi.net/v4/articles/?limit=30";
const newsContainer = document.getElementById("newsContainer");
const filterSelect = document.getElementById("newsFilter");

let allNews = [];

async function getData(url) {
  try {
    let response = await fetch(url);
    let data = await response.json();
    allNews = data.results;
    options(allNews);
    createUI(allNews);
  } catch (error) {
    console.log(error);
  }
}

function options(data) {
  let op = [
    ...new Set(
      data.map((d) => {
        return d.news_site;
      })
    ),
  ];
  op.forEach((o) => {
    let opt = document.createElement("option");
    opt.innerHTML = `<option value = ${o} > ${o} </option>`;
    filterSelect.append(opt);
  });
}

function createUI(news) {
  newsContainer.innerHTML = "";
  news.forEach((card) => {
    let cardx = document.createElement("div");
    cardx.className = "card";
    cardx.innerHTML = `
    <img src="${card.image_url}" alt="News Image">
      <div class="card-content">
        <span>${card.news_site}</span>
        <h3>${card.title}</h3>
        <a href="${card.url}" target="_blank" class="read-btn">Read More</a>
      </div>
      `;
    newsContainer.append(cardx);
  });
}

filterSelect.addEventListener("change", (e) => {
  const value = e.target.value;
  if (value === "all") {
    createUI(allNews);
  } else {
    const filtered = allNews.filter((e) => e.news_site === value);
    createUI(filtered);
  }
});

getData(apiURL);
