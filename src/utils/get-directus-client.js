import { createDirectus, rest, authentication, staticToken } from "@directus/sdk";

export const getDirectusClient = async () => {
  const url = import.meta.env.PUBLIC_DIRECTUS_URL;

  if (import.meta.env.DIRECTUS_STATIC_TOKEN) {
    return createDirectus(url)
      .with(staticToken(import.meta.env.DIRECTUS_STATIC_TOKEN))
      .with(rest());
  }

  const directus = createDirectus(url).with(authentication()).with(rest());

  if (import.meta.env.DIRECTUS_EMAIL && import.meta.env.DIRECTUS_PASSWORD) {
    await directus.login({
      email: import.meta.env.DIRECTUS_EMAIL,
      password: import.meta.env.DIRECTUS_PASSWORD,
    });
  }

  return directus;
};
