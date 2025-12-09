let form = document.querySelector(".form-control");
let userName = document.querySelector("#name");
let section = document.querySelector(".display-content");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let userValue = userName.value.trim();
  if (!userValue) return alert("Please enter a username!");
  fetchData(userValue);
});

async function fetchData(user) {
  try {
    let data = await fetch(`https://api.github.com/users/${user}`);
    let finalData = await data.json();

    if (finalData.message === "Not Found") {
      alert("User Not Found");
      section.innerHTML = "";
      return;
    }

    let { name, avatar_url, html_url, bio, company, location, id } = finalData;

    section.innerHTML = `
        <img src="${avatar_url}" alt="${id}" />
        <h1>Name: ${name || "N/A"}</h1>
        <h2>Bio: ${bio || "No bio available"}</h2>
        <h2>Company: ${company || "N/A"}</h2>
        <h2>Location: ${location || "N/A"}</h2>
        <a href="${html_url}" target="_blank">See Details</a>
    `;
  } catch (error) {
    console.log(error);
    alert("Something went wrong!");
  }
}
