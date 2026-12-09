---
topic: git
summary: Git as a distributed version control system (working tree, staging area, commits, branches, remotes) and the GitHub fork, branch, pull request and merge workflow.
status: reviewed
reviewed_by: claude
references:
  - title: Pro Git (2nd ed.), Chacon & Straub, CC BY-NC-SA 3.0
    url: https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control
    locator: Sec. 1.1 About Version Control
  - title: Pro Git (2nd ed.), Chacon & Straub, CC BY-NC-SA 3.0
    url: https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F
    locator: Sec. 1.3 What is Git? (Snapshots, Not Differences; The Three States)
  - title: Pro Git (2nd ed.), Chacon & Straub, CC BY-NC-SA 3.0
    url: https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository
    locator: Sec. 2.2 Recording Changes to the Repository
  - title: Pro Git (2nd ed.), Chacon & Straub, CC BY-NC-SA 3.0
    url: https://git-scm.com/book/en/v2/Git-Basics-Getting-a-Git-Repository
    locator: Sec. 2.1 Getting a Git Repository (Cloning an Existing Repository)
  - title: Pro Git (2nd ed.), Chacon & Straub, CC BY-NC-SA 3.0
    url: https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell
    locator: Sec. 3.1 Branches in a Nutshell
  - title: Pro Git (2nd ed.), Chacon & Straub, CC BY-NC-SA 3.0
    url: https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging
    locator: Sec. 3.2 Basic Branching and Merging (Basic Merging; Basic Merge Conflicts)
  - title: Pro Git (2nd ed.), Chacon & Straub, CC BY-NC-SA 3.0
    url: https://git-scm.com/book/en/v2/Git-Branching-Remote-Branches
    locator: Sec. 3.5 Remote Branches (Pushing; Tracking Branches; Pulling)
  - title: 'Git documentation: git-push'
    url: https://git-scm.com/docs/git-push
    locator: OPTIONS (-u, --set-upstream); UPSTREAM BRANCHES
  - title: 'GitHub Docs: Fork a repository'
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo
    locator: About forks; Cloning your forked repository; Configuring Git to sync your fork
  - title: 'GitHub Docs: Pull requests'
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests
    locator: Working with pull requests; Collaborative development models (Fork and pull model)
  - title: 'GitHub Docs: GitHub flow'
    url: https://docs.github.com/en/get-started/using-github/github-flow
    locator: Following GitHub flow
  - title: 'GitHub Docs: About branches'
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-branches
    locator: About the default branch
  - title: 'GitHub Docs: About issues'
    url: https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issues
    locator: About issues
  - title: 'GitHub Docs: About Git'
    url: https://docs.github.com/en/get-started/using-git/about-git
    locator: How GitHub works; Basic Git commands; Example, contribute to an existing repository; Models for collaborative development
  - title: 'GitHub Docs: Hello World'
    url: https://docs.github.com/en/get-started/start-your-journey/hello-world
    locator: Step 2, Create a branch (Creating a branch); Step 3, Make and commit changes
  - title: 'GitHub Docs: About the repository README file'
    url: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes
    locator: About READMEs
---
## Key ideas

- **Git vs GitHub.** Git is a version control *tool* that runs on your computer; GitHub is a *hosting service* for Git repositories that adds collaboration features such as issues, pull requests, code review and forks. You can use Git without GitHub, but GitHub's features are built on Git repositories [^14].
- **Distributed.** In a centralized system (e.g. Subversion) one server holds the history, so it is a single point of failure. In Git every clone mirrors the whole repository with its full history, so committing, browsing the log and branching all work offline, and any clone can restore a lost server [^1][^2].
- **Snapshots.** Each commit records the state of every tracked file at that moment (unchanged files are stored as links to the earlier copy), identified by a SHA-1 hash [^2]. This replaces keeping `model_v1.py`, `model_v2.py`, `model_final.py` side by side.
- **Three areas, three states.** The *working tree* holds the files you edit, the *staging area* (index) holds what goes into the next commit, and the `.git` directory stores the committed history. A tracked file is therefore *modified*, *staged* or *committed*; files Git has never been told about are *untracked* [^2][^3].
- **`git add` stages content, not file names.** It records the file exactly as it is at that moment; edit it again and the new edit is unstaged until you `git add` once more [^3].
- **Clone.** `git clone URL` makes a new folder named after the repository, copies every version of every file, checks out the latest version, and names the source remote `origin` [^4][^7].
- **Branches are pointers.** A branch is a lightweight movable pointer to a commit, and `HEAD` points to the branch you are on. `git branch NAME` only creates the pointer; `git switch NAME` moves onto it; `git switch -c NAME` (or `git checkout -b NAME`) does both [^5].
- **Merging.** If the target branch has not moved since you branched, `git merge` just moves its pointer forward (a fast-forward). If both sides have new commits, Git makes a three-way merge and a *merge commit* with two parents; when both changed the same lines it stops with a conflict for you to resolve [^6].
- **Remotes.** `git push` uploads a branch; local branches are never shared automatically. `origin/main` is a *remote-tracking* branch: your local record of where `main` was on the server at the last fetch. `git fetch` updates these records without touching your files, and `git pull` is a fetch followed by a merge [^7]. `git push -u origin NAME` also sets the upstream, so a bare `git push`/`git pull` on that branch knows its target [^8].
- **GitHub pieces.** A repository's address is `github.com/OWNER/REPO` [^14]. The **Code** tab shows the file list of the branch picked in the drop-down above it, and GitHub surfaces the README there for visitors [^15][^16]. The **default branch** (`main` in new repositories) is shown to visitors, checked out on clone and used as the base for new pull requests [^12]. **Issues** track bugs, feature requests and tasks [^13].
- **Fork.** A fork is your own copy of someone's repository on GitHub [^14]. You need no permission to push to it [^10], and the original stays untouched unless its owners merge a pull request from you [^9][^14]. You can choose to copy only the default branch (the form names it, e.g. "Copy the `main` branch only"); otherwise all branches are copied [^9].
- **Pull request.** A proposal to merge a head branch into a base branch, with a conversation, the diff (Files changed) and reviews. It is a GitHub feature, unrelated to the `git pull` command [^10].
- **GitHub flow.** Create a branch, commit and push, open a pull request, address review comments by pushing more commits (the pull request updates itself), merge once approved, then delete the branch [^11].

## Worked example

Contributing to `octocat/Spoon-Knife` as user `kim-dl`, who has no write access to the original:

1. On GitHub, click **Fork**: `kim-dl/Spoon-Knife` now exists as a copy under `kim-dl`'s account [^9].
2. `git clone https://github.com/kim-dl/Spoon-Knife.git` then `cd Spoon-Knife`; `origin` is the fork, not the original [^4][^9].
3. `git switch -c update-readme` creates the branch and moves onto it [^5]; `git branch` then lists the local branches, `main` and `update-readme` [^14].
4. Edit `README.md`. `git status` shows it under "Changes not staged for commit", and `git diff` shows the edited lines [^3].
5. `git add README.md` and `git commit -m "Add course note"`. `git log --oneline` shows `(HEAD -> update-readme)` on the new commit and `(origin/main, origin/HEAD, main)` one commit below it, so the commit is local only [^5][^7].
6. `git push -u origin update-readme` creates the branch on the fork and sets the upstream [^8]. The push output includes a GitHub link for opening a pull request; from a fork, the pull request asks the owners of `octocat/Spoon-Knife` to merge your branch [^10][^11].

## In code

```bash
git clone https://github.com/kim-dl/Spoon-Knife.git && cd Spoon-Knife
git switch -c update-readme          # create + switch (git branch NAME only creates)
git status                           # modified / staged / untracked
git diff                             # working tree vs staging area (unstaged changes)
git diff --staged                    # staging area vs last commit (what will be committed)
git add README.md                    # stage this exact content
git commit -m "Add course note"      # snapshot of the staging area, local only
git log --oneline                    # newest first, one line per commit
git push -u origin update-readme     # upload branch, set upstream
git pull                             # = git fetch + git merge of the upstream branch
git remote add upstream https://github.com/octocat/Spoon-Knife.git   # track the original
```

A merge conflict leaves markers in the file; edit it to the version you want, delete the markers, then `git add` the file and `git commit` to finish the merge [^6]:

```text
<<<<<<< HEAD
lr = 0.01
=======
lr = 0.001
>>>>>>> tune-lr
```

## Common pitfalls

- Confusing Git with GitHub: commits and branches are Git; issues, forks and pull requests are GitHub [^14].
- Expecting a commit to appear on GitHub right away: `git commit` is local, so you still have to `git push` [^7].
- Editing a file after `git add` and assuming the commit includes the new edit; the commit records the staged version [^3].
- Thinking `git diff` shows everything since the last commit: it only shows *unstaged* changes; use `git diff --staged` for the rest [^3].
- Committing after `git branch NAME` and expecting the commit on the new branch: you are still on the old one until you switch [^5].
- Mixing up fork and clone: a fork is a copy on GitHub under your account, a clone is a copy on your computer [^9].
- Mixing up a pull request with `git pull`: one is a review request on GitHub, the other fetches and merges remote commits into your local branch [^7][^10].
- Committing straight to `main` of a shared repository instead of working on a branch and opening a pull request [^11].
