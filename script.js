function calcular() {
  let n1 = document.getElementById("nota1").value;
  let n2 = document.getElementById("nota2").value;
  let n3 = document.getElementById("nota3").value;
  let mensagem = document.getElementById("mensagem");

  // verifica se esta vazio + mensagem
  if (n1 === "" || n2 === "" || n3 === "") {
    mensagem.textContent = "Preencha todas as notas!";
    return;
  }

  // converte para numero
  n1 = Number(n1);
  n2 = Number(n2);
  n3 = Number(n3);

  // verifica se e numero
  if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
    mensagem.textContent = "Digite apenas números!";
    return;
  }

  // verifica o intervalo + mensagem
  if (n1 < 0 || n1 > 10 || n2 < 0 || n2 > 10 || n3 < 0 || n3 > 10) {
    mensagem.textContent = "As notas devem ser entre 0 e 10!";
    return;
  }

  // média
  let media = (n1 + n2 + n3) / 3;

  // limite para casa decimal 
  media = media.toFixed(2);

  // if para aprovação
  if (media >= 7) {
    mensagem.textContent = "Média: " + media + " - Aprovado";
  } else if (media >= 5) {
    mensagem.textContent = "Média: " + media + " - Recuperação";
  } else {
    mensagem.textContent = "Média: " + media + " - Reprovado";
  }
}