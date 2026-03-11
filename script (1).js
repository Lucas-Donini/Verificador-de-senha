function meuScopo() {
  const resultado = document.querySelector('.resultado');
  const form = document.querySelector('.form');
  const senha = document.querySelector('.senha');


  
  function adicionaSenha(event) {
    event.preventDefault();
    const definir = senha.value;
    resultado.innerHTML = '';

    if (definir === '') return;

    let temMaiuscula = false;
    let temNumero = false;

    for (let i = 0; i < definir.length; i++) {
      const letra = definir[i];

      if (!isNaN(letra)) {
        temNumero = true;
      }

      if (
        letra === letra.toUpperCase() &&
        letra !== letra.toLowerCase()
      ) {
        temMaiuscula = true;
      }
    }

    if (definir.length < 6) {
      resultado.innerHTML = '<p>Senha fraca</p>';
    }
    else if (
      definir.length > 10 &&
      temMaiuscula &&
      temNumero
    ) {
      resultado.innerHTML = '<p>Senha forte</p>';
    }
    else if (
      definir.length >= 6 &&
      definir.length <= 10 &&
      (temMaiuscula || temNumero)
    ) {
      resultado.innerHTML = '<p>Senha média</p>';
    }
    else {
      resultado.innerHTML = '<p>Senha fraca</p>';
    }
  }

  form.addEventListener('submit', adicionaSenha);
}
meuScopo();