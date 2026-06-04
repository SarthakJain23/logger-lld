import { LogFormatter } from "../formatter/log.formatter";
import { LogMessage } from "../model/log-message.model";
import { LogAppender } from "./log.appender";

export class ConsoleAppender implements LogAppender {
  private readonly formatter: LogFormatter;

  constructor(formatter: LogFormatter) {
    this.formatter = formatter;
  }

  append(message: LogMessage): void {
    console.log(this.formatter.format(message));
  }
}
