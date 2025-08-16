import database from "infra/database.js";
import { ValidationError, NotFoundError } from "infra/error.js";
import password from "./password.js";

async function findOneByUsername(username) {
  const results = await database.query({
    text: `
      SELECT
        *
      FROM
        users
      WHERE
        LOWER(username) = LOWER($1)
      LIMIT
        1
    ;`,
    values: [username],
  });

  if (results.rowCount === 0) {
    throw new NotFoundError({
      message: "O usuário pesquisado não existe.",
      action: "Pesquise por um usuário existente.",
    });
  }
  return results.rows[0];
}

async function create(userInputValues) {
  await userUniqueValidation(userInputValues.username);
  await emailUniqueValidation(userInputValues.email);
  await hashPassworInObject(userInputValues);

  const newUser = await runInsertQuery(userInputValues);
  return newUser;

  async function hashPassworInObject(userInputValues) {
    const hashPassword = await password.hash(userInputValues.password);
    userInputValues.password = hashPassword;
  }

  async function runInsertQuery(userInputValues) {
    const results = await database.query({
      text: `
        INSERT INTO
          users (username, email, password)
        VALUES
          ($1, $2, $3)
        RETURNING
          *
      `,
      values: [
        userInputValues.username,
        userInputValues.email,
        userInputValues.password,
      ],
    });
    return results.rows[0];
  }
}

async function update(username, userInputValues) {
  const currentUser = await findOneByUsername(username);

  if ("username" in userInputValues) {
    await userUniqueValidation(userInputValues.username);
  }

  if ("email" in userInputValues) {
    await emailUniqueValidation(userInputValues.email);
  }

  const userWithNewValues = { ...currentUser, ...userInputValues };

  const updatedUser = await runUpdateQuery(userWithNewValues);
  return updatedUser;

  async function runUpdateQuery(userWithNewValues) {
    const results = await database.query({
      text: `
      UPDATE
        users
      SET
        username = $2,
        email = $3,
        password = $4,
        updated_at = timezone('utc', now())
      WHERE 
        id = $1
      RETURNING
        *
      `,
      values: [
        userWithNewValues.id,
        userWithNewValues.username,
        userWithNewValues.email,
        userWithNewValues.password,
      ],
    });
    return results.rows[0];
  }
}

async function emailUniqueValidation(email) {
  const results = await database.query({
    text: `
      SELECT 
        email
      FROM
        users
      WHERE
        LOWER(email) = LOWER($1)
    ;`,
    values: [email],
  });
  if (results.rowCount > 0) {
    throw new ValidationError({
      message: "O email já existe.",
      action: "Utilizar outro email para realizar o cadastro.",
    });
  }
}

async function userUniqueValidation(username) {
  const results = await database.query({
    text: `
    SELECT 
      username
    FROM
      users
    WHERE
      LOWER(username) = LOWER($1)
    `,
    values: [username],
  });

  if (results.rowCount > 0) {
    throw new ValidationError({
      message: "O usuário já existe.",
      action: "Utilizar outro usuário para realizar o cadastro.",
    });
  }
}

const user = {
  create,
  findOneByUsername,
  update,
};

export default user;
