let workouts = JSON.parse(localStorage.getItem("workouts")) || [];

const form = document.getElementById("workoutForm");
const workoutList = document.getElementById("workoutList");

// Display workouts on the page
function displayWorkouts() {
    updateDashboard ();
    form.reset();

    workoutList.innerHTML = "";

    workouts.forEach(function(workout, index) {

        const item = document.createElement("div");

        const details = document.createElement("p");

        details.textContent =
            workout.name + " - " +
            workout.duration + " minutes - " +
            workout.calories + " calories";

        item.appendChild(details);
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
         
        deleteBtn.addEventListener("click", function() {
    workouts.splice(index, 1);
    localStorage.setItem("workouts", JSON.stringify(workouts));
    displayWorkouts();
    updateDashboard();
});
        item.appendChild(deleteBtn);
        workoutList.appendChild(item);
    });
}


function updateDashboard() {

    let totalCalories = 0;
    let totalDuration = 0;
    let totalSteps = 0;

    workouts.forEach(function(workout) {

        totalCalories += workout.calories;
        totalDuration += workout.duration;
        totalSteps += workout.steps;

    });

    document.getElementById("calories").textContent = totalCalories;

    document.getElementById("duration").textContent = totalDuration;

    document.getElementById("steps").textContent = totalSteps;

    const weeklyCount = workouts.filter(function(workout) {
    return workout.date >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
        .toISOString().split("T")[0];
}).length;

document.getElementById("weeklyWorkouts").textContent =
    weeklyCount + " workouts";

}



// Add workout
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("workoutName").value;

    const duration = Number(
        document.getElementById("workoutDuration").value
    );

    const calories = Number(
        document.getElementById("workoutCalories").value
    );
    const steps = Number(
    document.getElementById("dailySteps").value
);

    const workout = {
        name: name,
        duration: duration,
        calories: calories,
         steps: steps,
         date: new Date().toISOString().split("T")[0]
    };


    workouts.push(workout);

    localStorage.setItem("workouts", JSON.stringify(workouts));

    displayWorkouts();

    updateDashboard();
    const ctx = document.getElementById("progressChart");

new Chart(ctx, {
    type: "bar",
    data: {
        labels: workouts.map(workout => workout.name),
        datasets: [{
            label: "Calories Burned",
            data: workouts.map(workout => workout.calories),
            backgroundColor: "#8e6bd1"
        }]
    }
});


    form.reset();

});
