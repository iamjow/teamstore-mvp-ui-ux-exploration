# Separate React Styles

Refactor the specified folder by extracting all React inline styles into a maintainable SCSS architecture while preserving the original UI, component behavior, and functionality.

## Target

The user will specify the target folder when invoking this command.

Example:

```text
/separate-react-styles src/components
```

Process **ONLY** the specified folder and its subfolders.

Do **NOT** modify any files outside the specified folder.

## Instructions

The existing implementation is the single source of truth.

This is a **pure refactoring task**.

### Requirements

- Analyze every `.jsx` and `.tsx` file within the target folder.
- Remove every React inline style object (`style={{ ... }}`).
- Extract all inline styles into external SCSS files.
- Create a `/styles` directory inside the target folder if it does not already exist.
- Replace inline style objects with appropriate `className` values.
- Preserve all React component logic, hooks, props, state, context, refs, event handlers, and rendering behavior.
- Preserve the existing component structure and JSX hierarchy.
- Reuse existing class names where possible. Otherwise, create clear and semantic class names.

### SCSS Structure

```text
/styles
├── components/
├── layouts/
├── pages/
├── responsive/
├── _variables.scss
├── _mixins.scss
├── _global.scss
└── app.scss
```

Create only the folders that are required.

### Refactoring Rules

- Remove every `style={{ ... }}` inline style object.
- Extract repeated values into `_variables.scss` where appropriate.
- Place reusable component styles in `/styles/components`.
- Place shared layout styles in `/styles/layouts`.
- Place page-specific styles in `/styles/pages`.
- Place responsive rules in `/styles/responsive`.
- Import all SCSS partials through `app.scss`.
- Use SCSS features such as nesting and variables only when they improve maintainability without changing specificity or behavior.
- Preserve selector specificity and rendered output.

### Dynamic Styles

If an inline style depends on component state or props, preserve the existing behavior by using conditional `className` values whenever possible.

Only keep inline styles when they are truly dynamic and cannot be represented safely in SCSS (for example, runtime-calculated pixel values or values computed from JavaScript).

### Do NOT

- Redesign the UI.
- Change layouts.
- Change spacing.
- Change colors.
- Change typography.
- Change sizing.
- Change responsive behavior.
- Change animations.
- Change interactions.
- Modify React hooks.
- Modify component logic.
- Modify props.
- Modify state management.
- Modify event handlers.
- Convert components to HTML.
- Rename files.
- Modify files outside the specified folder.

## Verification

Before completing the task, verify that:

- Every removable `style={{ ... }}` inline style has been extracted.
- Dynamic styles that must remain inline are documented and left unchanged.
- All extracted styles are located in the `/styles` directory.
- Components render visually identical to the original implementation.
- All React functionality behaves exactly the same.
- No files outside the specified folder were modified.