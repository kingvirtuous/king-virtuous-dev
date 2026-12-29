import { neon } from "@neondatabase/serverless";
import { hashPassword } from "better-auth/crypto";
import { config } from "dotenv";
import { randomUUID } from "node:crypto";
import process from "node:process";
import { createInterface } from "node:readline";
import { fileURLToPath, URL } from "node:url";

config({ path: fileURLToPath(new URL("../../../packages/database/.env", import.meta.url)) });

function ask(prompt) {
  const readline = createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    readline.question(prompt, (answer) => {
      readline.close();
      resolve(answer);
    });
  });
}

function askHidden(prompt) {
  const stdin = process.stdin;

  if (!stdin.isTTY || typeof stdin.setRawMode !== "function") {
    throw new Error("Run the owner bootstrap from an interactive terminal.");
  }

  return new Promise((resolve, reject) => {
    let value = "";

    const cleanup = () => {
      stdin.off("data", handleInput);
      stdin.setRawMode(false);
      stdin.pause();
      process.stdout.write("\n");
    };

    const handleInput = (key) => {
      if (key === "\u0003") {
        cleanup();
        reject(new Error("Owner bootstrap canceled."));
      } else if (key === "\r" || key === "\n") {
        cleanup();
        resolve(value);
      } else if (key === "\u007f" || key === "\b") {
        if (value.length > 0) {
          value = value.slice(0, -1);
          process.stdout.write("\b \b");
        }
      } else {
        value += key;
        process.stdout.write("*".repeat([...key].length));
      }
    };

    process.stdout.write(prompt);
    stdin.setRawMode(true);
    stdin.setEncoding("utf8");
    stdin.resume();
    stdin.on("data", handleInput);
  });
}

async function main() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is missing. Set it in packages/database/.env first.");
  }

  const sql = neon(databaseUrl);
  const existingUsers = await sql`SELECT id FROM users LIMIT 1`;
  if (existingUsers.length > 0) {
    throw new Error(
      "An owner account already exists; bootstrap only works on an empty users table.",
    );
  }

  process.stdout.write(
    "This creates the first owner account in the database configured by DATABASE_URL.\n",
  );
  const confirmation = await ask('Type "CREATE OWNER" to continue: ');
  if (confirmation !== "CREATE OWNER") {
    throw new Error("Owner bootstrap canceled.");
  }

  const name = (await ask("Owner name: ")).trim();
  const email = (await ask("Owner email: ")).trim().toLowerCase();
  if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Enter a name and a valid email address.");
  }

  const password = await askHidden("Owner password (12-128 characters): ");
  if (password.length < 12 || password.length > 128) {
    throw new Error("Password must be between 12 and 128 characters.");
  }
  const passwordConfirmation = await askHidden("Confirm owner password: ");
  if (password !== passwordConfirmation) {
    throw new Error("The passwords did not match.");
  }

  const id = randomUUID();
  const passwordHash = await hashPassword(password);
  await sql.transaction([
    sql`INSERT INTO users (id, name, email, email_verified)
      VALUES (${id}, ${name}, ${email}, true)`,
    sql`INSERT INTO accounts (id, account_id, provider_id, user_id, password)
      VALUES (${randomUUID()}, ${id}, 'credential', ${id}, ${passwordHash})`,
  ]);

  process.stdout.write(
    `Owner account created for ${email}. Sign in at /admin/login and complete authenticator setup.\n`,
  );
}

main().catch((error) => {
  const message = error instanceof Error ? error.message : "Unknown error.";
  const safeMessage = message.replace(
    /postgres(?:ql)?:\/\/[^\s"'\\\]]+/gi,
    "[connection string redacted]",
  );
  process.stderr.write(`Owner bootstrap failed: ${safeMessage}\n`);
  process.exitCode = 1;
});
