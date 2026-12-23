export interface SocialConfig {
  githubUsername: string;
  githubUrl: string;
  linkedinUrl: string;
  email: string;
}

/**
 * Configure personal social and contact links here or via environment variables:
 * VITE_LINKEDIN_URL, VITE_CONTACT_EMAIL
 */
export const SOCIAL_CONFIG: SocialConfig = {
  githubUsername: 'anikettank',
  githubUrl: 'https://github.com/anikettank',
  linkedinUrl: import.meta.env.VITE_LINKEDIN_URL || '',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'anikettank2008@gmail.com',
};
