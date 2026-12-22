"use client";

import { Component } from "react";

// Privy's provider throws synchronously during render if its app ID is
// missing or malformed, which previously crashed Next.js's build-time
// prerender of every page (including the auto-generated /_not-found page)
// and blocked the whole site from deploying over one misconfigured
// environment variable. This boundary contains that failure to "sign-in is
// unavailable" instead of "nothing deploys."
export default class PrivyErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error(
      "Privy failed to initialize (check NEXT_PUBLIC_PRIVY_APP_ID). Sign-in is disabled until it's fixed.",
      error
    );
  }

  render() {
    if (this.state.failed) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}
