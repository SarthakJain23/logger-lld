import { LogLevel } from "./enum/log-level.enum";
import { LogHandler } from "./handler/log.handler";
import { LogHandlerConfiguration } from "./log-handler.configuration";
import { LogMessage } from "./model/log-message.model";

export class Logger {
  private static readonly logger: Logger;
  private readonly handlerChain: LogHandler;

  constructor(logHandlerConfiguration: LogHandlerConfiguration) {
    this.handlerChain = logHandlerConfiguration.build();
  }

  public static getInstance(): Logger {
    return this.logger;
  }

  private log(message: string, level: LogLevel) {
    const logMessage = new LogMessage(level, message);
    this.handlerChain.handle(logMessage);
  }

  public debug(message: string) {
    this.log(message, LogLevel.DEBUG);
  }

  public info(message: string) {
    this.log(message, LogLevel.INFO);
  }

  public warn(message: string) {
    this.log(message, LogLevel.WARN);
  }

  public error(message: string) {
    this.log(message, LogLevel.ERROR);
  }

  public fatal(message: string) {
    this.log(message, LogLevel.FATAL);
  }
}
