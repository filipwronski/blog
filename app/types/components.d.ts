/**
 * Component type definitions for Cutmakers component library
 */

// ============================================================================
// TYPOGRAPHY TYPES
// ============================================================================

/**
 * Typography variants from Cutmakers styleguide
 */
export type TypographyVariant
  = | 'title-1'
    | 'title-2'
    | 'title-3'
    | 'text-1'
    | 'text-2'
    | 'text-3'
    | 'header-1'

/**
 * Heading levels (h1-h6)
 */
export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6

/**
 * Text element types
 */
export type TextElement = 'p' | 'span' | 'div'

// ============================================================================
// BUTTON TYPES
// ============================================================================

/**
 * Button variants from styleguide
 * - full: Green background, white text
 * - outline: Transparent background, green border
 */
export type ButtonVariant = 'full' | 'outline'

/**
 * Button sizes
 */
export type ButtonSize = 'small' | 'default' | 'large'

/**
 * Button HTML types
 */
export type ButtonType = 'button' | 'submit' | 'reset'

// ============================================================================
// LAYOUT TYPES
// ============================================================================

/**
 * Spacing sizes for layout components
 */
export type SpacingSize = 'none' | 'small' | 'default' | 'large'

/**
 * Breakpoint names
 */
export type Breakpoint = 'mobile' | 'tablet' | 'desktop'

// ============================================================================
// COLOR TYPES
// ============================================================================

/**
 * Color palette variants from Cutmakers styleguide
 */
export type ColorVariant
  = | 'dark-01'
    | 'dark-02'
    | 'green-01'
    | 'green-02'
    | 'cream-01'
    | 'light-01'
    | 'white'
    | 'black'

// ============================================================================
// LINK TYPES
// ============================================================================

/**
 * Link variants for different contexts
 */
export type LinkVariant = 'default' | 'nav' | 'footer'

/**
 * Link target attribute values
 */
export type LinkTarget = '_blank' | '_self' | '_parent' | '_top'

// ============================================================================
// BADGE TYPES
// ============================================================================

/**
 * Badge/tag color variants
 */
export type BadgeVariant = 'default' | 'green' | 'dark'

/**
 * Badge sizes
 */
export type BadgeSize = 'small' | 'default' | 'large'
