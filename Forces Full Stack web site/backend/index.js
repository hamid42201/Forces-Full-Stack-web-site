import app from "./app.js";
import { runVacancySync, startVacancyCron } from "./jobs/vacancySync.js";

const port = Number(process.env.PORT) || 5000;
app.listen(port, () => console.log(`Server listening on port ${port}`));
startVacancyCron();
runVacancySync().catch((error) => {
  console.error("[Initial Vacancy Sync Error]:", error.message);
});
