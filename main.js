const toggler = document.querySelector(".nav__toggler");
const navbar = document.querySelector(".nav");
toggler.addEventListener("click", (e) => {
  navbar.classList.toggle("nav__expanded");
});



const tabs = document.querySelectorAll(".tab");
const tabcontents = document.querySelectorAll(".tab-content");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targTabcontent = document.querySelector(`#${tab.dataset.tabTarget}`);

    // REMOVE PREVIOUS AVTIVED CLASSES
    tabs.forEach((tab) => tab.classList.remove("active"));
    tabcontents.forEach((tabcontent) => tabcontent.classList.remove("active"));

    // ADD NEW ACTIVE CLASSES
    tab.classList.add("active");
    targTabcontent.classList.add("active");
  });
});
