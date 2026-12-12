(() => {
    const photo = document.querySelectorAll(".detail-photo");
    const params = new URLSearchParams(location.search);
    const defaultIndex = Number(params.get("product") || 0);

    let thumbIndex = 0;

    photo.forEach(photo => {

        const prdImage = photo.querySelector(".detail-prd img");
        const thumbs = photo.querySelectorAll(".detail-thumb img");
        const prev = photo.querySelector(".detail-prev");
        const next = photo.querySelector(".detail-next");

        function showImage(num) {
            thumbIndex = Number(num);
            const thumb = thumbs[num];

            prdImage.src = thumb.dataset.full;

            thumbs.forEach(img => img.classList.remove("active"));
            thumb.classList.add("active");
        }

        thumbs.forEach(thumb => {
            thumb.addEventListener("click", e => {
                showImage(Number(e.target.dataset.index));
                e.preventDefault();
            });
        });

        showImage(0);
    });
})();