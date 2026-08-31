import app from "./src/app.js";
import { ENV } from "./src/config/env.js";
console.log('server')
app.listen(ENV.PORT, () => {
  console.log(`Server running on port ${ENV.PORT || 5000}`);
});
