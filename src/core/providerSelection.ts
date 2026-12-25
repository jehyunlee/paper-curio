import { getPrefStr } from "../utils/prefs"

/**
 * The provider and credential every paper-curation call made by Curio uses.
 * `claude-subscription` runs Anthropic Sonnet 5.5 through the user's own
 * Claude Code login (plan usage, no API key); the others use API keys from the
 * shared OS keyring.
 */
export const SUBSCRIPTION = "claude-subscription"
export const SUBSCRIPTION_REF = "credential:claude-subscription"
export const SUBSCRIPTION_MODEL = "claude-sonnet-5-5"

export type CloudProvider = "anthropic" | "openai" | "google"

export interface ProviderSelection {
  provider: CloudProvider
  credential_ref: string
  subscription: boolean
}

export function providerSelection(
  value = getPrefStr("REVIEW_PROVIDER") || "anthropic",
): ProviderSelection {
  if (value === SUBSCRIPTION)
    return {
      provider: "anthropic",
      credential_ref: SUBSCRIPTION_REF,
      subscription: true,
    }
  if (!["anthropic", "openai", "google"].includes(value))
    throw new Error("Unsupported review provider")
  return {
    provider: value as CloudProvider,
    credential_ref: `credential:${value}`,
    subscription: false,
  }
}
