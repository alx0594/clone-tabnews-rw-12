import database from "infra/database.js";

describe("Módulo de Banco de Dados", () => {
  describe("Função getNewClient()", () => {
    test("Deve retornar um cliente conectado ao banco", async () => {
      const client = await database.getNewClient();
      expect(client).toBeDefined();
      expect(client.constructor.name).toBe("Client");

      const isConnected = client._connected;
      expect(isConnected).toBe(true);

      await client?.end();
    });
  });

  describe("Função query", () => {
    test("Deve retornar resultados válidos para uma query correta", async () => {
      const results = await database.query("SELECT 1 + 1 AS sum;");
      expect(results).toBeDefined();
      expect(results.rows[0].sum).toEqual(2);
    });

    test("Deve lançar error para query inválida", async () => {
      await expect(database.query("SELEC 1 + 1 AS sum;")).rejects.toThrow(
        "Falha na conexão com banco de dados ou query inválida."
      );
    });
  });
});
