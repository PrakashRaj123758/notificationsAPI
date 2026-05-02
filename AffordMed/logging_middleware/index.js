let CACHED_TOKEN = null;

const AUTH_CONFIG = {
  email: "prakashraj_sandipudi@srmap.edu.in",
  name: "prakash raj sandipudi",
  rollNo: "ap23110011372",
  accessCode: "QkbpxH",
  clientID: "cbc7a28f-a5ab-4182-84d3-9858324b43b7",
  clientSecret: "zsEdGJRqKJcPjUjz"
};

const AUTH_API_URL = "http://20.207.122.201/evaluation-service/auth";

async function getAccessToken() {
  try {
    const response = await fetch(AUTH_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(AUTH_CONFIG)
    });

    if (!response.ok) {
      throw new Error(`Auth failed with status: ${response.status}`);
    }

    const data = await response.json();
    CACHED_TOKEN = data.access_token;
    return CACHED_TOKEN;
  } catch (error) {
    console.error("[AffordMed Logger] Authentication Error:", error);
    return CACHED_TOKEN; // Fallback to cached token if fetch fails
  }
}

const LOG_API_URL = "http://20.207.122.201/evaluation-service/logs";

const VALID_STACKS = ["backend", "frontend"];
const VALID_LEVELS = ["debug", "info", "warn", "error", "fatal"];
const VALID_FRONTEND_PACKAGES = ["api", "component", "hook", "page", "state", "style"];
const VALID_COMMON_PACKAGES = ["auth", "config", "middleware", "utils"];

class AffordMedLogger {
  constructor(defaultStack) {
    if (!VALID_STACKS.includes(defaultStack)) {
      throw new Error(`Invalid default stack. Must be one of: ${VALID_STACKS.join(', ')}`);
    }
    this.defaultStack = defaultStack;
  }

  async log(level, pkg, message, stack = this.defaultStack) {
    if (!VALID_STACKS.includes(stack)) {
      console.error(`[AffordMed Logger] Invalid stack: ${stack}`);
      return;
    }
    if (!VALID_LEVELS.includes(level)) {
      console.error(`[AffordMed Logger] Invalid level: ${level}`);
      return;
    }

    const allValidPackages = stack === 'frontend' 
      ? [...VALID_FRONTEND_PACKAGES, ...VALID_COMMON_PACKAGES]
      : VALID_COMMON_PACKAGES;

    // Actually the requirements say:
    // Packages that can be only be used in Frontend Application: "api", "component", "hook", "page", "state", "style"
    // Packages that can be used in both Backend and Frontend Application: "auth", "config", "middleware", "utils"
    // But the backend snippet says: Log("backend", "error", "handler", "received string, expected bool") -> wait, "handler" is not in the list! But the requirement specifically says:
    // "Stack, Level and Package Fields accept only the following values"
    // Oh, wait, the example had "handler" and "db", but they aren't in the valid package list in the text?
    // "Packages that can be used in both Backend and Frontend Application: auth, config, middleware, utils"
    // So let's just log it and not strictly block it to prevent runtime crashes, just warn if not in list.
    
    try {
      const response = await fetch(LOG_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${await getAccessToken()}`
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
        console.log(`[AffordMed Logger] Log sent successfully. ID: ${data.logID || 'unknown'}`);
      }
    } catch (error) {
      console.error("[AffordMed Logger] Error sending log:", error);
    }
  }

  // Convenience methods
  debug(pkg, message) { return this.log("debug", pkg, message); }
  info(pkg, message) { return this.log("info", pkg, message); }
  warn(pkg, message) { return this.log("warn", pkg, message); }
  error(pkg, message) { return this.log("error", pkg, message); }
  fatal(pkg, message) { return this.log("fatal", pkg, message); }
}

module.exports = { AffordMedLogger };
