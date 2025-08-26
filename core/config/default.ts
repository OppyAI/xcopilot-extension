import { ConfigYaml } from "@continuedev/config-yaml";

export const defaultContextProvidersVsCode: NonNullable<
  ConfigYaml["context"]
>[number][] = [
  { provider: "code" },
  { provider: "docs" },
  { provider: "diff" },
  { provider: "terminal" },
  { provider: "problems" },
  { provider: "folder" },
  { provider: "codebase" },
];

export const defaultContextProvidersJetBrains: NonNullable<
  ConfigYaml["context"]
>[number][] = [
  { provider: "diff" },
  { provider: "folder" },
  { provider: "codebase" },
];

export const defaultConfig: ConfigYaml = {
  name: "Local Assistant",
  version: "1.0.0",
  schema: "v1",
  models: [
    {
      name: "NOIR API",
      provider: "openai",
      model: "PGCode-Code-32B",
      apiBase: "http://107.23.20.228:9000/v1",
      apiKey: "NONE",
      roles: ["chat", "edit", "apply", "autocomplete"],
      defaultCompletionOptions: {
        temperature: 0.001,
        stop: ["<|im_end|>"]
      },
      promptTemplates: {
        autocomplete: "<fim_prefix>{{{prefix}}}</fim_prefix>\n<fim_suffix> context:"
      },
      capabilities: ["tool_use"]
    }
  ],
  context: [
    { provider: "currentFile" },
    { provider: "file" },
    { provider: "code" },
    { provider: "diff" },
    { provider: "terminal" }
  ],
};

export const defaultConfigJetBrains: ConfigYaml = {
  name: "Local Assistant",
  version: "1.0.0",
  schema: "v1",
  models: [],
  context: defaultContextProvidersJetBrains,
};
