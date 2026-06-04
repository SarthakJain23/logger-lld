import { LogMessage } from "../model/log-message.model";
import { LogFormatter } from "./log.formatter";

export class JsonFormatter implements LogFormatter {
  format(message: LogMessage): string {
    return JSON.stringify({
      level: message.level,
      message: message.message,
      timestamp: message.timestamp,
    });
  }
}
