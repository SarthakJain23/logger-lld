import { LogLevel } from "../enum/log-level.enum";
import { LogHandler } from "./log.handler";

export class DebugHandler extends LogHandler {
  protected canHandle(level: LogLevel): boolean {
    return level === LogLevel.DEBUG;
  }
}
