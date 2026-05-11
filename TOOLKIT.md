# 🕵️ Detective's Toolkit — Git commands you'll need

| What you want to do | Command |
|---|---|
| List every branch | `git branch -a` |
| Switch to a suspect's notebook | `git checkout <name>` |
| See the commit history (one line each) | `git log --oneline` |
| See history of a single file | `git log --oneline -- notebook.md` |
| See what a specific commit contained | `git show <hash>` |
| Inspect the working tree at a past commit | `git checkout <commit-hash>` ⚠️ *detached HEAD — run `git checkout <branch>` right after to return* |
| Compare two branches | `git diff tom alex` |
| Merge another branch into yours | `git merge <name>` |
| Copy a single commit onto your branch | `git cherry-pick <hash>` |
| Make a new branch off main | `git checkout main && git checkout -b solve-yourname` |
| Save your verdict | `git add verdict.md && git commit -m "verdict"` |
| Push and open a PR | `git push origin solve-yourname` |


