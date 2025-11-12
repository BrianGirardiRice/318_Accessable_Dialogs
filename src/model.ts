/**
 * Character sets for password generation.
 */
const lowercharset = "abcdefghijklmnopqrstuvwxyz";
const uppercharset = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbercharset = "0123456789";
const specialcharset = "!@#$%^&*()_+";

/**
 * Maximum allowed length of the password.
 */
const maxPasswordLength = 30;

/**
 * Generates random password based on saved preferences.
 * @returns a string that represents a valid password
 */
export function generatePassword(
  length: number,
  includeLowercase: boolean,
  includeUppercase: boolean,
  includeNumeric: boolean,
  includeSpecial: boolean,
): string {
  // Validate length
  if (length < 1 || length > maxPasswordLength) {
    throw new Error(
      `Password length must be between 1 and ${maxPasswordLength}.`,
    );
  }
  if (!Number.isInteger(length)) {
    throw new Error("Password length must be an integer.");
  }

  // Build the character set based on user preferences
  let charset = "";
  if (includeLowercase) {
    charset += lowercharset;
  }
  if (includeUppercase) {
    charset += uppercharset;
  }
  if (includeNumeric) {
    charset += numbercharset;
  }
  if (includeSpecial) {
    charset += specialcharset;
  }

  // Ensure at least one character type is selected
  if (charset.length === 0) {
    throw new Error(
      "Character set is empty. At least one character type must be selected.",
    );
  }

  // Generate the password
  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    password += charset.charAt(randomIndex);
  }

  return password;
}
