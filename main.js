let face = document.querySelector(".face");
let leftHand = document.querySelector(".hand--left");
let rightHand = document.querySelector(".hand--right");
let username = document.querySelector(".username");
let password = document.querySelector(".password");
let tongue = document.querySelector(".breath");
let showbtn = document.querySelector(".password-button")
username.addEventListener("input", rotate);
username.addEventListener("focus", rotate);
username.addEventListener("blur", () => {
  face.style.transform = `rotate(0deg)`;
});
function rotate() {
  let usernameLength = username.value.length;
  if (usernameLength > 40) {
    return;
  }
  face.style.transform = `rotate(${20 - usernameLength}deg)`;
}
password.addEventListener("focus", () => {
  leftHand.classList.add("hide");
  rightHand.classList.add("hide");
  tongue.classList.remove("breath")
})
showbtn.addEventListener("mousedown", () => {
  password.type = "text";
  leftHand.classList.add("peek");
  rightHand.classList.add("peek");
  tongue.classList.add("breath")
})
showbtn.addEventListener("mouseup", () => {
  password.type = "password";
  leftHand.classList.remove("peek");
  rightHand.classList.remove("peek");
  leftHand.classList.add("hide");
  rightHand.classList.add("hide");
  tongue.classList.remove("breath")
})
showbtn.addEventListener("blur", () => {
  leftHand.classList.remove("hide");
  rightHand.classList.remove("hide");
})
password.addEventListener("blur", () => {
  leftHand.classList.remove("hide");
  rightHand.classList.remove("hide");
  tongue.classList.add("breath")
})