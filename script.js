const storyContainer = document.querySelector(".story-container");

const scaryStoryBtn = document.getElementById("scary-btn");
const funnyStoryBtn = document.getElementById("funny-btn");
const adventureStoryBtn = document.getElementById("adventure-btn");
const addStory = document.getElementById("add-story");
const removeStory = document.getElementById("remove-story");
const inputStory = document.getElementById("input-story");
const resultParagraph = document.getElementById("result");
const storiesList = document.getElementById("stories-list");

let customStories = JSON.parse(localStorage.getItem('customStories')) || [];

let story = {
    ganra:""
};

const storyObj = {
  scary: {
    story: `In the dark woods, a group of friends stumbled upon an old, abandoned cabin. They enter the cabin and awaken something malevolent that had been dormant for centuries.`,
    borderColor: "#ee4b2b",
},
  funny: {
    story: `During a camping trip, Mark decided to show off his culinary skills by cooking dinner over an open fire. However, his attempt caused him to burn the dinner as well as his eyebrows off.`,
    borderColor: "#f1be32",
  },
  adventure: {
    story: `Lost in the heart of the Amazon rain forest, Sarah and Jake stumbled upon an ancient temple. They braved deadly traps and encountered strange wildlife, all while deciphering cryptic clues left behind by a mysterious civilization.`,
    borderColor: "#acd157"
  },
};

function displayStory(genre) {
  if (storyObj.hasOwnProperty(genre)) {
    resultParagraph.textContent = storyObj[genre].story;
    storyContainer.style.borderColor = storyObj[genre].borderColor;
  }
}

function renderStories() {
  storiesList.innerHTML = '';
  customStories.forEach((story, index) => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${story.title}</strong><p>${story.content}</p>`;
    li.dataset.index = index;
    li.style.borderLeftColor = story.color || '#ee4b2b';
    li.addEventListener('click', () => {
      resultParagraph.textContent = story.content;
      storyContainer.style.borderColor = story.color || '#ee4b2b';
    });
    storiesList.appendChild(li);
  });
}

function addStoryFunc() {
  const title = prompt('Enter story title:');
  if (!title || !inputStory.value.trim()) {
    alert('Title and story required');
    return;
  }
  const newStory = {
    title,
    content: inputStory.value,
    color: ['#ee4b2b', '#f1be32', '#acd157'][Math.floor(Math.random() * 3)]
  };
  customStories.push(newStory);
  localStorage.setItem('customStories', JSON.stringify(customStories));
  renderStories();
  inputStory.value = '';
}

function removeStoryFunc() {
  if (customStories.length === 0) {
    alert('No stories to remove');
    return;
  }
  customStories.pop();
  localStorage.setItem('customStories', JSON.stringify(customStories));
  renderStories();
}

addStory.addEventListener("click", addStoryFunc);
removeStory.addEventListener("click", removeStoryFunc);

renderStories();

scaryStoryBtn.addEventListener("click", displayStory);

scaryStoryBtn.addEventListener("click", function() {
  displayStory("scary");
});

funnyStoryBtn.addEventListener("click", function() {
  displayStory("funny");
});

adventureStoryBtn.addEventListener("click", function() {
  displayStory("adventure");
});


//arrow function
//scaryStoryBtn.addEventListener("click", () => displayStory("scary"));
//funnyStoryBtn.addEventListener("click", () => displayStory("funny"));
//adventureStoryBtn.addEventListener("click", () => displayStory("adventure"));