const button = document.querySelector("#tip-button");
const message = document.querySelector("#tip-message");

if (button && message) {
button.addEventListener("click", function () {
    message.textContent = "Before visiting a golf course, check if it is public or private and look at tee-time availability on the course's official website.";

    button.textContent = "Tip Shown";
});
}

const searchInput = document.querySelector("#course-search");
const courses = document.querySelectorAll(".featured-course");

if (searchInput) {
    searchInput.addEventListener("input", function () {
        const searchText = searchInput.value.toLowerCase();

        courses.forEach(function (course) {
            const courseName = course.querySelector("h2").textContent.toLowerCase();

            if (courseName.includes(searchText)) {
                course.style.display = "";
            } else {
                course.style.display = "none";
            }
        });
    });
}