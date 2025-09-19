import "reflect-metadata"
// import "./utils/common/common-types";
import express, { Application } from "express";
import { Server as HttpServer } from "http";
import bodyParser from "body-parser";
import { connectDB } from "./utils/db/mongo.db";
import initRoute from "./routes";
import { responseFormatter } from "./middlewares/responseFormatter";
class Server {
  public app: Application = express();
  private httpServer: HttpServer;

  constructor() {
    this.httpServer = new HttpServer(this.app);
    this.config();
    this.middleware();
    this.routes();
  }

  private config() {
    connectDB();
  }

  private middleware() {
      this.app.use(express.json());
      this.app.use(bodyParser.json());
      this.app.use(responseFormatter);
  }

  private routes() {
    initRoute(this.app);
  }

  public listen(Port: Number | String): void {
    this.httpServer.listen(Port, () => {
      console.log(`Server running at PORT ${Port}`);
    });
  }
}

const severInstance = new Server();
console.log("Server instance created!");
export {severInstance}
export default severInstance.app;
