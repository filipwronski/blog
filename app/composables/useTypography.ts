import type { TypographyVariant, HeadingLevel } from '~/types/components'

/**
 * Typography helper utilities
 * Maps typography variants to CSS classes from Cutmakers styleguide
 *
 * @example
 * const { getTypographyClass, getDefaultVariantForLevel } = useTypography()
 * const className = getTypographyClass('title-1') // returns 'title-1'
 */
export const useTypography = () => {
  /**
   * Map typography variant to CSS class name
   * @param variant - Typography variant from styleguide
   * @returns CSS class name
   */
  const getTypographyClass = (variant: TypographyVariant): string => {
    const classMap: Record<TypographyVariant, string> = {
      'title-1': 'title-1',
      'title-2': 'title-2',
      'title-3': 'title-3',
      'text-1': 'text-1',
      'text-2': 'text-2',
      'text-3': 'text-3',
      'header-1': 'header-1',
    }

    return classMap[variant] || 'text-2'
  }

  /**
   * Get default typography variant for heading level
   * @param level - Heading level (1-6)
   * @returns Default typography variant
   */
  const getDefaultVariantForLevel = (level: HeadingLevel): TypographyVariant => {
    const variantMap: Record<HeadingLevel, TypographyVariant> = {
      1: 'title-1',
      2: 'title-2',
      3: 'title-3',
      4: 'text-1',
      5: 'text-2',
      6: 'text-3',
    }

    return variantMap[level] || 'text-2'
  }

  /**
   * Check if a variant uses serif font
   * @param variant - Typography variant
   * @returns True if variant uses Castoro serif font
   */
  const isSerifVariant = (variant: TypographyVariant): boolean => {
    return variant === 'title-1'
  }

  /**
   * Get font family for variant
   * @param variant - Typography variant
   * @returns Font family name
   */
  const getFontFamily = (variant: TypographyVariant): string => {
    return isSerifVariant(variant)
      ? '\'Castoro\', serif'
      : '\'Rethink Sans\', sans-serif'
  }

  return {
    getTypographyClass,
    getDefaultVariantForLevel,
    isSerifVariant,
    getFontFamily,
  }
}
