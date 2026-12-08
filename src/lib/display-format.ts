import { defaultServiceNeeded, noReferralSelected, propertyTypes, referralOptions, serviceNeededOptions, urgencyOptions } from "@/lib/content";

function titleCaseSegment(value: string) {
  return value ? value.charAt(0).toUpperCase() + value.slice(1).toLowerCase() : "";
}

export function toTitleCase(value: string) {
  return value
    .trim()
    .split(/\s+/)
    .map((word) =>
      word
        .split("-")
        .map((segment) =>
          segment
            .split("'")
            .map((part) => titleCaseSegment(part))
            .join("'"),
        )
        .join("-"),
    )
    .join(" ");
}

function optionLabel(options: ReadonlyArray<readonly [string, string]>, value: string) {
  return options.find(([optionValue]) => optionValue === value)?.[1];
}

export function formatServiceNeeded(value: string) {
  return optionLabel(serviceNeededOptions, value) ?? toTitleCase(value.replace(/-/g, " "));
}

export function formatServicesNeeded(values: string[] | null | undefined) {
  if (!values?.length) return formatServiceNeeded(defaultServiceNeeded);
  return values.map(formatServiceNeeded).join(", ");
}

export function formatUrgency(value: string) {
  return optionLabel(urgencyOptions, value) ?? toTitleCase(value.replace(/-/g, " "));
}

export function formatPropertyType(value: string) {
  return optionLabel(propertyTypes, value) ?? toTitleCase(value.replace(/-/g, " "));
}

export function formatHowHeard(value: string | null | undefined) {
  if (!value || value === noReferralSelected) return noReferralSelected;
  return optionLabel(referralOptions, value) ?? toTitleCase(value.replace(/-/g, " "));
}

export function formatInquiryStatus(value: string) {
  if (value === "WON") return "Completed";
  return toTitleCase(value.replace(/_/g, " "));
}

export function formatInquiryAddress(parts: {
  serviceAddress: string;
  addressLine2?: string | null;
  city: string;
  state: string;
  zip: string;
}) {
  const unit = parts.addressLine2?.trim();
  const street = unit ? `${parts.serviceAddress}, ${unit}` : parts.serviceAddress;
  return `${street}, ${toTitleCase(parts.city)}, ${parts.state} ${parts.zip}`;
}

export function formatInquiryMessage(message: string, additionalDetails?: string | null) {
  const additional = additionalDetails?.trim();
  if (!additional) return message;
  const duplicateSuffix = `\n\nAdditional details: ${additional}`;
  return message.endsWith(duplicateSuffix) ? message.slice(0, -duplicateSuffix.length) : message;
}
