import { env } from "./config/env.js";

import app from "./app.js";
import connectToDB from "./config/mongoose.js";

connectToDB().then(() => {
  app.listen(env.PORT, () => {
    console.log(`Server is connected on port ${env.PORT}`);
  });
});
