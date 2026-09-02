// Flips the platform into third-party-integration mode. MUST be the first
// import of the integrated entry so the flag is set before any component
// module (e.g. vault-shared.js's window.__vaultItems seeding) evaluates.
import { setIntegratedMode } from "./integration.js";
setIntegratedMode(true);
