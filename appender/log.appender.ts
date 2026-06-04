import { LogMessage } from "../model/log-message.model";

export interface LogAppender {
  append(message: LogMessage): void;
}
