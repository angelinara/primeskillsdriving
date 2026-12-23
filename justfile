# Run the server
run:
    @cd public && python3 -m http.server 8000

# Lint the site's JavaScript and check its formatting
lint:
    @npx --yes eslint@10.13.0 public/js
    @npx --yes prettier@3.9.6 --check public/js
