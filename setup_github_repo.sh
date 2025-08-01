#!/bin/bash

set -e  # Exit on error

# Configuration
REPO_NAME="AgriChain"
ORG_NAME="your-org-name"  # Replace with your organization name or remove if personal account
MAIN_BRANCH="main"
DEV_BRANCH="development"
TEAM_NAME="your-team"     # Replace with your team name or GitHub handles for CODEOWNERS

# Check if GitHub CLI is installed
if ! command -v gh &> /dev/null; then
    echo "GitHub CLI is not installed. Please install it first: https://cli.github.com/"
    exit 1
fi

# Authenticate with GitHub CLI if not already
gh auth status || gh auth login

# Create repository
gh repo create $ORG_NAME/$REPO_NAME --public --description "A decentralized marketplace for farmers"

# Create development branch
gh api repos/$ORG_NAME/$REPO_NAME/branches/$MAIN_BRANCH --method POST -f name=$DEV_BRANCH

# Set branch protection for main branch
gh api repos/$ORG_NAME/$REPO_NAME/branches/$MAIN_BRANCH/protection --method PUT \
  -f required_pull_request_reviews[required_approving_review_count]=1 \
  -f required_status_checks[strict]=true \
  -f enforce_admins=true

# Set branch protection for development branch (less strict)
gh api repos/$ORG_NAME/$REPO_NAME/branches/$DEV_BRANCH/protection --method PUT \
  -f required_pull_request_reviews[required_approving_review_count]=1 \
  -f enforce_admins=false

# Create CODEOWNERS file
echo "* @$TEAM_NAME" > CODEOWNERS

# Encode CODEOWNERS content in base64
CODEOWNERS_CONTENT=$(base64 CODEOWNERS)

# Add CODEOWNERS file to repository
gh api repos/$ORG_NAME/$REPO_NAME/contents/CODEOWNERS --method PUT -f message="Add CODEOWNERS" -f content=$CODEOWNERS_CONTENT

# Reminder for manual steps
echo "Repository setup complete. Please go to the repository settings (https://github.com/$ORG_NAME/$REPO_NAME/settings) to:
1. Restrict push access to maintainers under 'Branches' > 'Branch protection rules'.
2. Verify CODEOWNERS configuration under 'Code owners' if needed."
