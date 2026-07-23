/**
 * FUTURE_FS_01: Personal Professional Portfolio Script
 * Dynamic Theme Switcher, Project Filtering, Modal Viewer, and Form Handling
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- Theme Switcher ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;
    
    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        if (themeIcon) themeIcon.className = 'fa-solid fa-sun';
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('light-theme');
            const isLight = document.body.classList.contains('light-theme');
            localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
            
            if (themeIcon) {
                themeIcon.className = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
            }
        });
    }

    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
        
        // Close menu on link click
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    // --- Project Filtering ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // --- Modal Handling ---
    const projectModal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const modalBody = document.getElementById('modal-body');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');

    const projectData = {
        crm: {
            title: "Client Lead Management System (Mini CRM)",
            track: "Future Interns Task 2 (FS_02)",
            description: "A business dashboard application engineered to simplify lead generation, pipeline tracking, status transitions, and follow-up notes.",
            features: [
                "Dashboard metrics (Total Leads, Conversion Rate)",
                "Full CRUD capabilities with persistent localStorage",
                "Filter leads by status (New, Contacted, Converted)",
                "Interactive timestamped notes feed per lead",
                "CSV Export capability for reports"
            ],
            tech: ["HTML5", "CSS Grid & Variables", "Vanilla JavaScript ES6+", "localStorage API"],
            link: "../FUTURE_FS_02/index.html"
        },
        cafe: {
            title: "Velour Artisan Café & Pitch Deck",
            track: "Future Interns Task 3 (FS_03)",
            description: "A luxury local business website built for an artisan café featuring a customer menu, table reservation flow, and an executive pitch deck.",
            features: [
                "Interactive menu with category filters (Brunch, Dinner, Coffee)",
                "Table reservation booking form with real-time confirmation",
                "Integrated Live Pitch Deck detailing business growth strategy & ROI",
                "SEO-friendly layout and mobile responsive design"
            ],
            tech: ["HTML5", "Modern CSS", "JavaScript ES6+", "Pitch Modal Architecture"],
            link: "../FUTURE_FS_03/index.html"
        },
        portfolio: {
            title: "Personal Professional Portfolio",
            track: "Future Interns Task 1 (FS_01)",
            description: "A glassmorphism-inspired web portfolio designed to present developer skills, projects, career experience, and contact forms.",
            features: [
                "Dark & Light mode switcher",
                "Filterable project gallery & detail modals",
                "Client-side form validation & toast notifications",
                "Fully responsive layout and clean accessibility"
            ],
            tech: ["Semantic HTML5", "CSS Custom Variables", "JavaScript DOM API"],
            link: "#hero"
        }
    };

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-project');
            const data = projectData[key];
            if (!data) return;

            modalBody.innerHTML = `
                <span class="project-tag" style="position:static; display:inline-block; margin-bottom:12px;">${data.track}</span>
                <h2 style="font-size:1.6rem; margin-bottom:12px;">${data.title}</h2>
                <p style="color:var(--text-secondary); margin-bottom:20px;">${data.description}</p>
                <h4 style="margin-bottom:8px;">Key Technical Features:</h4>
                <ul style="margin-bottom:20px; padding-left:20px; color:var(--text-secondary);">
                    ${data.features.map(f => `<li style="margin-bottom:4px;">${f}</li>`).join('')}
                </ul>
                <h4 style="margin-bottom:8px;">Tech Stack:</h4>
                <div class="project-tech-stack" style="margin-bottom:24px;">
                    ${data.tech.map(t => `<span>${t}</span>`).join('')}
                </div>
                <div style="display:flex; gap:12px;">
                    <a href="${data.link}" class="btn btn-primary" target="_blank">Launch Project</a>
                    <button class="btn btn-outline" id="close-modal-inner">Close</button>
                </div>
            `;

            projectModal.classList.remove('hidden');

            const innerClose = document.getElementById('close-modal-inner');
            if (innerClose) {
                innerClose.addEventListener('click', () => projectModal.classList.add('hidden'));
            }
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', () => {
            projectModal.classList.add('hidden');
        });
    }

    if (projectModal) {
        projectModal.addEventListener('click', (e) => {
            if (e.target === projectModal) {
                projectModal.classList.add('hidden');
            }
        });
    }

    // --- Contact Form Submission ---
    const contactForm = document.getElementById('contact-form');
    const toast = document.getElementById('toast');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple validation check
            const name = document.getElementById('user-name').value;
            const email = document.getElementById('user-email').value;
            const message = document.getElementById('user-message').value;

            if (!name || !email || !message) return;

            // Trigger Toast
            if (toast) {
                toast.classList.remove('hidden');
                setTimeout(() => {
                    toast.classList.add('hidden');
                }, 4000);
            }

            // Reset Form
            contactForm.reset();
        });
    }
});
