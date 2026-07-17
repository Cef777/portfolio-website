// Add a simple scroll-reveal effect
document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll("section");

    const revealSection = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    };

    const sectionObserver = new IntersectionObserver(revealSection, {
        root: null,
        threshold: 0.15, // Trigger when 15% of the section is visible
    });

    sections.forEach(section => {
        section.style.opacity = 0;
        section.style.transform = "translateY(30px)";
        section.style.transition = "opacity 0.8s ease, transform 0.8s ease";
        sectionObserver.observe(section);
    });

    // Lightbox for Experience proof (certificates / photos)
    const lightboxOverlay = document.getElementById("lightboxOverlay");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxClose = document.getElementById("lightboxClose");
    const proofButtons = document.querySelectorAll(".proof-btn");

    const openLightbox = (imgSrc, caption) => {
        lightboxImage.src = imgSrc;
        lightboxImage.alt = caption;
        lightboxCaption.textContent = caption;
        lightboxOverlay.classList.add("active");
        document.body.style.overflow = "hidden";
    };

    const closeLightbox = () => {
        lightboxOverlay.classList.remove("active");
        document.body.style.overflow = "";
    };

    proofButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const imgSrc = btn.getAttribute("data-img");
            const caption = btn.getAttribute("data-caption");
            openLightbox(imgSrc, caption);
        });
    });

    lightboxClose.addEventListener("click", closeLightbox);

    // Close when clicking outside the content box
    lightboxOverlay.addEventListener("click", (e) => {
        if (e.target === lightboxOverlay) {
            closeLightbox();
        }
    });

    // Close with the Escape key
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightboxOverlay.classList.contains("active")) {
            closeLightbox();
        }
    });

    // Fullscreen Document Viewer (Google Drive Summary Reports)
    const docViewerOverlay = document.getElementById("docViewerOverlay");
    const docViewerFrame = document.getElementById("docViewerFrame");
    const docViewerTitle = document.getElementById("docViewerTitle");
    const docViewerOpenNewTab = document.getElementById("docViewerOpenNewTab");
    const docViewerClose = document.getElementById("docViewerClose");
    const reportButtons = document.querySelectorAll(".report-btn");

    const openDocViewer = (embedUrl, linkUrl, title) => {
        docViewerFrame.src = embedUrl;
        docViewerOpenNewTab.href = linkUrl || embedUrl;
        docViewerTitle.textContent = title || "Document";
        docViewerOverlay.classList.add("active");
        document.body.style.overflow = "hidden";
    };

    const closeDocViewer = () => {
        docViewerOverlay.classList.remove("active");
        docViewerFrame.src = ""; // stop loading, free memory
        document.body.style.overflow = "";
    };

    reportButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const embedUrl = btn.getAttribute("data-embed");
            const linkUrl = btn.getAttribute("data-link");
            const title = btn.getAttribute("data-title");
            openDocViewer(embedUrl, linkUrl, title);
        });
    });

    docViewerClose.addEventListener("click", closeDocViewer);

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && docViewerOverlay.classList.contains("active")) {
            closeDocViewer();
        }
    });

    // Case Study Blog Overlays (Medium-style project write-ups)
    const projectCards = document.querySelectorAll(".project-card[data-blog]");
    const blogCloseButtons = document.querySelectorAll(".blog-close");

    const openBlogOverlay = (overlay) => {
        overlay.classList.add("active");
        overlay.scrollTop = 0;
        document.body.style.overflow = "hidden";
    };

    const closeBlogOverlay = (overlay) => {
        overlay.classList.remove("active");
        document.body.style.overflow = "";
    };

    projectCards.forEach(card => {
        const blogId = card.getAttribute("data-blog");
        const overlay = document.getElementById(blogId);
        if (!overlay) return;

        card.addEventListener("click", () => openBlogOverlay(overlay));

        // Keyboard accessibility: Enter or Space opens the case study
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openBlogOverlay(overlay);
            }
        });
    });

    blogCloseButtons.forEach(closeBtn => {
        closeBtn.addEventListener("click", () => {
            const overlay = closeBtn.closest(".blog-overlay");
            if (overlay) closeBlogOverlay(overlay);
        });
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            document.querySelectorAll(".blog-overlay.active").forEach(overlay => {
                closeBlogOverlay(overlay);
            });
        }
    });
});