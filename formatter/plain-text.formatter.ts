import { LogMessage } from "../model/log-message.model";
import { LogFormatter } from "./log.formatter";

export class PlainTextFormatter implements LogFormatter {
  format(message: LogMessage): string {
    return `${message.timestamp} - [${message.level}] - ${message.message}`;
  }
}
