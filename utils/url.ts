export const BASE_URL = process.env.BASE_URL;
if (!BASE_URL) {
  throw new Error(
    "Missing BASE_URL in environment variables (.env or GitHub Secrets)",
  );
}
