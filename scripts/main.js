import { getUser } from "./api.js";
import { displayUser, showLoading, showError } from "./ui.js";

const userName = document.getElementById('username');
const searchForm = document.getElementById('searchForm');

searchForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const name = userName.value.trim();

  if (!name) {
    showError('Please enter a username');
    return;
  }

  try {
    showLoading();

    const userData = await getUser(name);

    displayUser(userData);

  } catch (error) {
    showError(error.message);
  }
});