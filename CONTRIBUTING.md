# How we work

Nobody pushes directly to `main`. Every change goes through a pull request (PR).

1. Update main: `git switch main`, then `git pull`
2. Create a branch: `git switch -c yourname/short-description`
3. Make your change and run `npm test`
4. Commit it: `git add .`, then `git commit -m "Describe the change"`
5. Push it: `git push -u origin HEAD`
6. Open a PR into `main` on GitHub
7. The team is added as reviewers automatically. Get one teammate's approval and resolve every comment. You can't approve your own PR.
8. Merge once the `test` check passes, then delete the branch

If you push more changes after an approval, you need a new approval.
