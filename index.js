let durationData = [];
const cards = document.querySelectorAll('.card');
const durationCategoryList = document.getElementById("duration-category-list");

fetch('data.json')
    .then((response) => response.json())
    .then((data) => {
        durationData = data;
        render("daily");
    })
    .catch(error => {
        console.error('Failed to load data:', error);
    });

function getPreviousLabel(period){
    const labels = {
        'daily': 'Yesterday',
        'weekly': 'Last Week',
        'monthly': 'Last Month'
    }

    return labels[period];
}

function render(period){
    cards.forEach((card,index) => {
        const cardData = durationData[index];

        card.querySelector('.card-title').textContent = cardData.title;
        card.querySelector('.current-hours').textContent = `${cardData.timeframes[period].current}hrs`;
        card.querySelector('.previous-hours').textContent = `${getPreviousLabel(period)} - ${cardData.timeframes[period].previous}hrs`;
    })
}

durationCategoryList.addEventListener("click", (e) => {
    if(e.target.tagName !== 'LI')
        return;

    const period = e.target.textContent.toLowerCase();

    document.querySelector("#duration-category-list .active")?.classList.remove("active");
    e.target.classList.add('active');
    render(period);
})