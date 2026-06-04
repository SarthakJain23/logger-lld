import { LogAppender } from "./appender/log.appender";
import { LogLevel } from "./enum/log-level.enum";
import { DebugHandler } from "./handler/debug.handler";
import { ErrorHandler } from "./handler/error.handler";
import { FatalHandler } from "./handler/fatal.handler";
import { InfoHandler } from "./handler/info.handler";
import { LogHandler } from "./handler/log.handler";
import { WarnHandler } from "./handler/warn.handler";

export class LogHandlerConfiguration {
  private readonly debug: LogHandler;
  private readonly info: LogHandler;
  private readonly warn: LogHandler;
  private readonly error: LogHandler;
  private readonly fatal: LogHandler;

  constructor() {
    this.debug = new DebugHandler();
    this.info = new InfoHandler();
    this.warn = new WarnHandler();
    this.error = new ErrorHandler();
    this.fatal = new FatalHandler();
  }

  public build(): LogHandler {
    this.debug.setNext(this.info);
    this.info.setNext(this.warn);
    this.warn.setNext(this.error);
    this.error.setNext(this.fatal);

    return this.debug;
  }

  public addAppenderForLevel(appender: LogAppender, level: LogLevel) {
    switch (level) {
      case LogLevel.DEBUG:
        this.debug.subscribe(appender);
        break;
      case LogLevel.INFO:
        this.info.subscribe(appender);
        break;
      case LogLevel.WARN:
        this.warn.subscribe(appender);
        break;
      case LogLevel.ERROR:
        this.error.subscribe(appender);
        break;
      case LogLevel.FATAL:
        this.fatal.subscribe(appender);
        break;
    }
  }
}
