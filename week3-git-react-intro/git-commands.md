# Git Commands Practice

## Basic Git Workflow

git init
git status
git add .
git commit -m "initial commit"
git log

## Working with Remote

git remote add origin https://github.com/username/repo.git
git push -u origin main
git pull origin main
git clone https://github.com/username/repo.git

## Branching

git branch feature-login
git checkout feature-login
git checkout -b feature-register
git branch -a

## Merging

git checkout main
git merge feature-login
git branch -d feature-login

## Common Commands

git diff
git stash
git stash pop
git log --oneline
git reset --hard HEAD~1
git checkout -- filename.txt

## .gitignore Example

node_modules/
.env
.DS_Store
build/
dist/
