import { getAccessToken } from '../api/authApi';
const LOG_API_URL = "/evaluation-service/logs";

class AffordMedLogger {
  constructor(defaultStack) {
    this.defaultStack = defaultStack;
  }

  async log(level, pkg, message, stack = this.defaultStack) {
    try {
      const token = await getAccessToken();
      const response = await fetch(LOG_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          stack: stack,
          level: level,
          package: pkg,
          message: message
        })
      });

      if (!response.ok) {
        console.error(`[AffordMed Logger] Failed to send log. Status: ${response.status}`);
      } else {
        const data = await response.json();
        console.log(`[AffordMed Logger] Log sent successfully. ID: ${data.logID}`);
      }
    } catch (error) {
      console.error("[AffordMed Logger] Error sending log:", error);
    }
  }

  debug(pkg, message) { return this.log("debug", pkg, message); }
  info(pkg, message) { return this.log("info", pkg, message); }
  warn(pkg, message) { return this.log("warn", pkg, message); }
  error(pkg, message) { return this.log("error", pkg, message); }
  fatal(pkg, message) { return this.log("fatal", pkg, message); }
}

export const logger = new AffordMedLogger('frontend');
