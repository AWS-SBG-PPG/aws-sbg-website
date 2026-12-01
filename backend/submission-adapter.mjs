export async function persistSubmission(_kind, _values) {
  // Connect an approved Sheets, DynamoDB, or SES integration here.
  const error = new Error("Submission adapter is not configured.");
  error.code = "INTEGRATION_NOT_CONFIGURED";
  throw error;
}
