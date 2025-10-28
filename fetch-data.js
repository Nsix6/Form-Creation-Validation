const fetchUserData = async () => {
  try {
    const apiUrl = "https://jsonplaceholder.typicode.com/users";
    const response = await fetch(apiUrl);
    const users = await response.json();

    const dataContainer = document.getElementById("api-data");
    dataContainer.innerHTML = "";
    const userList = document.createElement("ul");

    users.forEach((user) => {
      const listItem = document.createElement("li");
      listItem.textContent = `${user.name}`;
      userList.appendChild(listItem);
    });

    dataContainer.append(userList);
  } catch (error) {
    const dataContainer = document.getElementById("api-data");
    dataContainer.innerHTML = "";
    dataContainer.textContent = "Failed to load user data.";
  }
};

document.addEventListener("DOMContentLoaded", function () {
  fetchUserData();
});
