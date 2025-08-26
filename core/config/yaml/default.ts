import { AssistantUnrolled } from "@continuedev/config-yaml";

// TODO
export const defaultConfigYaml: AssistantUnrolled = {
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
        stop: ["<|im_end|>"],
      },
      promptTemplates: {
        autocomplete:
          "<fim_prefix>{{{prefix}}}</fim_prefix>\n<fim_suffix> context:",
      },
      capabilities: ["tool_use"],
    },
  ],
  context: [
    { provider: "currentFile" },
    { provider: "file" },
    { provider: "code" },
    { provider: "diff" },
    { provider: "terminal" },
  ],
};

export const defaultConfigYamlJetBrains: AssistantUnrolled = {
  models: [],
  context: [],
  name: "Local Assistant",
  version: "1.0.0",
  schema: "v1",
};
