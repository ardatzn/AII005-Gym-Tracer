// Save the weekly fitness goal
function saveGoal() {

    let goal = document.getElementById("weeklyGoal").value;

    // Check if the input is valid
    if (goal === "" || goal < 1 || goal > 7) {

        alert("Please enter a number between 1 and 7.");

        return;
    }

    // Save the goal in local storage
    localStorage.setItem("weeklyGoal", goal);

    // Display success message
    document.getElementById("message").innerText =
        "Your weekly goal has been saved successfully!";

}