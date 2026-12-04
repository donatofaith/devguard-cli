export type Finding = { line: number; rule: string };
const rules = [
  { name: "github-fine-grained-token", pattern: /\bgithub_pat_[A-Za-z0-9_]{60,}\b/ },
  { name: "stripe-secret-key", pattern: /\bsk_(?:live|test)_[A-Za-z0-9]{16,}\b/ },
  { name: "slack-token", pattern: /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/ },
  { name: "google-api-key", pattern: /\bAIza[A-Za-z0-9_-]{35}\b/ },
  { name: "private-key", pattern: /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/ },
  { name: "github-token", pattern: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{36}\b/ },
  { name: "aws-access-key", pattern: /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/ },
];
export function scanText(text: string): Finding[] {
  return text.split(/\r?\n/).flatMap((line, index) => rules.filter(rule => rule.pattern.test(line)).map(rule => ({ line: index + 1, rule: rule.name })));
}
