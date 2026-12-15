import {defineConfig, globalIgnores} from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import customEslintRules from "eslint-plugin-custom-rules";
import eslintPluginImport from "eslint-plugin-import";
import eslintPluginPrettier from "eslint-plugin-prettier";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    plugins: {
      prettier: eslintPluginPrettier,
      import: eslintPluginImport,
      customEslintRules
    },
    rules: {
      "prettier/prettier": [
        "error",
        {
          "no-inline-styles": false,
          "endOfLine": "auto"
        },
      ],
      '@typescript-eslint/no-explicit-any': 1,
      '@typescript-eslint/no-unused-vars': 2,
      '@typescript-eslint/ban-ts-comment': 0,
      'react-hooks/exhaustive-deps': 0,
      'react-hooks/set-state-in-effect': "warn",
      'no-unused-vars': 0,
      "no-unexpected-multiline": "error",
      "react/jsx-no-target-blank": "off",
      "prefer-const": ["error", {"ignoreReadBeforeAssign": true}],
      "semi": "error",
      "curly": "off",
      "no-duplicate-imports": "error",
      "no-dupe-else-if": "warn",
      "no-multi-spaces": "error",
      "no-multiple-empty-lines": "error",
      "no-trailing-spaces": "error",
      "no-dupe-keys": "error",
      "no-return-assign": "error",
      "no-console": "off",
      "semi-style": [
        "error", "last"
      ],
      "eol-last": [
        "error", "always"
      ],
      "no-empty": [
        "error",
        {
          "allowEmptyCatch": true
        }
      ],
      "import/no-anonymous-default-export": "off",
      "import/no-named-as-default": "off",
      "import/no-unresolved": ["error", { "ignore": ["^@"], "caseSensitive": true }],
      "import/named": "off",
      "import/newline-after-import": "error",
      "import/exports-last": "off",
      "import/namespace": "off",
      "import/default": "off",
      // "import/no-nodejs-modules": ["error", { "allow": ["react"] }],
      "sort-imports": ["error", { "ignoreCase": true, "ignoreDeclarationSort": true }],
      "import/order": [
        "error",
        {
          "groups": [["external", "builtin"], "internal", ["sibling"]],
          "pathGroups": [
            {
              "pattern": "react",
              "group": "external",
              "position": "before"
            }
          ],
          "pathGroupsExcludedImportTypes": ["internal", "react"],
          "newlines-between": "always",
          "alphabetize": {
            "order": "asc",
            "caseInsensitive": true
          }
        }
      ],
      "customEslintRules/remove-react-import": "error",
      "customEslintRules/blank-line-before-export-default": "error",
      "no-restricted-syntax": [
        "error",
        // No `React` keyword
        {
          "selector": "ImportDeclaration[source.value='react'] > ImportDefaultSpecifier",
          "message": "Unecessary `React` keyword"
        }
      ]
    }
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
