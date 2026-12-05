const elements = document.querySelectorAll("body, h1, h2, h3, p, ul li, ul li a, table tr td, .expression, .label");
const lightImages = document.querySelectorAll(".image-light");
const darkImages = document.querySelectorAll(".image-dark");
const defaultScheme = "light";
let colorScheme = localStorage.getItem("eduColorScheme") || defaultScheme;

const toggleDark = () => {
  if (colorScheme === "light") {
    elements.forEach((el) => {
      el.classList.add("dark");
    });
    lightImages.forEach((img) => {
      img.style.visibility = "hidden";
    });
    darkImages.forEach((img) => {
      img.style.visibility = "visible";
    });
    localStorage.setItem("eduColorScheme", "dark");
    colorScheme = "dark";
  } else if (colorScheme === "dark") {
    elements.forEach((el) => {
      el.classList.remove("dark");
    });
    lightImages.forEach((img) => {
      img.style.visibility = "visible";
    });
    darkImages.forEach((img) => {
      img.style.visibility = "hidden";
    });
    localStorage.setItem("eduColorScheme", "light");
    colorScheme = "light";
  }
};

if (defaultScheme !== colorScheme) {
  colorScheme = defaultScheme;
  toggleDark();
}
