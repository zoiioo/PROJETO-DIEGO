const form = document.getElementById('cadastro-form');

// Função para mostrar erro
function mostrarErro(id, mensagem) {
  let campo = document.getElementById(id);
  let small = document.getElementById(id + '-msg');
  small.textContent = mensagem;
  campo.classList.add('error');
  campo.classList.remove('success');
}

// Função para mostrar sucesso
function mostrarSucesso(id) {
  let campo = document.getElementById(id);
  let small = document.getElementById(id + '-msg');
  small.textContent = '✔';
  campo.classList.remove('error');
  campo.classList.add('success');
}

// Validações separadas
function validarNome() {
  let nome = document.getElementById('nome').value.trim();
  if(nome === '') {
    mostrarErro('nome', 'Nome obrigatório');
    return false;
  } else {
    mostrarSucesso('nome');
    return true;
  }
}

function validarEmail() {
  let email = document.getElementById('email').value.trim();
  let re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(re.test(email)) {
    mostrarSucesso('email');
    return true;
  } else {
    mostrarErro('email', 'E-mail inválido');
    return false;
  }
}

function validarCPF() {
  let cpf = document.getElementById('cpf').value.replace(/\D/g,'');
  if(cpf.length !== 11) {
    mostrarErro('cpf','CPF inválido');
    return false;
  }
  mostrarSucesso('cpf');
  return true;
}

function validarNascimento() {
  let nascimento = document.getElementById('nascimento').value;
  let data = new Date(nascimento);
  let hoje = new Date();
  let idade = hoje.getFullYear() - data.getFullYear();
  let mes = hoje.getMonth() - data.getMonth();
  if(mes < 0 || (mes === 0 && hoje.getDate() < data.getDate())) idade--;
  if(idade >= 18) {
    mostrarSucesso('nascimento');
    return true;
  } else {
    mostrarErro('nascimento','Idade mínima 18 anos');
    return false;
  }
}

function validarSexo() {
  let radios = document.getElementsByName('sexo');
  let selecionado = false;
  for(let i=0;i<radios.length;i++) {
    if(radios[i].checked) {
      selecionado = true;
      break;
    }
  }
  let msg = document.getElementById('sexo-msg');
  if(selecionado) {
    msg.textContent = '✔';
    return true;
  } else {
    msg.textContent = 'Selecione o sexo';
    return false;
  }
}


function validarTermos() {
  let termos = document.getElementById('termos');
  let msg = document.getElementById('termos-msg');
  if(termos.checked) {
    msg.textContent = '✔';
    return true;
  } else {
    msg.textContent = 'Aceite os termos';
    return false;
  }
}

// Evento submit
form.addEventListener('submit', function(e){
  e.preventDefault();

  let valido = true;

  if(!validarNome()) valido = false;
  if(!validarEmail()) valido = false;
  if(!validarCPF()) valido = false;
  if(!validarNascimento()) valido = false;
  if(!validarSexo()) valido = false;
  if(!validarTermos()) valido = false;

  if(valido) {
    alert('Cadastro realizado com sucesso!');
    form.reset();

    // Limpa mensagens e classes
    let inputs = form.querySelectorAll('input, select');
    inputs.forEach(function(input){
      input.classList.remove('success');
      input.classList.remove('error');
    });
    let messages = form.querySelectorAll('.message');
    messages.forEach(function(msg){
      msg.textContent = '';
    });
  }
});