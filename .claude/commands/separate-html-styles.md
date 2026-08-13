# Separate Styles

Refactor the specified folder by extracting all inline and embedded styles into a maintainable SCSS architecture while preserving the original UI and functionality.

## Target

The user will specify the target folder when invoking this command.

Example:

```text
/separate-styles src/pages/home
```

Process **ONLY** the specified folder and its subfolders.

Do **NOT** modify any files outside the specified folder.

## Instructions

The existing implementation is the single source of truth.

This is a **pure refactoring task**.

### Requirements

- Analyze every HTML file within the target folder.
- Remove every `style=""` inline style.
- Remove every embedded `<style>...</style>` block.
- Extract all styles into external SCSS files.
- Create a `/styles` directory inside the target folder if it does not already exist.
- Update the HTML files to reference the generated stylesheet(s).
- Preserve all existing HTML structure, class names, IDs, attributes, and JavaScript.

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

- Remove all inline styles.
- Remove all embedded `<style>` blocks.
- Preserve selector names whenever possible.
- Extract repeated values into `_variables.scss` where appropriate.
- Place reusable styles in `/styles/components`.
- Place shared layout styles in `/styles/layouts`.
- Place page-specific styles in `/styles/pages`.
- Place responsive styles in `/styles/responsive`.
- Import all partials through `app.scss`.
- Use SCSS features only where they improve maintainability without changing specificity or behavior.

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
- Rename classes or IDs.
- Rename files.
- Reorganize the HTML.
- Modify JavaScript.
- Modify files outside the specified folder.

## Verification

Before completing the task, verify that:

- Every inline `style=""` attribute has been removed.
- Every embedded `<style>` block has been removed.
- All extracted styles are located in the `/styles` directory.
- HTML files correctly reference the generated stylesheet(s).
- The rendered UI is visually identical to the original.
- No functionality has changed.
- No files outside the specified folder were modified.