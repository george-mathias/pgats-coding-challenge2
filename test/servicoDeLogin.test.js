import realizarLogin from '../src/servicoDeLogin.js'
import assert from 'node:assert'

describe('Teste das Funções de Login', () => {

    describe('Com sucesso', () => {

        it('Deve retornar "Logado com sucesso" quando o usuário e senha fornecidos forem encontrados', function () {

            const expectedMessage = 'Logado com sucesso'
            const resultado = realizarLogin('joao@example.com', '123456')
            assert.equal(resultado, expectedMessage)

        })        
    })

    describe('Com falha', () => {
        it('Deve retornar "Credenciais expiradas" quando a credencial estiver expirada', function () {

            const expectedMessage = 'Renove suas credenciais'
            const resultado = realizarLogin('jose@example.com', '123654')
            assert.equal(resultado, expectedMessage)

        })

        it('Deve retornar "Usuário não encontrado" quando o usuário não for encontrado', function () {

            const expectedMessage = 'Usuário não encontrado';
            const resultado = realizarLogin('joses@example.com', '123654');
            assert.equal(resultado, expectedMessage);

        })

        it('Deve retornar "Usuário ou senha incorretos" quando a senha não estiver correta', function () {

            const expectedMessage = 'Usuário ou senha incorretos';
            const resultado = realizarLogin('jose@example.com', '12365d4');
            assert.equal(resultado, expectedMessage);

        })
    })
})