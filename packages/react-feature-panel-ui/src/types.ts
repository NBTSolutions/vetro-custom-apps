export interface AppContext {
  user: User;
  /**
   * Calls the VETRO v3 API (`/v3/...`) as the signed-in user. VETRO adds the
   * user's session; apps never handle credentials.
   */
  fetchVetroAPI: (path: string, options?: RequestInit) => Promise<Response>;
  /**
   * @deprecated The v2 API is not available to sandboxed apps, and this
   * rejects there. Use `fetchVetroAPI` with the v3 equivalent.
   */
  fetchFibermapAPI: (path: string, options?: RequestInit) => Promise<Response>;
}

export interface User {
  email: string;
  role: string;
}

export interface Feature {}

export interface FeaturePanelProps {
  feature: Feature & any;
  context: AppContext;
}
