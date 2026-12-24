BOLD := `printf "\033[1m"`
RED := `printf "\033[31m"`
RESET := `printf "\033[0m"`

# List recipes
[private]
default:
    @just --list

# Install tools and dependencies
[group('setup')]
install: githooks
    @echo "{{RED}}{{BOLD}}Installing dependencies...{{RESET}}"
    @brew install node # runs the linters in `just lint`
    @brew install betterleaks # the pre-push hook's secret scan

# Install Git hooks
[group('setup')]
[private]
githooks:
    @git config core.hooksPath hooks

# Lint the site's HTML, CSS and JavaScript, and check the JavaScript's formatting
[group('dev')]
lint:
    @echo "{{RED}}{{BOLD}}Linting HTML...{{RESET}}"
    @npx --yes html-validate@11.30.0 "public/**/*.html"
    @echo "{{RED}}{{BOLD}}Linting CSS...{{RESET}}"
    @npx --yes stylelint@18.3.0 "public/css/**/*.css"
    @echo "{{RED}}{{BOLD}}Linting JavaScript...{{RESET}}"
    @npx --yes eslint@10.13.0 public/js
    @npx --yes prettier@3.9.6 --check public/js

# Run the site at http://localhost:8000
[group('dev')]
run:
    @echo "{{RED}}{{BOLD}}Running site...{{RESET}}"
    @cd public && python3 -m http.server 8000
