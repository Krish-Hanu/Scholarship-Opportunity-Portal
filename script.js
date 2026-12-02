
/* 1. Smooth Scrolling */
let links = document.querySelectorAll('nav a');
links.forEach(function(link) {
    link.addEventListener('click', function(event) {
        let section = document.querySelector(this.getAttribute('href'));
        if (section) {
            event.preventDefault();
            section.scrollIntoView({ behavior: "smooth" });
        }
    });
});

/* 2. FAQ Show and Hide */
let questions = document.querySelectorAll('#ask ~ h3');

questions.forEach(function(question) {
    question.addEventListener('click', function() {
        let answer = this.nextElementSibling;
        if (answer.style.display === "none") {
            answer.style.display = "block";
        } else {
            answer.style.display = "none";
        }
    });
});

/* 3. Scholarship Search */
function searchScholarship() {
    let input = document.getElementById("searchBox").value.toLowerCase();
    let categories = document.querySelectorAll("#scholarship ~ h3");

    categories.forEach(function(category) {
        let name = category.innerText.toLowerCase();
        let description = category.nextElementSibling.innerText.toLowerCase();

        if (name.includes(input) || description.includes(input) || input === "") {
            category.style.display = "block";
            description = category.nextElementSibling;
            description.style.display = "block";
        } else {
            category.style.display = "none";
            category.nextElementSibling.style.display = "none";
        }
    });
}

/* 4. Help Message */
function showHelp() {
    alert("For scholarship-related help, please contact your college scholarship department or visit the official scholarship portal.");
}

/* 5. Welcome Message */
window.onload = function() {
    alert("Welcome to Scholarship Opportunity Portal!");
};
