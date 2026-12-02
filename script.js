function nomValide(ch) {
  if (ch.length == 0) {
    return false;
  }
  let i = 0;
  while (
    i < ch.length &&
    ((ch[i] >= "A" && ch[i] <= "Z") ||
      (ch[i] >= "a" && ch[i] <= "z") ||
      ch[i] == " ")
  ) {
    i++;
  }
  return i == ch.length;
}

function emailValide(ch) {
  let posAt = ch.indexOf("@");
  let posPoint = ch.lastIndexOf(".");
  if (
    posAt < 1 ||
    posPoint < posAt + 2 ||
    posPoint == ch.length - 1 ||
    ch.indexOf(" ") != -1
  ) {
    return false;
  }
  return true;
}

function verifierContact() {
  let nom = document.getElementById("nom").value;
  if (nomValide(nom) == false || nom.length < 3) {
    alert("Nom invalide (3 lettres minimum)");
    return false;
  }

  let email = document.getElementById("email").value;
  if (emailValide(email) == false) {
    alert("Adresse email invalide");
    return false;
  }

  let sujet = document.getElementById("sujet").value;
  if (sujet.length < 3) {
    alert("Sujet trop court (minimum 3 caractères)");
    return false;
  }

  let message = document.getElementById("message").value;
  if (message.length < 10) {
    alert("Message trop court (minimum 10 caractères)");
    return false;
  }

  return true;
}
