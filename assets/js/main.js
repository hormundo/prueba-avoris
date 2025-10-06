document.addEventListener('DOMContentLoaded', function() {
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    const btnFilter = document.querySelector(".content__link");
    if (btnFilter) {
        btnFilter.addEventListener("click", (e) => {
            const filter = document.querySelector(".sidebar");
            filter.classList.add("d-flex");
        });
    }

    const btnCloseFilter = document.querySelector(".sidebar__close");
    if (btnCloseFilter) {
        btnCloseFilter.addEventListener("click", (e) => {
            const filter = document.querySelector(".sidebar");
            filter.classList.remove("d-flex");
        });
    }

    document.addEventListener('click', function(e) {
        const filter = document.querySelector('.sidebar');
        const btnFilter = document.querySelector(".content__link");

        if (!event.target.closest('.sidebar') && !event.target.closest('.filter-button')) {
            filter.classList.remove('d-flex');
        }
    });

    const toggleBreakdown = document.querySelectorAll(".card__breakdown-link");
    toggleBreakdown.forEach(button => {
        button.addEventListener("click", (e) => {
            e.stopPropagation();
            const idModal = e.target.dataset.modal;
            const modal = document.getElementById(idModal);

            const allModals = document.querySelectorAll('.breakdown-tooltip');
            allModals.forEach(tooltip => {
                if (tooltip.id !== idModal) {
                    tooltip.classList.remove('breakdown-tooltip--active');
                }
            });

            modal.classList.toggle('breakdown-tooltip--active');
        });
    });

    function closeBreakdown(e, id) {
        e.stopPropagation();
        const tooltip = document.getElementById(id);
        tooltip.classList.remove('breakdown-tooltip--active');
    }

    document.addEventListener('click', function(e) {
        if (!e.target.closest('.card__breakdown-container')) {
            const allTooltips = document.querySelectorAll('.breakdown-tooltip');
            allTooltips.forEach(t => {
                t.classList.remove('breakdown-tooltip--active');
            });
        }
    });
});