import axios from "axios";

const WEBHOOK_URL =
  "https://n8n.whitelabelmd.com/webhook/f7e33dc8-c81c-4879-b36b-eafe07e02c65";

/** Read UTM / click params from whatever URL is currently in the browser */
const getUrlParams = () => {
  const p = new URLSearchParams(window.location.search);
  return {
    click_id: p.get("click_id") || p.get("clickid") || "",
    utm_source: p.get("utm_source") || "",
    utm_medium: p.get("utm_medium") || "",
    utm_term: p.get("utm_term") || "",
    utm_campaign: p.get("utm_campaign") || "",
    utm_content: p.get("utm_content") || "",
    fbclid: p.get("fbclid") || "",
    google_click_id: p.get("gclid") || "",
    msclkid: p.get("msclkid") || "",
  };
};

/**
 * Fire the webhook for the given key (e.g. "step_1", "payment", "thankyou").
 * Fires at most once per session per key.
 *
 * @param key      Unique identifier for this fire point, used for de-dupe.
 * @param partial  Partial payload fields available at this point (merged with defaults).
 */
export const fireWebhook = async (
  key: string,
  partial: Record<string, unknown> = {}
): Promise<void> => {
  const storageKey = `webhookFired_${key}`;
  if (sessionStorage.getItem(storageKey)) return;

  try {
    // Always read the latest persisted questionnaire data
    const stored = sessionStorage.getItem("questionnaireData");
    const qData: Record<string, unknown> = stored ? JSON.parse(stored) : {};

    const urlParams = getUrlParams();

    const payload = {
      site_id: "305",
      state: qData.state || "",
      first_name: qData.firstName || "",
      last_name: qData.lastName || "",
      email: qData.email || "",
      email_consent: qData.emailConsent || "yes",
      phone: qData.phone || "",
      sms_consent: qData.smsConsent || "no",
      dob: qData.dob || "",
      gender: qData.gender || "",
      bmi: qData.bmi ?? null,
      weight_current: qData.weight_current ?? null,
      weight_goal: qData.weight_goal ?? null,
      taking_weight_loss_meds: qData.taking_weight_loss_meds || "no",
      weight_loss_medications_currently_taking:
        qData.weight_loss_medications_currently_taking || "",
      medication_trying_to_get: qData.medication_trying_to_get || "",
      source_url: window.location.origin + window.location.pathname,
      ...urlParams,
      medication_dose: qData.medication_dose || "",
      ed_prior_treatments: "",
      ed_problem_duration: "",
      // Caller can override / extend any field
      ...partial,
    };

    await axios.post(WEBHOOK_URL, payload, {
      headers: { "Content-Type": "application/json" },
    });

    sessionStorage.setItem(storageKey, "1");
    console.log(`Webhook fired: ${key}`);
  } catch (error) {
    console.error(`Webhook error (${key}):`, error);
    // Never block user flow
  }
};

/**
 * Persist the current questionnaire state to sessionStorage.
 * Call this at every step so the latest data is always available.
 */
export const saveQuestionnaireData = (data: Record<string, unknown>): void => {
  const existing = sessionStorage.getItem("questionnaireData");
  const prev: Record<string, unknown> = existing ? JSON.parse(existing) : {};
  sessionStorage.setItem(
    "questionnaireData",
    JSON.stringify({ ...prev, ...data })
  );
};
