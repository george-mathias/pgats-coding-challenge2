let usuarios = [
  {
    id: 1,
    nome: "Joao Oliveira",
    email: "joao@example.com",
    senha: "123456",
    expirado: false
  },
  {
    id: 2,
    nome: "Jose da Silva",
    email: "jose@example.com",
    senha: "123654",
    expirado: true
  },
  {
    id: 3,
    nome: "Maria Santos",
    email: "maria@example.com",
    senha: "456123",
    expirado: true
  }
]

export default function realizarLogin(email, senha) {
  for (const usuario of usuarios) {

    if (usuario.email === email) {

      if (usuario.senha !== senha) {
        return "Usuário ou senha incorretos";
      }

      if (usuario.expirado) {
        return "Renove suas credenciais";
      }

      return "Logado com sucesso";
    }
  }

  return "Usuário não encontrado";
}

