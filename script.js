class Funcionario {
  #salario;

  constructor(nome, cargo, salario) {
    this.nome = nome;
    this.cargo = cargo;
    this.#salario = salario;
  }

  get salario() {
    return this.#salario;
  }

  apresentar() {
    alert(`Oi meu nome é ${this.nome} e sou ${this.cargo}`);
  }

  calcularBonus() {
    const bonus = 10;
    if (this.#salario <= 0) return 0;
    return this.#salario * (bonus / 100);
  }

  verSalario() {
    alert(`Meu salário é ${this.#salario}`);
  }

  aumentarSalario(valor = 0) {
    if (this.#salario <= 0) return 0;
    if (!Number.isFinite(valor) || valor <= 0) return this.#salario;

    this.#salario += valor;
    return this.#salario;
  }
}

class Dev extends Funcionario {
  constructor(nome, cargo, salario, linguagem) {
    super(nome, cargo, salario);
    this.linguagem = linguagem;
  }

  calcularBonus() {
    const bonus = 20;
    if (this.salario <= 0) return 0;
    return this.salario * (bonus / 100);
  }

  apresentar() {
    alert(
      `Oi meu nome é ${this.nome} e sou ${this.cargo} e tenho conhecimento em ${this.linguagem}`,
    );
  }
}

class Designer extends Funcionario {
  constructor(nome, cargo, salario, ferramenta) {
    super(nome, cargo, salario);
    this.ferramenta = ferramenta;
  }

  calcularBonus() {
    const bonus = 15;
    if (this.salario <= 0) return 0;
    return this.salario * (bonus / 100);
  }

  apresentar() {
    alert(
      `Oi meu nome é ${this.nome} e sou ${this.cargo} e tenho conhecimento em ${this.ferramenta}`,
    );
  }
}

const funcionarios = [];

function cadastrarDev() {
  const nome = prompt('Digite o nome do Dev');
  const cargo = prompt('Defina o Cargo do Dev');
  const salario = Number(prompt('Defina o Salário do Dev'));
  const linguagem = prompt('Digite a linguagem do Dev');

  if (
    !nome ||
    !cargo ||
    !linguagem ||
    !Number.isFinite(salario) ||
    salario < 0
  ) {
    alert('Dados invalidos, tente novamente');
    return;
  }

  const dev = new Dev(nome, cargo, salario, linguagem);

  funcionarios.push(dev);
  alert('Dev cadastrado com sucesso!');
  return dev;
}

function cadastrarDesigner() {
  const nome = prompt('Digite o nome do Designer');
  const cargo = prompt('Defina o Cargo do Designer');
  const salario = Number(prompt('Defina o Salário do Designer'));
  const ferramenta = prompt('Digite a ferramente do Designer');

  if (
    !nome ||
    !cargo ||
    !ferramenta ||
    !Number.isFinite(salario) ||
    salario < 0
  ) {
    alert('Dados invalidos, tente novamente');
    return;
  }

  const designer = new Designer(nome, cargo, salario, ferramenta);

  funcionarios.push(designer);
  alert('Designer cadastrado com sucesso!');
  return funcionarios;
}

function listarFuncionarios() {
  if (funcionarios.length === 0) {
    alert(`Nenhum funcionario cadastrado`);
    return;
  }
  for (let cont = 0; cont < funcionarios.length; cont++) {
    funcionarios[cont].apresentar();
  }
}

function verSalario() {
  const consultaSalario = prompt('Digite o nome do funcionario');
  if (!consultaSalario) return;

  const nomeBuscado = consultaSalario.trim().toLowerCase();

  const funcionarioEncontrado = funcionarios.find((pessoa) => {
    return (
      pessoa instanceof Funcionario &&
      pessoa.nome.trim().toLowerCase() === nomeBuscado
    );
  });

  if (!funcionarioEncontrado) {
    alert('Funcionario não encontrado');
    return;
  }

  alert(
    `O salario de ${funcionarioEncontrado.nome} é R$ ${funcionarioEncontrado.salario.toFixed(2)}`
  );
}

function calcularBonus(){
}

function calcularBonusFuncionario() {
  const consultaNome = prompt('Digite o nome do funcionario');
  if (!consultaNome) return;

  const nomeBuscado = consultaNome.trim().toLowerCase();

  const funcionarioEncontrado = funcionarios.find((pessoa) => {
    return (
      pessoa instanceof Funcionario &&
      pessoa.nome.trim().toLowerCase() === nomeBuscado
    );
  });

  if (!funcionarioEncontrado) {
    alert('Funcionario não encontrado');
    return;
  }

  const bonus = funcionarioEncontrado.calcularBonus();

  alert(
  `O bônus de ${funcionarioEncontrado.nome} (${funcionarioEncontrado.cargo}) é R$ ${bonus.toFixed(2)}; com o salário de R$ ${funcionarioEncontrado.salario.toFixed(2)}, fica R$ ${(funcionarioEncontrado.salario + bonus).toFixed(2)}`
);
}

let opcao;

do {
  opcao = prompt(`Escola - Menu Principal
    
    1 - cadastrar Dev
    2 - cadastrar Designer
    3 - listar pessoas
    4 - Ver salario
    5 - Ver Bonus
    0 - sair`);

  switch (opcao) {
    case '1':
      cadastrarDev();
      break;

    case '2':
      cadastrarDesigner();
      break;

    case '3':
      listarFuncionarios();
      break;

    case'4':
    verSalario()
    break;

    case'5':
    calcularBonusFuncionario()
    break;

    case '0':
      alert('Encerrando Sistema...');
      break;

    default:
      alert('opção invalida');
  }
} while (opcao !== '0');
