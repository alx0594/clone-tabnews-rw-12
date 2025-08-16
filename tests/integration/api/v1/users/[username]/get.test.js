import orchestrator from "tests/orchestrator.js";
import { version as uuidVersion } from "uuid";

beforeAll(async () => {
  await orchestrator.waitForAllServices();
  await orchestrator.clearDatabase();
  await orchestrator.runPendingMigrations();
});

describe("GET /api/v1/users/[username]", () => {
  describe("Usuário anônimo", () => {
    test("Com usuário válido", async () => {
      // Enviando dados para testes de GET
      const response = await fetch("http://localhost:3000/api/v1/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: "alex",
          email: "alex@gmail.com",
          password: "senha123",
        }),
      });
      expect(response.status).toBe(201);

      const response1 = await fetch("http://localhost:3000/api/v1/users/alex");
      expect(response1.status).toBe(200);

      const response1Body = await response1.json();
      expect(response1Body).toEqual({
        id: response1Body.id,
        username: "alex",
        email: "alex@gmail.com",
        password: response1Body.password,
        created_at: response1Body.created_at,
        updated_at: response1Body.updated_at,
      });

      expect(uuidVersion(response1Body.id)).toBe(4);
      expect(Date.parse(response1Body.created_at)).not.toBeNaN();
      expect(Date.parse(response1Body.updated_at)).not.toBeNaN();
    });

    test("Com usuário inesistente", async () => {
      const response = await fetch(
        "http://localhost:3000/api/v1/users/UsuarioNaoExiste"
      );
      expect(response.status).toBe(404);

      const responseBody = await response.json();
      expect(responseBody).toEqual({
        name: "NotFoundError",
        message: "O usuário pesquisado não existe.",
        action: "Pesquise por um usuário existente.",
        status_code: 404,
      });
    });
  });
});
