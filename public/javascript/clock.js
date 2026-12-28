const p_time = document.querySelector(".clock_container p");
const p_date = document.querySelector("#calendar_container p");


function updateClock() {
  const now = new Date();

  
  const time = now.toLocaleTimeString("pl-PL", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  
  const date = now.toLocaleDateString("pl-PL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });

  p_time.textContent = time;
  p_date.textContent = date;
}


setInterval(updateClock, 1000);
updateClock(); 

