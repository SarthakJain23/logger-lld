import * as fs from "fs";
import { LogFormatter } from "../formatter/log.formatter";
import { LogMessage } from "../model/log-message.model";
import { LogAppender } from "./log.appender";

export class FileAppender implements LogAppender {
  private readonly formatter: LogFormatter;
  private readonly filePath: string;

  constructor(formatter: LogFormatter, filePath: string) {
    this.formatter = formatter;
    this.filePath = filePath;
  }

  append(message: LogMessage): void {
    fs.appendFileSync(this.filePath, this.formatter.format(message) + "\n");
  }
}
