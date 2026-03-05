const formSignin = document.getElementById("sigin");
const emailInput = document.getElementById("inputemail");
const passInput = document.getElementById("inputpass");

formSignin.addEventListener("submit", function (event) {
  event.preventDefault();

  const emailValue = emailInput.value;
  const passValue = passInput.value;

  const user = {
    email: emailValue,
    password: passValue,
  };

  console.log("user:");
  console.log(user);
});
