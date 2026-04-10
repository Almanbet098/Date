function updateClock() {
    const date = new Date();

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    const hour = String(date.getHours()).padStart(2, "0");
    const minute = String(date.getMinutes()).padStart(2, "0");
    const second = String(date.getSeconds()).padStart(2, "0");

    document.getElementById("date").textContent = `${day}.${month}.${year}`;
    document.getElementById("hour").textContent = `${hour}.${minute}.${second}`;
}

updateClock();
setInterval(updateClock, 1000);
