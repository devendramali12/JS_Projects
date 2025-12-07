async function getUser() {
  const username = document.getElementById("username").value.trim();
  const result = document.getElementById("result");

  if (username === "") {
    result.innerHTML = "<p>Please enter a username.</p>";
    return;
  }

  try {
    const res = await fetch(`https://api.github.com/users/${username}`);
    const data = await res.json();

    if (data.message === "Not Found") {
      result.innerHTML = "<p>User not found!</p>";
      return;
    }

    result.innerHTML = `
            <div class="profile-card">
                <img src="${data.avatar_url}" alt="Avatar">
                <h2>${data.name || "No Name"}</h2>
                <p><strong>Username:</strong> ${data.login}</p>
                <p><strong>Bio:</strong> ${data.bio || "No bio available"}</p>
                <p><strong>Followers:</strong> ${data.followers}</p>
                <p><strong>Following:</strong> ${data.following}</p>
                <p><strong>Public Repos:</strong> ${data.public_repos}</p>
                <a href="${data.html_url}" target="_blank">Visit Profile</a>
            </div>
        `;
  } catch (error) {
    result.innerHTML = "<p>Error fetching data.</p>";
  }
}
