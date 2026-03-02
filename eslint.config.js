import globals from "globals";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";

export default [
  {
    ignores: ["dist/**"],
  },
  { languageOptions: { globals: globals.browser } },
  ...tseslint.configs.recommended,
  { files: ["**/*.jsx"], languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } } },
  {
    plugins: { react: pluginReact },
    rules: {
        "react/jsx-uses-react": "error",
        "react/jsx-uses-vars": "error",
    }
  }
];
