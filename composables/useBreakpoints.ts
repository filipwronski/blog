/**
 * Reactive breakpoint detection composable
 * Based on Cutmakers styleguide breakpoints
 *
 * @example
 * const { isMobile, isDesktop, isTabletUp } = useBreakpoints()
 */
export const useBreakpoints = () => {
  const isMobile = ref(false)
  const isTablet = ref(false)
  const isDesktop = ref(false)

  /**
   * Update breakpoint states based on window width
   */
  const updateBreakpoints = () => {
    if (typeof window === 'undefined') return

    const width = window.innerWidth

    // Breakpoints from styleguide: mobile ≤768px, tablet 769-1024px, desktop ≥1025px
    isMobile.value = width <= 768
    isTablet.value = width >= 769 && width <= 1024
    isDesktop.value = width >= 1025
  }

  // Initialize on mount
  onMounted(() => {
    updateBreakpoints()
    window.addEventListener('resize', updateBreakpoints)
  })

  // Cleanup on unmount
  onUnmounted(() => {
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', updateBreakpoints)
    }
  })

  return {
    /**
     * True if viewport is mobile (≤768px)
     */
    isMobile: readonly(isMobile),

    /**
     * True if viewport is tablet (769-1024px)
     */
    isTablet: readonly(isTablet),

    /**
     * True if viewport is desktop (≥1025px)
     */
    isDesktop: readonly(isDesktop),

    /**
     * True if viewport is mobile or smaller (≤768px)
     */
    isMobileDown: computed(() => isMobile.value),

    /**
     * True if viewport is tablet or larger (≥769px)
     */
    isTabletUp: computed(() => isTablet.value || isDesktop.value),

    /**
     * Current breakpoint name
     */
    currentBreakpoint: computed(() => {
      if (isMobile.value) return 'mobile'
      if (isTablet.value) return 'tablet'
      return 'desktop'
    }),
  }
}
