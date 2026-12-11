
document.addEventListener("DOMContentLoaded", () => {

    const landing = document.getElementById("landing");
    const folderScene = document.getElementById("folderScene");
    const openArchiveButton = document.getElementById("openArchive");

    const archive = document.getElementById("archive");
    const returnToTopButton = document.getElementById("returnToTop");

    const folderLinks = document.querySelectorAll(".folder-link");
    const archiveSections = document.querySelectorAll(".archive-section");

    let archiveIsOpen = false;
    let isReturningToCover = false;


    /* =========================
       OPEN THE ARCHIVE
    ========================== */

    function openArchive() {

        if (archiveIsOpen) return;

        archiveIsOpen = true;

        folderScene.classList.add("opened");
        landing.classList.add("opened");

        window.setTimeout(() => {

            archive.classList.add("visible");

            archive.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            updateReturnButton();

        }, 550);
    }

    openArchiveButton.addEventListener("click", openArchive);


    /* =========================
       FOLDER NAVIGATION
    ========================== */

    folderLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            event.preventDefault();

            const targetId = link.getAttribute("href");
            const targetSection = document.querySelector(targetId);

            if (!targetSection) return;

            folderLinks.forEach((folderLink) => {
                folderLink.classList.remove("active");
            });

            link.classList.add("active");

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            history.replaceState(null, "", targetId);

        });

    });


    /* =========================
       ACTIVE FOLDER ON SCROLL
    ========================== */

    function updateActiveFolder() {

        if (!archiveIsOpen || isReturningToCover) return;

        const activationPoint = window.innerHeight * 0.35;

        let currentSection = null;

        archiveSections.forEach((section) => {

            const sectionTop = section.getBoundingClientRect().top;
            const sectionBottom = section.getBoundingClientRect().bottom;

            if (
                sectionTop <= activationPoint &&
                sectionBottom > activationPoint
            ) {
                currentSection = section;
            }

        });

        if (!currentSection) return;

        const currentId = `#${currentSection.id}`;

        folderLinks.forEach((link) => {

            const isActive = link.getAttribute("href") === currentId;

            link.classList.toggle("active", isActive);

        });

    }


    /* =========================
       RETURN TO COVER BUTTON
    ========================== */

    function updateReturnButton() {

        if (!archiveIsOpen || isReturningToCover) return;

        const archiveTop = archive.getBoundingClientRect().top;

        if (archiveTop < -150) {
            returnToTopButton.classList.add("visible");
        } else {
            returnToTopButton.classList.remove("visible");
        }

    }


    function returnToCover() {

        if (!archiveIsOpen || isReturningToCover) return;

        isReturningToCover = true;

        returnToTopButton.classList.remove("visible");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        window.setTimeout(() => {

            archive.classList.remove("visible");
            folderScene.classList.remove("opened");
            landing.classList.remove("opened");

            archiveIsOpen = false;

            folderLinks.forEach((link) => {
                link.classList.remove("active");
            });

            if (folderLinks.length > 0) {
                folderLinks[0].classList.add("active");
            }

            history.replaceState(null, "", window.location.pathname);

            window.setTimeout(() => {
                isReturningToCover = false;
            }, 500);

        }, 650);

    }


    returnToTopButton.addEventListener("click", returnToCover);


    /* =========================
       SCROLL EVENTS
    ========================== */

    window.addEventListener("scroll", () => {

        updateReturnButton();
        updateActiveFolder();

    });


    /* =========================
       INITIAL PAGE STATE
    ========================== */

    archive.classList.remove("visible");
    folderScene.classList.remove("opened");
    landing.classList.remove("opened");

});
