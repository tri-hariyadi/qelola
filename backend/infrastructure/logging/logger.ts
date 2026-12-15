type LogLevel = 'info' | 'warn' | 'error' | 'debug';

interface LogEntry {
  level: LogLevel;
  tag: string;
  timestamp: string;
  meta?: Record<string, unknown>;
}

class Log {
  private static readonly reset = '\x1b[0m';
  private static readonly red = '\x1b[31m';
  private static readonly green = '\x1b[32m';
  private static readonly warning = '\x1b[33m';
  private static readonly blue = '\x1b[34m';

  private static write(level: LogLevel, tag: string, meta?: Record<string, unknown>) {
    const entry: LogEntry = { level, tag, timestamp: new Date().toISOString(), meta };
    const line = JSON.stringify(entry);

    if (level === 'error') console.error(`${this.red}${line}${this.reset}`);
    else if (level === 'warn') console.warn(`${this.warning}${line}${this.reset}`);
    else if (level === 'info') console.info(`${this.blue}${line}${this.reset}`);
    else console.log(line);
  }

  public static i(tag: string, meta?: Record<string, unknown> & { message?: string }) {
    this.write('info', tag, meta);
  }

  public static warn(tag: string, meta?: Record<string, unknown> & { message?: string }) {
    this.write('warn', tag, meta);
  }

  public static e(tag: string, meta?: Record<string, unknown> & { message?: string }) {
    this.write('error', tag, meta);
  }

  public static d(tag: string, meta?: Record<string, unknown> & { message?: string }) {
    this.write('debug', tag, meta);
  }
}

export default Log;
