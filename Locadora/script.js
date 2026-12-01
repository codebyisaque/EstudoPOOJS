class Veiculo {
  #diaria;

  constructor(marca, modelo, diaria) {
    this.marca = marca;
    this.modelo = modelo;
    this.#diaria = diaria;
  }

  get diaria() {
    return this.#diaria;
  }

  descricao() {
    return `${this.marca} ${this.modelo} - Diária base: R$ ${this.#diaria.toFixed(2)}`;
  }

  calcularAluguel(dias) {
    if (!Number.isFinite(dias) || dias <= 0 || this.#diaria <= 0) return 0;
    return this.#diaria * dias;
  }
}

class Carro extends Veiculo {
  constructor(marca, modelo, diaria, portas) {
    super(marca, modelo, diaria);
    this.portas = portas;
  }

  descricao() {
    return `${this.marca} ${this.modelo} (${this.portas} portas) - Diária base: R$ ${this.diaria.toFixed(2)}`;
  }

  calcularAluguel(dias) {
    if (!Number.isFinite(dias) || dias <= 0 || this.diaria <= 0) return 0;
    const taxaLimpeza = 40;
    return this.diaria * dias + taxaLimpeza;
  }
}

class Moto extends Veiculo {
  constructor(marca, modelo, diaria, cilindradas) {
    super(marca, modelo, diaria);
    this.cilindradas = cilindradas;
  }

  descricao() {
    return `${this.marca} ${this.modelo} (${this.cilindradas}cc) - Diária base: R$ ${this.diaria.toFixed(2)}`;
  }


  calcularAluguel(dias) {
    if (!Number.isFinite(dias) || dias <= 0 || this.diaria <= 0) return 0;
    const subtotal = this.diaria * dias;
    return subtotal * 0.9;
  }
}

class Locadora {
  constructor() {
    this.veiculos = [];
  }

  adicionarVeiculo(veiculo) {
    if (!(veiculo instanceof Veiculo)) {
      alert('Veículo inválido');
      return;
    }
    this.veiculos.push(veiculo);
  }

  listarVeiculos() {
    if (this.veiculos.length === 0) {
      alert('Nenhum veículo cadastrado na locadora');
      return;
    }

    let lista = '=== VEÍCULOS CADASTRADOS ===\n\n';
    for (let i = 0; i < this.veiculos.length; i++) {
      lista += `${i + 1}. ${this.veiculos[i].descricao()}\n`;
    }
    alert(lista);
  }

  calcularTotal(dias) {
    if (!Number.isFinite(dias) || dias <= 0) return 0;

    let total = 0;
    for (let i = 0; i < this.veiculos.length; i++) {
      total += this.veiculos[i].calcularAluguel(dias);
    }
    return total;
  }

  removerVeiculo(modelo) {
    if (!modelo) return false;

    const modeloBuscado = modelo.trim().toLowerCase();
    const indice = this.veiculos.findIndex(
      (v) => v.modelo.trim().toLowerCase() === modeloBuscado,
    );

    if (indice === -1) {
      return false;
    }

    this.veiculos.splice(indice, 1);
    return true;
  }
}

const locadora = new Locadora();

function cadastrarCarro() {
  const marca = prompt('Digite a marca do Carro');
  const modelo = prompt('Digite o modelo do Carro');
  const diaria = Number(prompt('Digite o valor da diária do Carro'));
  const portas = Number(prompt('Digite a quantidade de portas'));

  if (
    !marca ||
    !modelo ||
    !Number.isFinite(diaria) ||
    diaria <= 0 ||
    !Number.isFinite(portas) ||
    portas <= 0
  ) {
    alert('Dados inválidos, tente novamente');
    return;
  }

  const carro = new Carro(marca, modelo, diaria, portas);
  locadora.adicionarVeiculo(carro);
  alert('Carro cadastrado com sucesso!');
  return carro;
}

function cadastrarMoto() {
  const marca = prompt('Digite a marca da Moto');
  const modelo = prompt('Digite o modelo da Moto');
  const diaria = Number(prompt('Digite o valor da diária da Moto'));
  const cilindradas = Number(prompt('Digite as cilindradas da Moto'));

  if (
    !marca ||
    !modelo ||
    !Number.isFinite(diaria) ||
    diaria <= 0 ||
    !Number.isFinite(cilindradas) ||
    cilindradas <= 0
  ) {
    alert('Dados inválidos, tente novamente');
    return;
  }

  const moto = new Moto(marca, modelo, diaria, cilindradas);
  locadora.adicionarVeiculo(moto);
  alert('Moto cadastrada com sucesso!');
  return moto;
}

function calcularAluguelIndividual() {
  if (locadora.veiculos.length === 0) {
    alert('Nenhum veículo cadastrado');
    return;
  }

  const modeloConsulta = prompt('Digite o modelo do veículo');
  if (!modeloConsulta) return;

  const dias = Number(prompt('Digite a quantidade de dias'));
  if (!Number.isFinite(dias) || dias <= 0) {
    alert('Quantidade de dias inválida');
    return;
  }

  const modeloBuscado = modeloConsulta.trim().toLowerCase();
  const veiculoEncontrado = locadora.veiculos.find(
    (v) => v.modelo.trim().toLowerCase() === modeloBuscado,
  );

  if (!veiculoEncontrado) {
    alert('Veículo não encontrado');
    return;
  }

  const valor = veiculoEncontrado.calcularAluguel(dias);
  alert(
    `Aluguel de ${veiculoEncontrado.marca} ${veiculoEncontrado.modelo} por ${dias} dia(s): R$ ${valor.toFixed(2)}`,
  );
}

function calcularTotalLocadoraMenu() {
  if (locadora.veiculos.length === 0) {
    alert('Nenhum veículo cadastrado');
    return;
  }

  const dias = Number(prompt('Digite a quantidade de dias para o total'));
  if (!Number.isFinite(dias) || dias <= 0) {
    alert('Quantidade de dias inválida');
    return;
  }

  const total = locadora.calcularTotal(dias);
  alert(`Valor total da locadora para ${dias} dia(s): R$ ${total.toFixed(2)}`);
}

function removerVeiculoMenu() {
  if (locadora.veiculos.length === 0) {
    alert('Nenhum veículo cadastrado');
    return;
  }

  const modeloRemover = prompt('Digite o modelo do veículo que deseja remover');
  if (!modeloRemover) return;

  const removido = locadora.removerVeiculo(modeloRemover);
  if (removido) {
    alert(`Veículo de modelo "${modeloRemover}" removido com sucesso!`);
  } else {
    alert('Veículo não encontrado');
  }
}

let opcao;

do {
  opcao = prompt(`Locadora de Veículos - Menu Principal

    1 - Cadastrar Carro
    2 - Cadastrar Moto
    3 - Listar veículos
    4 - Calcular aluguel por veículo
    5 - Calcular total da locadora
    6 - Remover veículo por modelo
    0 - Sair`);

  switch (opcao) {
    case '1':
      cadastrarCarro();
      break;

    case '2':
      cadastrarMoto();
      break;

    case '3':
      locadora.listarVeiculos();
      break;

    case '4':
      calcularAluguelIndividual();
      break;

    case '5':
      calcularTotalLocadoraMenu();
      break;

    case '6':
      removerVeiculoMenu();
      break;

    case '0':
      alert('Encerrando Sistema...');
      break;

    default:
      alert('Opção inválida');
  }
} while (opcao !== '0');