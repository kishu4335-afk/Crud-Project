let users = [];
let editIndex = null;

// ADD or UPDATE
function addUser() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  if (name === "" || email === "") {
    alert("Please fill all fields");
    return;
  }

  if (editIndex === null) {
    users.push({ name, email });
  } else {
    users[editIndex].name = name;
    users[editIndex].email = email;
    editIndex = null;
  }

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";

  showUsers();
}

// DISPLAY (READ)
function showUsers() {
  let body = document.getElementById("tableBody");
  body.innerHTML = "";

  users.forEach((user, index) => {
    body.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>
          <button class="edit" onclick="editUser(${index})">Edit</button>
          <button class="delete" onclick="deleteUser(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

// EDIT
function editUser(index) {
  document.getElementById("name").value = users[index].name;
  document.getElementById("email").value = users[index].email;
  editIndex = index;
}

// DELETE with CONFIRMATION
function deleteUser(index) {
  if (confirm("Are you sure you want to delete this user?")) {
    users.splice(index, 1);
    showUsers();
  }
}
