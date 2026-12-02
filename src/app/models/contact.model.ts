export interface ContactDetails {
  email: string;
  githubUrl: string;
  githubLabel: string;
  linkedinUrl: string;
  linkedinLabel: string;
  /** PDF in /public, relative to the base href. */
  cvUrl: string;
  cvFileName: string;
}
