const habitForm = document.querySelector('#habit-form');
const habitInput = document.querySelector('#habit-input');
const habitList = document.querySelector('#habit-list');

const totalHabitsText = document.querySelector('#total-habits');
const completedHabitsText = document.querySelector('#completed-habits');
const longestStreakText = document.querySelector('#longest-streak');

let habits = JSON.parse(localStorage.getItem('habits')) || [];

// Add Habit
habitForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const habitName = habitInput.value.trim();

  if (habitName === '') return;

  const newHabit = {
    id: Date.now(),
    name: habitName,
    completed: false,
    streak: 0
  };

  habits.push(newHabit);

  saveHabits();
  renderHabits();
  updateStats();

  habitInput.value = '';
});

// Render Habits
function renderHabits() {
  habitList.innerHTML = '';

  if (habits.length === 0) {
    habitList.innerHTML = `
      <div class="empty-state">
        <h2>No habits yet</h2>
        <p>Add your first habit to start building streaks.</p>
      </div>
    `;

    return;
  }

  habits.forEach((habit) => {
    const habitCard = document.createElement('article');

    habitCard.classList.add('habit-card');

    if (habit.completed) {
      habitCard.classList.add('completed');
    }

    habitCard.innerHTML = `
      <div class="habit-top">
        <h2 class="habit-name">${habit.name}</h2>
      </div>

      <p class="streak">Streak: ${habit.streak} days</p>

      <div class="card-buttons">
        <button class="complete-btn" onclick="toggleComplete(${habit.id})">
          ${habit.completed ? 'Completed' : 'Mark Complete'}
        </button>

        <button class="delete-btn" onclick="deleteHabit(${habit.id})">
          Delete
        </button>
      </div>
    `;

    habitList.appendChild(habitCard);
  });
}

// Toggle Complete
function toggleComplete(id) {
  habits = habits.map((habit) => {
    if (habit.id === id) {
      if (!habit.completed) {
        habit.streak += 1;
      }

      habit.completed = !habit.completed;
    }

    return habit;
  });

  saveHabits();
  renderHabits();
  updateStats();
}

// Delete Habit
function deleteHabit(id) {
  habits = habits.filter((habit) => habit.id !== id);

  saveHabits();
  renderHabits();
  updateStats();
}

// Update Stats
function updateStats() {
  totalHabitsText.textContent = habits.length;

  const completedHabits = habits.filter((habit) => habit.completed);

  completedHabitsText.textContent = completedHabits.length;

  let longestStreak = 0;

  habits.forEach((habit) => {
    if (habit.streak > longestStreak) {
      longestStreak = habit.streak;
    }
  });

  longestStreakText.textContent = longestStreak;
}

// Save to Local Storage
function saveHabits() {
  localStorage.setItem('habits', JSON.stringify(habits));
}

// Initial Load
renderHabits();
updateStats();