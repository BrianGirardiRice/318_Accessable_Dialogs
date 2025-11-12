import { generatePassword } from "./model";
import {
  type GeneratePasswordEvent,
  generatePasswordEventName,
  PasswordView,
} from "./view";

function main() {
  // Initialize the view
  const view = new PasswordView();

  // Set up event listeners for the view
  document.addEventListener(
    generatePasswordEventName,
    (event: CustomEvent<GeneratePasswordEvent>) => {
      try {
        const password = generatePassword(
          event.detail.length,
          event.detail.includeLowercase,
          event.detail.includeUppercase,
          event.detail.includeNumeric,
          event.detail.includeSpecial,
        );
        view.showPassword(password);
      } catch (error) {
        console.error("Error generating password:", error);
        if (error instanceof Error) {
          view.showError(`Error generating password: ${error.message}`);
        } else {
          view.showError(
            "An unexpected error occurred while generating the password.",
          );
        }
      }
    },
  );
}

document.addEventListener("DOMContentLoaded", () => {
  main();
});
