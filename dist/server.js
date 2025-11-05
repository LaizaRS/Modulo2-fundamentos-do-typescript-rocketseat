import express from "express";
import { creatCourse } from "./routes.js";
const app = express();
app.get("/", creatCourse);
app.listen(3333);
//# sourceMappingURL=server.js.map