import bycript from "bcrypt";

async function hash(password) {
  const salRounds = saltRoundsGenerator();
  return await bycript.hash(password, salRounds);
}

function saltRoundsGenerator() {
  return process.env.NODE_ENV === "production" ? 14 : 1;
}

async function compare(password, hashPassword) {
  return await bycript.compare(password, hashPassword);
}

const password = {
  hash,
  compare,
};

export default password;
