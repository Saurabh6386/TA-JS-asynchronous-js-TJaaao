let input = document.querySelector("input");
let username = "";
let Base_url = `https://api.github.com/users/${username}`;
let dp = document.querySelector(".mainimage");
let nickname = document.querySelector(".nickname");
let uname = document.querySelector(".username");

let displayfollower = document.querySelector(".followers");
let displayfollowing = document.querySelector(".followings");

let followers = `https://api.github.com/users/${username}/followers`;
let followings = `https://api.github.com/users/${username}/followers`;

function handleenter(e) {
  if (e.keyCode === 13) {
    username = e.target.value;
    Base_url = `https://api.github.com/users/${username}`;
    followers = `https://api.github.com/users/${username}/followers`;
    followings = `https://api.github.com/users/${username}/following`;
    getData(Base_url);
    e.target.value = "";
  }
}

input.addEventListener("keypress", handleenter);

async function getData(url) {
  displayfollower.innerHTML = "";
  displayfollowing.innerHTML = "";

  let response = await fetch(url);
  let data = await response.json();

  dp.src = data.avatar_url;
  nickname.innerText = data.name || "No Name Found";
  uname.innerText = `@${data.login}`;

  let followerresp = await fetch(followers);
  let followerdata = await followerresp.json();

  followerdata.slice(0, 5).forEach((follower) => {
    let li = document.createElement("li");
    let img = document.createElement("img");
    img.src = follower.avatar_url;
    li.appendChild(img);
    displayfollower.appendChild(li);
  });

  let followingresp = await fetch(followings);
  let followingdata = await followingresp.json();

  followingdata.slice(0, 5).forEach((following) => {
    let li = document.createElement("li");
    let img = document.createElement("img");
    img.src = following.avatar_url;
    li.appendChild(img);
    displayfollowing.appendChild(li);
  });
}
