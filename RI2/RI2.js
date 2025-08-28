function Cliente(nome, telefoneCelular, email, endereco){
    this.nome = nome
    this.telefoneCelular = telefoneCelular
    this.email = email
    this.endereco = endereco
   
    this.descricao = function() {
        return "Nome: " + this.nome + "\n"
            + "telefone: " + this.telefoneCelular.ddd + ' ' + this.telefoneCelular.numero + "\n"
            + "email: " + this.email + "\n"
            + "endereço: " + this.endereco.estado + ', ' + this.endereco.cidade + ', ' + this.endereco.rua + ', ' + this.endereco.lote + "\n"
    }
}

function Endereco(estado, cidade, rua, lote){
    this.estado = estado
    this.cidade = cidade
    this.rua = rua
    this.lote = lote
}

function Celular(ddd, numero){
    this.ddd = ddd
    this.numero = numero
}


function ordenarClientesPorNome(clientes) {
    return clientes.slice().sort((a, b) => a.nome.localeCompare(b.nome))
}


let telefone1 = new Celular('11', '999999999')
let endereco1 = new Endereco('SP', 'São Paulo', 'Av paulista', '987')
let cliente1 = new Cliente('Carlos Conrado Heinz', telefone1, 'carlos.conrado@app.com', endereco1)

let telefone2 = new Celular('21', '988888888')
let endereco2 = new Endereco('RJ', 'Rio de Janeiro', 'Rua Copacabana', '123')
let cliente2 = new Cliente('Ana Beatriz', telefone2, 'ana.beatriz@app.com', endereco2)

let telefone3 = new Celular('31', '977777777')
let endereco3 = new Endereco('MG', 'Belo Horizonte', 'Av Afonso Pena', '456')
let cliente3 = new Cliente('Bruno Lima', telefone3, 'bruno.lima@app.com', endereco3)


let clientes = [cliente1, cliente2, cliente3]


let clientesOrdenados = ordenarClientesPorNome(clientes)


clientesOrdenados.forEach(c => console.log(c.descricao()))
