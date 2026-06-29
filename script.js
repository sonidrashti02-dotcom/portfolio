/* ==========================================================================
   Drashti Soni - Portfolio Script Interactivity
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // 1. Preloader Initialization
    const preloader = document.getElementById("preloader");
    const preloaderBar = document.querySelector(".progress-bar-fill");
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 15) + 5;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            // Fade out preloader
            setTimeout(() => {
                preloader.style.opacity = "0";
                preloader.style.visibility = "hidden";
                document.body.style.overflow = "auto";
                
                // Trigger initial scroll animations manually for top elements
                triggerScrollAnimations();
            }, 300);
        }
        preloaderBar.style.width = `${progress}%`;
    }, 50);

    // Disable scroll during preload
    document.body.style.overflow = "hidden";

    // 2. Mobile Sidebar Navigation Drawer Toggle
    const navToggle = document.querySelector(".nav-toggle");
    const sidebar = document.getElementById("sidebar");
    const navLinks = document.querySelectorAll(".nav-link");

    if (navToggle) {
        navToggle.addEventListener("click", () => {
            navToggle.classList.toggle("open");
            sidebar.classList.toggle("open");
        });
    }

    // Close sidebar on link click (mobile responsive mode)
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (window.innerWidth <= 1024) {
                navToggle.classList.remove("open");
                sidebar.classList.remove("open");
            }
        });
    });

    // Close sidebar when clicking outside
    document.addEventListener("click", (e) => {
        if (window.innerWidth <= 1024 && 
            sidebar.classList.contains("open") && 
            !sidebar.contains(e.target) && 
            !navToggle.contains(e.target)) {
            navToggle.classList.remove("open");
            sidebar.classList.remove("open");
        }
    });

    // 3. Scrollspy (Active Section Highlighting) & Sticky Layout Trackers
    const sections = document.querySelectorAll("section");
    
    function scrollSpy() {
        const scrollPos = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute("id");
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("data-sec") === sectionId) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }

    window.addEventListener("scroll", scrollSpy);
    window.addEventListener("resize", scrollSpy);

    // 4. Scroll-Trigger Animations (Intersection Observer)
    const animationElements = document.querySelectorAll(".animate-on-scroll");

    const scrollObserverOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show-animate");
                // Optional: Stop observing after animation triggers
                observer.unobserve(entry.target);
            }
        });
    }, scrollObserverOptions);

    animationElements.forEach(el => {
        scrollObserver.observe(el);
    });

    // Fallback if IntersectionObserver is not supported
    function triggerScrollAnimations() {
        animationElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const viewHeight = Math.max(document.documentElement.clientHeight, window.innerHeight);
            if (!(rect.bottom < 0 || rect.top - viewHeight >= -100)) {
                el.classList.add("show-animate");
            }
        });
    }

    // 5. Dynamic Mock GitHub Heatmap Chart Generation
    const heatmapGrid = document.getElementById("github-heatmap-grid");
    
    if (heatmapGrid) {
        // We will generate 371 cells (53 columns x 7 days)
        const cellCount = 371;
        const now = new Date();
        
        // Generate mock commits data
        for (let i = 0; i < cellCount; i++) {
            const cell = document.createElement("div");
            cell.classList.add("heatmap-cell");
            
            // Randomly assign contribution level (shades of green)
            // Weight probability: 0 (65%), 1 (18%), 2 (10%), 3 (5%), 4 (2%)
            const rand = Math.random();
            let level = 0;
            let commits = 0;
            
            if (rand > 0.98) {
                level = 4;
                commits = Math.floor(Math.random() * 5) + 12; // 12-16 commits
            } else if (rand > 0.93) {
                level = 3;
                commits = Math.floor(Math.random() * 4) + 8;  // 8-11 commits
            } else if (rand > 0.83) {
                level = 2;
                commits = Math.floor(Math.random() * 5) + 3;  // 3-7 commits
            } else if (rand > 0.65) {
                level = 1;
                commits = Math.floor(Math.random() * 2) + 1;  // 1-2 commits
            }
            
            cell.classList.add(`color-${level}`);
            
            // Calculate date for this cell (from 370 days ago up to today)
            const cellDate = new Date();
            cellDate.setDate(now.getDate() - (cellCount - 1 - i));
            
            const dateStr = cellDate.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric"
            });
            
            // Create tooltip label
            const tooltipText = commits === 0 
                ? `No contributions on ${dateStr}` 
                : `${commits} contribution${commits > 1 ? 's' : ''} on ${dateStr}`;
            
            cell.setAttribute("title", tooltipText);
            heatmapGrid.appendChild(cell);
        }
    }

    // 6. Contact Form Validation & Submission Actions
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector(".submit-btn");
            const originalBtnHtml = submitBtn.innerHTML;
            
            // Validate inputs
            const nameInput = document.getElementById("form_name").value.trim();
            const emailInput = document.getElementById("form_email").value.trim();
            const messageInput = document.getElementById("form_message").value.trim();
            
            if (!nameInput || !emailInput || !messageInput) {
                showStatus("Please fill in all fields.", "error");
                return;
            }
            
            // Change button to sending state
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span>Sending...</span> <i class="fa-solid fa-circle-notch fa-spin"></i>`;
            
            // Mock API delay (1.5 seconds)
            setTimeout(() => {
                // Success trigger
                showStatus("Thank you! Your message has been sent successfully. Drashti will get back to you soon.", "success");
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;
                
                // Clear status after 5s
                setTimeout(() => {
                    formStatus.style.opacity = "0";
                    setTimeout(() => {
                        formStatus.textContent = "";
                        formStatus.className = "form-status";
                        formStatus.style.opacity = "1";
                    }, 400);
                }, 5000);
                
            }, 1500);
        });
    }

    function showStatus(msg, type) {
        formStatus.textContent = msg;
        formStatus.className = `form-status ${type}`;
    }

    // 7. Scroll-to-Top Floating progress arc & click triggers
    const scrollTopBtn = document.getElementById("scrollTopBtn");
    const progressPath = document.querySelector(".progress-circle path");
    
    if (scrollTopBtn && progressPath) {
        const pathLength = progressPath.getTotalLength();
        
        // Setup initial stroke layout
        progressPath.style.strokeDasharray = `${pathLength} ${pathLength}`;
        progressPath.style.strokeDashoffset = pathLength;
        
        const updateScrollProgress = () => {
            const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPos = window.scrollY;
            
            if (scrollPos > 300) {
                scrollTopBtn.classList.add("show");
            } else {
                scrollTopBtn.classList.remove("show");
            }
            
            // Draw progress circle border
            const progress = pathLength - (scrollPos * pathLength) / scrollTotal;
            progressPath.style.strokeDashoffset = progress;
        };
        
        window.addEventListener("scroll", updateScrollProgress);
        
        scrollTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
        
        // Initial call
        updateScrollProgress();
    }
});
