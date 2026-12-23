#!/usr/bin/env bash
# Check that a deployed site is up: its key pages must load without an HTTP error.
#
# Usage: check_site_is_up.sh [base-url]
#
# Redirects and other URL behaviour are covered by the @live BDD features in
# tests/staging, so add those cases there instead of here.
set -o errexit -o nounset -o pipefail

readonly DEFAULT_BASE_URL=https://orionrobots.co.uk
readonly KEY_PAGES=(
    /
    /construction_guide.html
    /wiki/lego
)

check_page() {
    local url=$1
    echo "Checking ${url}"
    curl \
        --head \
        --location \
        --fail \
        --silent \
        --show-error \
        --output /dev/null \
        --write-out '  %{http_code} %{url_effective}\n' \
        "${url}"
}

main() {
    local base_url=${1:-${DEFAULT_BASE_URL}}
    local failure_count=0
    local page

    for page in "${KEY_PAGES[@]}"; do
        if ! check_page "${base_url%/}${page}"; then
            failure_count=$((failure_count + 1))
        fi
    done

    if ((failure_count > 0)); then
        echo "${failure_count} of ${#KEY_PAGES[@]} pages failed" >&2
        return 1
    fi
}

main "$@"
