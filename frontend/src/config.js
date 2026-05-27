const BASE_URL = import.meta.env.VITE_API_URL || '';

export const API = {
  projects: `${BASE_URL}/api/projects`,
  skills: `${BASE_URL}/api/skills`,
  certifications: `${BASE_URL}/api/certifications`,
  courses: `${BASE_URL}/api/courses`,
  achievements: `${BASE_URL}/api/achievements`,
};
