import { LogAppender } from "../appender/log.appender";
import { LogLevel } from "../enum/log-level.enum";
import { LogMessage } from "../model/log-message.model";

export abstract class LogHandler {
  private next: LogHandler | null;
  private readonly appenders: LogAppender[];

  constructor() {
    this.next = null;
    this.appenders = [];
  }

  public setNext(next: LogHandler) {
    this.next = next;
  }

  public subscribe(observer: LogAppender) {
    this.appenders.push(observer);
  }

  public notifyObserver(message: LogMessage) {
    for (const appender of this.appenders) {
      appender.append(message);
    }
  }

  public handle(message: LogMessage) {
    if (this.canHandle(message.level)) {
      this.notifyObserver(message);
    } else if (this.next) {
      this.next.handle(message);
    }
  }

  protected abstract canHandle(level: LogLevel): boolean;
}
