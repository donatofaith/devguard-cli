export type Finding = { line: number; rule: string };
const rules = [
  { name: "private-key", pattern: /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/ },
  { name: "github-token", pattern: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{36}\b/ },
  { name: "aws-access-key", pattern: /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/ },
];
export function scanText(text: string): Finding[] {
  return text.split(/\r?\n/).flatMap((line, index) => rules.filter(rule => rule.pattern.test(line)).map(rule => ({ line: index + 1, rule: rule.name })));
}
