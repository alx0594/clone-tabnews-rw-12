import orchestrator from "tests/orchestrator.js";

beforeAll(async () => {
  await orchestrator.waitForAllServices();
  await orchestrator.clearDatabase();
  await orchestrator.runPendingMigrations();
});

describe("PATCH /api/v1/users/[username]", () => {
  describe("Usuário anônimo", () => {
    test("Com usuário válido", async () => {
      const response = await fetch("http://localhost:3000/api/v1/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: "Alex",
          email: "alx@gmail.com",
          password: "senha123",
        }),
      });
      expect(response.status).toBe(201);

      const response1 = await fetch("http://localhost:3000/api/v1/users/Alex", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: "Alex01",
        }),
      });
      expect(response1.status).toBe(204);
    });
  });
});
