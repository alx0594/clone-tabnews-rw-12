O bloco `describe()` deve contextualizar o que está sendo testado.
Exemplo:

```javascript
describe("Conexão com banco de dados PostgreSQL");
describe("Quando a conexão com o banco de dados falha");
```

O bloco `test()` deve **descrever o comportamento esperado** (o que o código deve fazer)

Exemplo:

```javascript
test("Deve retornar um client conectado ao banco de dados");
test("Deve retornar um erro se a query for inválida");
test("Deve retornar os dados da tabela user");
test("deve lançar erro quando o banco estiver indisponível").
```

**Boas práticas**

Use frases do tipo "deve..." ou "retorna...".

Estrutura recomendada:

```javascript
describe("Módulo de banco de dados", () => {
  describe("Função getNewClient", () => {
    test("deve retornar um cliente conectado ao banco", () => {
      // ...
    });

    test("deve lançar erro se a conexão falhar", () => {
      // ...
    });
  });

  describe("Função query", () => {
    test("deve retornar resultados válidos para uma query correta", () => {
      // ...
    });

    test("deve lançar erro para uma query inválida", () => {
      // ...
    });
  });
});
```
