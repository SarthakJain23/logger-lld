import { LogMessage } from "../model/log-message.model";

export interface LogFormatter {
  format(message: LogMessage): string;
}
