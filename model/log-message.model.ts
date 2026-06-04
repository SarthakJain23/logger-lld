import { LogLevel } from "../enum/log-level.enum";

export class LogMessage {
  readonly level: LogLevel;
  readonly message: string;
  readonly timestamp: string;

  constructor(level: LogLevel, message: string) {
    this.level = level;
    this.message = message;
    this.timestamp = new Date().toISOString();
  }
}
