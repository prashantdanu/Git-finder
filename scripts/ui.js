const profile = document.getElementById('profile');

export function showLoading() {
  profile.textContent = 'Loading...';
}

export function showError(message) {
  profile.textContent = message;
}

export function displayUser(userData) {
  const card = document.createElement('div');
  card.className = 'profile-card';

  const avatar = document.createElement('img');
  avatar.src = userData.avatar_url;
  avatar.alt = 'Profile picture';

  const name = document.createElement('h2');
  name.textContent = userData.name || userData.login;

  const login = document.createElement('p');
  login.textContent = `@${userData.login}`;

  const bio = document.createElement('p');
  bio.textContent = userData.bio || 'No bio available';

  const followers = document.createElement('p');
  followers.textContent = `Followers: ${userData.followers}`;

  const following = document.createElement('p');
  following.textContent = `Following: ${userData.following}`;

  const publicRepositories = document.createElement('p');
  publicRepositories.textContent = `Repositories: ${userData.public_repos}`;

  card.append(
    avatar,
    name,
    login,
    bio,
    followers,
    following,
    publicRepositories
  );

  profile.replaceChildren(card);
}