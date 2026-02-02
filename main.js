document.addEventListener('DOMContentLoaded', () => {
    // Helper function for form validation
    const validateForm = (form, inputs) => {
        let isValid = true;
        inputs.forEach(input => {
            const value = input.value.trim();
            const errorDiv = document.getElementById(input.id + 'Error');
            errorDiv.textContent = ''; // Clear previous errors

            if (!value) {
                errorDiv.textContent = `${input.name} is required.`;
                isValid = false;
            } else if (input.type === 'email' && !value.includes('@')) {
                errorDiv.textContent = 'Please enter a valid email.';
                isValid = false;
            } else if (input.id === 'password' && value.length < 6) {
                errorDiv.textContent = 'Password must be at least 6 characters.';
                isValid = false;
            } else if (input.id === 'confirmPassword' && value !== document.getElementById('password').value) {
                errorDiv.textContent = 'Passwords do not match.';
                isValid = false;
            }
        });
        return isValid;
    };

    // Form Validation (Login, Register, Profile)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const inputs = form.querySelectorAll('input');
            if (validateForm(form, inputs)) {
                // Dummy success action
                alert('Form submitted successfully!');
                // Redirect or handle login/registration (without backend)
                if (form.id === 'loginForm') {
                    window.location.href = 'dashboard.html';
                } else if (form.id === 'registerForm') {
                    window.location.href = 'login.html';
                }
            }
        });
    });

    // Toggle sidebar for mobile
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebarMenu');
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('show');
        });
    }

    // Progress bar animation on dashboard
    const progressBars = document.querySelectorAll('.progress-bar');
    if (progressBars.length > 0) {
        progressBars.forEach(bar => {
            const progress = bar.getAttribute('aria-valuenow');
            bar.style.setProperty('--progress-width', `${progress}%`);
            bar.classList.add('progress-bar-animated');
        });
    }

    // Courses page logic
    const courseGrid = document.getElementById('course-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const coursesModal = new bootstrap.Modal(document.getElementById('coursesModal'));
    const enrollBtn = document.getElementById('enroll-btn');

    let courses = [
        { id: 1, title: 'Introduction to HTML', category: 'html', desc: 'Learn the basics of web structure.', img: 'https://via.placeholder.com/300x200?text=HTML' },
        { id: 2, title: 'Advanced CSS Layouts', category: 'css', desc: 'Master Flexbox and Grid.', img: 'https://via.placeholder.com/300x200?text=CSS' },
        { id: 3, title: 'JavaScript Fundamentals', category: 'javascript', desc: 'A deep dive into JS core concepts.', img: 'https://via.placeholder.com/300x200?text=JavaScript' },
        { id: 4, title: 'Bootstrap for Beginners', category: 'bootstrap', desc: 'Build responsive sites with Bootstrap.', img: 'https://via.placeholder.com/300x200?text=Bootstrap' },
    ];

    const displayCourses = (filteredCourses) => {
        courseGrid.innerHTML = '';
        filteredCourses.forEach(course => {
            const courseCard = `
                <div class="col-md-6 col-lg-4 mb-4 course-card" data-id="${course.id}" data-category="${course.category}">
                    <div class="card h-100">
                        <img src="${course.img}" class="card-img-top" alt="${course.title}">
                        <div class="card-body">
                            <h5 class="card-title">${course.title}</h5>
                            <p class="card-text text-muted">${course.desc}</p>
                        </div>
                    </div>
                </div>
            `;
            courseGrid.innerHTML += courseCard;
        });
    };

    if (courseGrid) {
        displayCourses(courses);

        // Filtering logic
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.dataset.category;
                const filtered = category === 'all' ? courses : courses.filter(c => c.category === category);
                displayCourses(filtered);
            });
        });

        // Course details modal
        courseGrid.addEventListener('click', (e) => {
            const courseCard = e.target.closest('.course-card');
            if (courseCard) {
                const courseId = parseInt(courseCard.dataset.id);
                const course = courses.find(c => c.id === courseId);
                if (course) {
                    document.getElementById('modalCourseTitle').textContent = course.title;
                    document.getElementById('modalCourseDesc').textContent = course.desc;
                    enrollBtn.dataset.courseId = course.id;
                    coursesModal.show();
                }
            }
        });

        // Enroll button logic
        enrollBtn.addEventListener('click', () => {
            const courseId = parseInt(enrollBtn.dataset.courseId);
            const enrolledCourses = JSON.parse(localStorage.getItem('enrolledCourses')) || [];
            if (!enrolledCourses.includes(courseId)) {
                enrolledCourses.push(courseId);
                localStorage.setItem('enrolledCourses', JSON.stringify(enrolledCourses));
                alert('Course enrolled successfully!');
            } else {
                alert('You are already enrolled in this course.');
            }
            coursesModal.hide();
        });
    }

    // Tab navigation on course detail page
    const tabs = document.querySelectorAll('.nav-tabs .nav-link');
    const tabPanes = document.querySelectorAll('.tab-pane');

    if (tabs.length > 0) {
        tabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                // Deactivate all
                tabs.forEach(t => t.classList.remove('active'));
                tabPanes.forEach(p => p.classList.remove('active', 'show'));
                // Activate clicked tab and corresponding pane
                tab.classList.add('active');
                const target = document.querySelector(tab.getAttribute('href'));
                target.classList.add('active', 'show');
            });
        });
    }

    // Lesson navigation
    const lessons = document.querySelectorAll('.lesson');
    let currentLesson = 0;

    const showLesson = (index) => {
        lessons.forEach((lesson, i) => {
            lesson.style.display = i === index ? 'block' : 'none';
        });
        document.getElementById('prev-lesson-btn').disabled = index === 0;
        document.getElementById('next-lesson-btn').disabled = index === lessons.length - 1;
    };

    if (lessons.length > 0) {
        showLesson(currentLesson);

        document.getElementById('prev-lesson-btn').addEventListener('click', () => {
            if (currentLesson > 0) {
                currentLesson--;
                showLesson(currentLesson);
            }
        });

        document.getElementById('next-lesson-btn').addEventListener('click', () => {
            if (currentLesson < lessons.length - 1) {
                currentLesson++;
                showLesson(currentLesson);
            }
        });
    }
});

// js/main.js

const coursesData = [
    {
        id: 1,
        title: "HTML Fundamentals",
        category: "html",
        description: "Learn the basic structure and elements of web pages.",
        duration: "4 Weeks",
        material_link: "html_course_material.html" // <--- The key part
    },
    {
        id: 2,
        title: "Mastering CSS & Layouts",
        category: "css",
        description: "Dive deep into styling, flexbox, and grid systems.",
        duration: "6 Weeks",
        material_link: "css_course_material.html"
    },
    {
        id: 3,
        title: "JavaScript Basics for Web",
        category: "javascript",
        description: "Start coding with logic, functions, and DOM manipulation.",
        duration: "8 Weeks",
        material_link: "js_course_material.html"
    },
    // ... add other courses (Bootstrap, etc.)
];

// ... (coursesData array from Step 1)

const courseGrid = document.getElementById('course-grid');
const coursesModal = new bootstrap.Modal(document.getElementById('coursesModal'));
const enrollButton = document.getElementById('enroll-btn');

function renderCourses(courses) {
    courseGrid.innerHTML = ''; // Clear existing content
    courses.forEach(course => {
        const cardHTML = `
            <div class="col course-card" data-category="${course.category}">
                <div class="card h-100 shadow-sm">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${course.title}</h5>
                        <h6 class="card-subtitle mb-2 text-muted">${course.category.toUpperCase()}</h6>
                        <p class="card-text">${course.description.substring(0, 80)}...</p>
                        <p class="mt-auto mb-1 small text-info">Duration: ${course.duration}</p>
                        <button 
                            class="btn btn-primary mt-2 view-details" 
                            data-bs-toggle="modal" 
                            data-bs-target="#coursesModal"
                            data-course-id="${course.id}" 
                        >
                            View Details
                        </button>
                    </div>
                </div>
            </div>
        `;
        courseGrid.insertAdjacentHTML('beforeend', cardHTML);
    });

    attachDetailListeners(); // Call function to attach event listeners
}

// Initial render
renderCourses(coursesData);
// (You'd also call renderCourses inside your filter button logic)

// ... (All code from Step 2)

function attachDetailListeners() {
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', function() {
            const courseId = parseInt(this.getAttribute('data-course-id'));
            const course = coursesData.find(c => c.id === courseId);

            if (course) {
                // Update Modal Content
                document.getElementById('modalCourseTitle').textContent = course.title;
                document.getElementById('modalCourseDesc').textContent = course.description;

                // Set the link on the Enroll button
                // IMPORTANT: This links the button to the material_link
                enrollButton.setAttribute('data-material-link', course.material_link);

                // Check if user is already enrolled (Optional, advanced feature)
                // If enrolled, change button text to "Go to Course"
                // if (isUserEnrolled(courseId)) {
                //     enrollButton.textContent = "Go to Course";
                // } else {
                //     enrollButton.textContent = "Enroll";
                // }
            }
        });
    });

    // Handle the Enroll button click
    enrollButton.addEventListener('click', function() {
        const materialLink = this.getAttribute('data-material-link');
        if (materialLink) {
            // 1. (Optional) Log the enrollment to a database via an API call
            // registerEnrollment(courseId);

            // 2. Redirect the user to the course material page
            window.location.href = materialLink;
        }
        coursesModal.hide(); // Close the modal
    });
}