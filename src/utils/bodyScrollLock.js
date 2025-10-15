import React from 'react';

/**
 * Body scroll lock utility with reference counting to prevent multiple overlays from conflicting
 */

class BodyScrollLock {
  constructor() {
    this.lockCount = 0;
    this.originalStyle = '';
  }

  lock() {
    if (this.lockCount === 0) {
      // Store original style
      this.originalStyle = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    this.lockCount++;
  }

  unlock() {
    if (this.lockCount > 0) {
      this.lockCount--;
      if (this.lockCount === 0) {
        // Restore original style
        document.body.style.overflow = this.originalStyle;
      }
    }
  }

  forceUnlock() {
    this.lockCount = 0;
    document.body.style.overflow = this.originalStyle;
  }

  isLocked() {
    return this.lockCount > 0;
  }
}

// Create singleton instance
const bodyScrollLock = new BodyScrollLock();

export default bodyScrollLock;

// Hook for React components
export const useBodyScrollLock = (shouldLock = false) => {
  const lockRef = React.useRef(false);

  React.useEffect(() => {
    if (shouldLock && !lockRef.current) {
      bodyScrollLock.lock();
      lockRef.current = true;
    } else if (!shouldLock && lockRef.current) {
      bodyScrollLock.unlock();
      lockRef.current = false;
    }

    return () => {
      if (lockRef.current) {
        bodyScrollLock.unlock();
        lockRef.current = false;
      }
    };
  }, [shouldLock]);

  return {
    lock: () => bodyScrollLock.lock(),
    unlock: () => bodyScrollLock.unlock(),
    forceUnlock: () => bodyScrollLock.forceUnlock(),
    isLocked: () => bodyScrollLock.isLocked()
  };
};