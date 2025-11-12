/* Define custom events */
export const generatePasswordEventName = "generate-password";
export type GeneratePasswordEvent = {
  length: number;
  includeLowercase: boolean;
  includeUppercase: boolean;
  includeNumeric: boolean;
  includeSpecial: boolean;
};

declare global {
  interface DocumentEventMap {
    [generatePasswordEventName]: CustomEvent<GeneratePasswordEvent>;
  }
}

/**
 * View class.
 */
export class PasswordView {
  private generateBtn: HTMLButtonElement | null;
  private passwordDisplay: HTMLParagraphElement | null;

  private dialog: HTMLDialogElement | null;
  private errorMessage: HTMLParagraphElement | null;
  private cancelBtn: HTMLButtonElement | null;

  private pwLength: HTMLInputElement | null;

  /**
   * Constructor for view.
   */
  constructor() {
    // Main page
    const generateBtn = document.querySelector("#generate");
    if (!generateBtn || !(generateBtn instanceof HTMLButtonElement)) {
      console.log("generate is not a button:", generateBtn);
      throw new Error("Generate button not found or not a button element.");
    }
    this.generateBtn = generateBtn;

    const passwordDisplay = document.querySelector("#password-display");
    if (
      !passwordDisplay ||
      !(passwordDisplay instanceof HTMLParagraphElement)
    ) {
      console.log("password display is not a paragraph:", passwordDisplay);
      throw new Error("Password display not found or not a paragraph element.");
    }
    this.passwordDisplay = passwordDisplay;

    // Dialog
    const dialog = document.querySelector("#password-preferences");
    if (!dialog || !(dialog instanceof HTMLDialogElement)) {
      console.log("password preferences is not a dialog:", dialog);
      throw new Error(
        "Password preferences dialog not found or not a dialog element.",
      );
    }
    this.dialog = dialog;

    const errorMessage = document.querySelector("#error-message");
    if (!errorMessage || !(errorMessage instanceof HTMLParagraphElement)) {
      console.log("error message is not a paragraph:", errorMessage);
      throw new Error("Error message not found or not a paragraph element.");
    }
    this.errorMessage = errorMessage;

    const cancelBtn = document.querySelector("#cancel");
    if (!cancelBtn || !(cancelBtn instanceof HTMLButtonElement)) {
      console.log("cancel is not a button:", cancelBtn);
      throw new Error("Cancel button not found or not a button element.");
    }
    this.cancelBtn = cancelBtn;

    // Dialog Inputs
    const pwLength = document.querySelector("#password-length");
    if (!pwLength || !(pwLength instanceof HTMLInputElement)) {
      console.log("length is not an input:", pwLength);
      throw new Error(
        "Password length input not found or not an input element.",
      );
    }
    this.pwLength = pwLength;

    const form = this.dialog.querySelector("form");
    if (!form || !(form instanceof HTMLFormElement)) {
      console.log("form is not a form:", form);
      throw new Error("Form not found or not a form element.");
    }

    // Additional setup can go here
  }

  /**
   * Displays password.
   * @param password string representing password
   */
  showPassword(password: string): void {}

  /**
   * Displays error message in the dialog box.
   *
   * @param msg string representing error message to display
   */
  showError(msg: string): void {}

  // You will likely need several additional private methods
}
