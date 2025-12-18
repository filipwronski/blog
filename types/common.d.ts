/**
 * Common type definitions shared across components
 */

// ============================================================================
// BASE COMPONENT PROPS
// ============================================================================

/**
 * Base props available to all components
 */
export interface BaseComponentProps {
  /**
   * Custom CSS class names
   */
  class?: string

  /**
   * Inline styles object
   */
  style?: Record<string, string>
}

// ============================================================================
// LINK PROPS
// ============================================================================

/**
 * Common props for link-like components
 */
export interface LinkProps {
  /**
   * Destination path or URL
   */
  to?: string

  /**
   * Whether the link is external (outside the app)
   */
  external?: boolean

  /**
   * Link target attribute
   */
  target?: '_blank' | '_self' | '_parent' | '_top'

  /**
   * Rel attribute for external links
   */
  rel?: string
}

// ============================================================================
// NAVIGATION TYPES
// ============================================================================

/**
 * Breadcrumb navigation item
 */
export interface BreadcrumbItem {
  /**
   * Display label for the breadcrumb
   */
  label: string

  /**
   * Optional path/URL for the breadcrumb link
   * If omitted, renders as plain text
   */
  path?: string
}

/**
 * Navigation menu item
 */
export interface NavItem {
  /**
   * Display label for the nav item
   */
  label: string

  /**
   * Destination path
   */
  path: string

  /**
   * Whether the link is external
   */
  external?: boolean

  /**
   * Nested child navigation items
   */
  children?: NavItem[]

  /**
   * Icon name (optional)
   */
  icon?: string
}

// ============================================================================
// CONTENT TYPES
// ============================================================================

/**
 * Image data for content components
 */
export interface ImageData {
  /**
   * Image source URL or path
   */
  src: string

  /**
   * Alt text for accessibility
   */
  alt: string

  /**
   * Optional width hint
   */
  width?: number

  /**
   * Optional height hint
   */
  height?: number
}

/**
 * Generic content card data
 */
export interface CardData {
  /**
   * Card title
   */
  title: string

  /**
   * Card description/excerpt
   */
  description?: string

  /**
   * Optional image
   */
  image?: ImageData

  /**
   * Link destination
   */
  to?: string

  /**
   * Optional date (for blog posts)
   */
  date?: string | Date

  /**
   * Optional tags/categories
   */
  tags?: string[]
}

// ============================================================================
// FORM TYPES
// ============================================================================

/**
 * Generic form field props
 */
export interface FormFieldProps {
  /**
   * Field name
   */
  name: string

  /**
   * Field label
   */
  label?: string

  /**
   * Placeholder text
   */
  placeholder?: string

  /**
   * Whether the field is required
   */
  required?: boolean

  /**
   * Whether the field is disabled
   */
  disabled?: boolean

  /**
   * Error message
   */
  error?: string

  /**
   * Help text
   */
  helpText?: string
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

/**
 * Generic event handler type
 */
export type EventHandler<T = Event> = (event: T) => void

/**
 * Generic callback type
 */
export type Callback<T = void> = () => T

/**
 * Generic async callback type
 */
export type AsyncCallback<T = void> = () => Promise<T>
