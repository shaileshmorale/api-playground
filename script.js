// Shared Utility Functions
const showLoader = (elementId) => {
  const container = document.getElementById(elementId);
  container.innerHTML = '<div class="loader"></div>';
};

const showError = (elementId, message) => {
  const container = document.getElementById(elementId);
  container.innerHTML = `<p class="error-message">❌ ${message}</p>`;
};

// 1. Dog Finder
const fetchDog = async () => {
  showLoader('dog-content');
  const copyBtn = document.getElementById('btn-dog-copy');
  if(copyBtn) copyBtn.classList.add('hidden');
  
  try {
    const response = await fetch('https://dog.ceo/api/breeds/image/random');
    if (!response.ok) throw new Error('Failed to fetch dog image');
    const data = await response.json();
    
    // Parse breed from URL
    // URL format: https://images.dog.ceo/breeds/hound-afghan/n02085465_7053.jpg
    const urlParts = data.message.split('/');
    const breedIndex = urlParts.indexOf('breeds') + 1;
    let breed = urlParts[breedIndex] ? urlParts[breedIndex].replace('-', ' ') : 'Unknown Breed';
    
    const container = document.getElementById('dog-content');
    container.innerHTML = `
      <img src="${data.message}" alt="${breed}" class="dog-image" id="current-dog-img">
      <p class="breed-label">${breed}</p>
    `;
    
    if(copyBtn) {
      copyBtn.classList.remove('hidden');
      copyBtn.onclick = () => {
        navigator.clipboard.writeText(data.message);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => copyBtn.textContent = 'Copy Image URL', 2000);
      };
    }
  } catch (error) {
    showError('dog-content', error.message);
  }
};

// 2. Joke Generator
const fetchJoke = async () => {
  showLoader('joke-content');
  const nextBtn = document.getElementById('btn-joke-next');
  if(nextBtn) nextBtn.classList.add('hidden');
  
  try {
    const response = await fetch('https://official-joke-api.appspot.com/random_joke');
    if (!response.ok) throw new Error('Failed to fetch joke');
    const data = await response.json();
    
    const container = document.getElementById('joke-content');
    container.innerHTML = `
      <p class="joke-setup">${data.setup}</p>
      <p class="joke-punchline">... ${data.punchline} 🥁</p>
    `;
    
    if(nextBtn) nextBtn.classList.remove('hidden');
  } catch (error) {
    showError('joke-content', error.message);
  }
};

// 3. Random User Profile
const fetchUser = async () => {
  showLoader('user-content');
  
  try {
    const response = await fetch('https://randomuser.me/api/');
    if (!response.ok) throw new Error('Failed to fetch user');
    const data = await response.json();
    const user = data.results[0];
    
    const container = document.getElementById('user-content');
    container.innerHTML = `
      <div class="user-profile">
        <img src="${user.picture.large}" alt="User Photo" class="user-photo">
        <p class="user-name">${user.name.first} ${user.name.last}</p>
        <p class="user-detail">📧 ${user.email}</p>
        <p class="user-detail">📍 ${user.location.country}</p>
        <p class="user-detail">🎂 Age: ${user.dob.age} | 📱 ${user.phone}</p>
      </div>
    `;
  } catch (error) {
    showError('user-content', error.message);
  }
};

// 4. JSONPlaceholder Post
const fetchPost = async () => {
  showLoader('post-content');
  
  try {
    const randomId = Math.floor(Math.random() * 100) + 1;
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${randomId}`);
    if (!response.ok) throw new Error('Failed to fetch post');
    const data = await response.json();
    
    const container = document.getElementById('post-content');
    container.innerHTML = `
      <h3 class="post-title">${data.title}</h3>
      <p class="post-body">${data.body}</p>
      <p class="user-detail" style="margin-top: 10px; text-align: left; width: 100%;">👤 Author ID: ${data.userId}</p>
    `;
  } catch (error) {
    showError('post-content', error.message);
  }
};

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('btn-dog')?.addEventListener('click', fetchDog);
  document.getElementById('btn-joke')?.addEventListener('click', fetchJoke);
  document.getElementById('btn-joke-next')?.addEventListener('click', fetchJoke);
  document.getElementById('btn-user')?.addEventListener('click', fetchUser);
  document.getElementById('btn-post')?.addEventListener('click', fetchPost);
});
