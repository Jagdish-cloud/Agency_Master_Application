import { app } from "./app.js";
import { env } from "./config/env.js";

const HOST = "127.0.0.1";

app.listen(env.PORT, HOST, () => {
  // eslint-disable-next-line no-console
  console.log(`Mudhro private admin backend listening on http://${HOST}:${env.PORT}`);
});
