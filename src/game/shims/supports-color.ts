/** Terminal output here always goes to xterm.js, which supports every color in every browser. */
const trueColor = { level: 3, hasBasic: true, has256: true, has16m: true };

export const supportsColor = () => trueColor;

export default { stdout: trueColor, stderr: trueColor };
