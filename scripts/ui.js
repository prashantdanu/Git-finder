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

export function displayRepos(reposData) {

  const repoContainer = document.createElement('div');
  repoContainer.className = 'repo-container';

  const repoHeading = document.createElement('h3');
  repoHeading.textContent = 'Public Repositories';

  repoContainer.append(repoHeading);

  reposData.forEach((repo) => {
    const repoCard = document.createElement('div');
    repoCard.className = 'repo-card';

    const repoName = document.createElement('h4');
    repoName.textContent = repo.name;

    const description = document.createElement('p');
    description.textContent = repo.description || 'No description available';

    const language = document.createElement('p');
    language.textContent = `Language: ${repo.language || 'Not specified'}`;

    const stars = document.createElement('p');
    stars.textContent = `⭐ ${repo.stargazers_count}`;

    const repoLink = document.createElement('a');
    repoLink.textContent = 'View Repository';
    repoLink.href = repo.html_url;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';

    repoCard.append(repoName, description, language, stars, repoLink);

    repoContainer.append(repoCard);
  });

  profile.append(repoContainer);
}