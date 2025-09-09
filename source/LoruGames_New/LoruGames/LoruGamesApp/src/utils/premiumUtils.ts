/**
 * Utility functions for premium feature validation
 */

export interface PremiumLimits {
  maxGroups: number;
  maxUsers?: number;
  maxExercises?: number;
}

export const FREE_LIMITS: PremiumLimits = {
  maxGroups: 1,
};

/**
 * Check if user can create more groups
 * @param currentGroupCount - Current number of groups user has
 * @param hasValidLicense - Whether user has premium license
 * @returns boolean - true if user can create more groups
 */
export const canCreateGroup = (
  currentGroupCount: number,
  hasValidLicense: boolean = false,
): boolean => {
  if (hasValidLicense) {
    return true; // Premium users have unlimited groups
  }

  return currentGroupCount < FREE_LIMITS.maxGroups;
};

/**
 * Check if a premium feature is available for the user

 * @param hasValidLicense - Whether user has premium license
 * @returns boolean - true if feature is available
 */
export const isPremiumFeatureAvailable = (hasValidLicense: boolean = false): boolean => {
  // For now, all premium features require a valid license
  return hasValidLicense;
};

/**
 * Get the current user's license status safely
 * @returns boolean - true if user has valid license
 */
export const hasValidLicense = (): boolean => {
  try {
    return window.user?.hasValidLicense || false;
  } catch {
    return false;
  }
};
