import { builtinModules } from "node:module";

import { defineConfig } from "oxlint";

import manifest from "./package.json" with { type: "json" };

const dependencyGroups: {
    dependencies?: Record<string, string>;
    devDependencies?: Record<string, string>;
    optionalDependencies?: Record<string, string>;
    peerDependencies?: Record<string, string>;
} = manifest;
const publishedImports = [
    "**",
    "!./**",
    "!../**",
    ...[
        manifest.name,
        ...Object.keys({
            ...dependencyGroups.dependencies,
            ...dependencyGroups.optionalDependencies,
            ...dependencyGroups.peerDependencies,
        }),
    ].map((name) => `!${name}{,/**}`),
];
const toolingImports = [
    ...publishedImports,
    "!node:*{,/**}",
    ...[
        ...builtinModules,
        ...Object.keys(dependencyGroups.devDependencies ?? {}),
    ].map((name) => `!${name}{,/**}`),
];

/**
 * Rules turned off (each group says why they do not fit this code).
 *
 * @param rules - The names of the rules.
 * @returns The rules, each turned off.
 */
function off(...rules: readonly string[]): Record<string, "off"> {
    return Object.fromEntries(rules.map((rule) => [rule, "off"]));
}

export default defineConfig({
    plugins: [
        "eslint",
        "typescript",
        "unicorn",
        "oxc",
        "import",
        "jsdoc",
        "node",
        "promise",
    ],
    // Enable these categories broadly and opt in to restriction rules individually.
    categories: {
        correctness: "error",
        suspicious: "error",
        pedantic: "error",
        perf: "error",
        style: "error",
    },
    options: { typeAware: true, reportUnusedDisableDirectives: "error" },
    rules: {
        "no-restricted-imports": [
            "error",
            {
                patterns: [
                    {
                        group: toolingImports,
                        message:
                            "Declare tooling dependencies in package.json before importing them.",
                    },
                ],
            },
        ],
        eqeqeq: ["error", "smart"],
        "one-var": ["error", "never"],
        "func-style": ["error", "declaration", { allowTypeAnnotation: true }],
        // In a module, a function declared in a block is scoped to that block.
        "no-inner-declarations": [
            "error",
            "functions",
            { blockScopedFunctions: "allow" },
        ],
        "prefer-arrow-callback": ["error", { allowNamedFunctions: true }],
        "prefer-destructuring": ["error", { object: true, array: false }],
        "capitalized-comments": [
            "error",
            "always",
            // (Lines continuing a comment continue its sentence.)
            { ignorePattern: "oxfmt-ignore", ignoreConsecutiveComments: true },
        ],
        yoda: ["error", "never"],
        "no-unused-vars": [
            "error",
            { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
        ],
        "unicorn/numeric-separators-style": [
            "error",
            { hexadecimal: { onlyIfContainsSeparator: true } },
        ],
        "typescript/explicit-member-accessibility": [
            "error",
            { accessibility: "no-public" },
        ],
        "typescript/explicit-function-return-type": [
            "error",
            { allowExpressions: true },
        ],
        "typescript/no-confusing-void-expression": [
            "error",
            { ignoreArrowShorthand: true },
        ],
        "typescript/no-unnecessary-condition": [
            "error",
            { allowConstantLoopConditions: "only-allowed-literals" },
        ],
        "typescript/switch-exhaustiveness-check": [
            "error",
            { considerDefaultExhaustiveForUnions: true },
        ],

        // Opt in to individual restriction rules.
        "class-methods-use-this": ["error", { ignoreOverrideMethods: true }],
        complexity: "error",
        "import/no-default-export": "error",
        "import/no-relative-parent-imports": "error",
        "no-bitwise": "error",
        "no-param-reassign": "error",
        "no-restricted-globals": "error",
        "no-restricted-properties": "error",
        "no-use-before-define": "error",
        "oxc/no-const-enum": "error",
        "typescript/no-restricted-types": "error",
        "typescript/non-nullable-type-assertion-style": "error",
        "typescript/promise-function-async": "error",
        "no-alert": "error",
        "no-console": "error",
        "no-div-regex": "error",
        "no-empty": "error",
        "no-empty-function": "error",
        "no-implicit-globals": "error",
        "no-proto": "error",
        "no-regex-spaces": "error",
        "no-sequences": "error",
        "no-var": "error",
        "no-void": "error",
        "unicode-bom": "error",
        "import/extensions": "error",
        "import/no-amd": "error",
        "import/no-commonjs": "error",
        "import/no-cycle": "error",
        "import/no-dynamic-require": "error",
        "import/no-webpack-loader-syntax": "error",
        "import/unambiguous": "error",
        "jsdoc/check-access": "error",
        "jsdoc/empty-tags": "error",
        "node/handle-callback-err": "error",
        "node/no-new-require": "error",
        "node/no-path-concat": "error",
        "node/no-process-env": "error",
        "oxc/bad-bitwise-operator": "error",
        "oxc/no-barrel-file": "error",
        "promise/catch-or-return": "error",
        "promise/spec-only": "error",
        "typescript/explicit-module-boundary-types": "error",
        "typescript/no-dynamic-delete": "error",
        "typescript/no-empty-object-type": "error",
        "typescript/no-explicit-any": "error",
        "typescript/no-import-type-side-effects": "error",
        "typescript/no-invalid-void-type": "error",
        "typescript/no-namespace": "error",
        "typescript/no-non-null-assertion": "error",
        "typescript/no-require-imports": "error",
        "typescript/no-var-requires": "error",
        "typescript/prefer-literal-enum-member": "error",
        "typescript/use-unknown-in-catch-callback-variable": "error",
        "unicorn/import-style": "error",
        "unicorn/no-abusive-eslint-disable": "error",
        "unicorn/no-anonymous-default-export": "error",
        "unicorn/no-array-for-each": "error",
        "unicorn/no-array-reduce": ["error", { allowSimpleOperations: true }],
        "unicorn/no-document-cookie": "error",
        "unicorn/no-length-as-slice-end": "error",
        "unicorn/no-magic-array-flat-depth": "error",
        "unicorn/no-process-exit": "error",
        "unicorn/no-useless-iterator-to-array": "error",
        "unicorn/prefer-modern-math-apis": "error",
        "unicorn/prefer-module": "error",
        "unicorn/prefer-node-protocol": "error",
        "unicorn/prefer-number-properties": "error",

        // Nursery rules: their checks may still change.
        "import/export": "error",
        "import/named": "error",
        "no-unreachable-loop": "error",
        "no-useless-assignment": "error",
        "promise/no-return-in-finally": "error",
        "typescript/prefer-optional-chain": "error",

        // Files over 500 lines need a strong reason.
        "max-lines": [
            "error",
            { max: 500, skipBlankLines: true, skipComments: true },
        ],
        // On for published files below. Configuration runs in Node.
        ...off("import/no-nodejs-modules"),
        // Use the type-aware rule so returning an existing promise also counts.
        "require-await": "off",
        "typescript/require-await": "error",
        // The public API is named exports, declared where they are defined (11 exports).
        ...off("import/no-named-export", "import/group-exports"),
        ...off(
            // TypeScript supplies the parameter and return types in the API and config.
            "jsdoc/require-param-type",
            "jsdoc/require-returns-type",
        ),
        // Not default-case: switch-exhaustiveness-check finds missing cases only in a switch without a default.
        // Not no-eq-null: eqeqeq's "smart" allows `== null`.
        // Not no-undefined: functions that return a value and undefined write `return undefined;`.
        // Not no-plusplus, oxc/no-async-await, oxc/no-optional-chaining, oxc/no-rest-spread-properties: they forbid syntax ES2022 has.
        // Not no-undef: TypeScript checks names, including type-only ones.
    },
    overrides: [
        {
            // The published package also runs in browsers, and `require()` cannot load a module with top-level await.
            files: ["src/**/*.ts"],
            excludeFiles: ["**/*.spec.ts"],
            rules: {
                "import/no-nodejs-modules": "error",
                "node/no-top-level-await": "error",
                "no-restricted-imports": [
                    "error",
                    {
                        patterns: [
                            {
                                group: publishedImports,
                                message:
                                    "Published source may only import runtime dependencies.",
                            },
                        ],
                    },
                ],
            },
        },
        {
            files: ["src/index.ts"],
            // Keep the published parameter type of isTag.
            rules: off("typescript/prefer-readonly-parameter-types"),
        },
        {
            files: ["*.config.ts"],
            rules: off(
                // Rules and options are grouped by topic, not sorted.
                "sort-keys",
                // Oxlint and oxfmt read the default export.
                "import/no-default-export",
            ),
        },
    ],
});
