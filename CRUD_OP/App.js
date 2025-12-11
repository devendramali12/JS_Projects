//? Fetch data and display in the Ui

let tbody = document.querySelector("tbody");
async function fetchData(url) {
  try {
    let d = await window.fetch(url);
    let final = await d.json();
    final.map((v, i) => {
      tbody.innerHTML += `
        <tr>
          <td>${v.id}</td>
          <td>${v.name}</td>
          <td>${v.email}</td>
          <td>${v.phone}</td>

          <td>
            <button>Read</button>
            <button>Update</button>
            <button onClick="handleDelete(event,${v.id})">Delete</button>
          </td>
        </tr>
        `;
    });
  } catch (error) {
    console.log(error);
  }
}
fetchData("http://localhost:3000/users");

//! Add the data

let addBtn = document.querySelector(".add-data");
let containerFormData = document.querySelector(".form-container-add");
let closeBtn = document.querySelector(".fa-x");

addBtn.onclick = (e) => {
  containerFormData.style.display = "flex";
};
closeBtn.addEventListener(
  "click",
  (e) => (containerFormData.style.display = "none")
);

let addForm = document.querySelector(".add-form-data");
addForm.onsubmit = (e) => {
  e.preventDefault();
  let data = new FormData(addForm);
  let finalData = Object.fromEntries(data);
  console.log(finalData);

  window.fetch("http://localhost:3000/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(finalData),
  });
};

//? delete user data :
let handleDelete = (e, id) => {
  let confirm = window.confirm("Are You Sure ? Do you want to delete?");
  if (confirm) {
    window.fetch("http://localhost:3000/users" + id, {
      method: "DELETE",
    });
    window.location.reload();
  }
};

//? update the data

// let updateContainer = document.querySelector(".form-container-update");
// let updateForm = document.querySelector(".update-form-data");
// let closeBtn2 = document.querySelector(".closeBtn");
// let updateName = document.querySelector("#update-name");
// let updateEmail = document.querySelector("#update-email");
// let updatePhone = document.querySelector("#update-phone");

// closeBtn2.addEventListener("click", (e) => {
//   updateContainer.style.display = "none";
// });
// let handleUpdate = (e, id) => {
//   updateContainer.style.display = "flex";
//   window.fetch("http://localhost:3000/users" + id).then(
//     (d) => {
//       d.json().then(
//         (v) => {
//           updateName.value = v.name;
//           updateEmail.value = v.email;
//           updatePhone.value = v.phone;
//         },
//         (e) => e
//       );
//     },
//     (e) => e
//   );
// };

// updateForm.addEventListener("submit", (e) => {
//   e.preventDefault();
//   let formData = Object.fromEntries(new FormData(updateForm));
//   window.fetch("http://localhost:3000/users" + id),
//     {
//       method: "PUT",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(formData),
//     };
// });

//? read data

let handleRead = (e, id) => {
  window.fetch("http://localhost:3000/users" + id).then(
    (d) =>
      d.json().then(
        (v) => console.log(v),
        (e) => e
      ),
    (e) => e
  );
};
