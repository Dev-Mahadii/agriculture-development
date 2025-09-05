const dateContainer = document.getElementById("footer-inner");
const dateTime = document.createElement("div");

const currentDate = new Date();

dateTime.innerHTML = `<div><h1 class="text-white lg:text-3xl md:text-sm text-center">${currentDate}</div>`

dateContainer.appendChild(dateTime);

