export interface GitSkill {
  id: string;
  name: string;
  description: string;
  steps: string[];
  commands: string[];
  faq: { question: string; answer: string }[];
  helpLinks: { title: string; url: string }[];
}

export const gitSkills: GitSkill[] = [
  {
    id: "init",
    name: "初始化仓库",
    description: "创建新的 Git 仓库或初始化现有目录",
    steps: [
      "打开终端，进入项目目录",
      "执行 git init 初始化仓库",
      "（可选）创建 .gitignore 文件忽略不需要追踪的文件",
      "添加初始文件：git add .",
      "进行首次提交：git commit -m 'Initial commit'"
    ],
    commands: [
      "cd /path/to/your/project",
      "git init",
      "git add .",
      "git commit -m \"Initial commit\""
    ],
    faq: [
      {
        question: "git init 会创建什么？",
        answer: "会在当前目录下创建一个 .git 子目录，包含所有仓库元数据和对象数据库。"
      },
      {
        question: "可以撤销 git init 吗？",
        answer: "可以，只需删除 .git 目录即可：rm -rf .git（Windows 用 rmdir /s .git）。"
      }
    ],
    helpLinks: [
      { title: "Git 官方文档 - git-init", url: "https://git-scm.com/docs/git-init" },
      { title: "Pro Git - 获取 Git 仓库", url: "https://git-scm.com/book/zh/v2/Git-%E5%9F%BA%E7%A1%80-%E8%8E%B7%E5%8F%96-Git-%E4%BB%93%E5%BA%93" },
      { title: "GitHub 指南 - 创建新仓库", url: "https://docs.github.com/zh/get-started/start-your-journey/create-a-repo" },
      { title: "Oh Shit Git - 常见问题解决", url: "https://ohshitgit.com/zh" },
      { title: "Learn Git Branching 交互教程", url: "https://learngitbranching.js.org/?locale=zh_CN" }
    ]
  },
  {
    id: "clone",
    name: "克隆仓库",
    description: "从远程服务器下载完整的 Git 仓库副本",
    steps: [
      "复制远程仓库的 URL（HTTPS 或 SSH）",
      "在本地选择存放项目的目录",
      "执行 git clone <url> 克隆仓库",
      "进入克隆后的目录开始工作"
    ],
    commands: [
      "git clone https://github.com/user/repo.git",
      "git clone git@github.com:user/repo.git",
      "git clone https://github.com/user/repo.git my-folder"
    ],
    faq: [
      {
        question: "HTTPS 和 SSH 有什么区别？",
        answer: "HTTPS 每次推送都需要输入用户名密码（或 token），SSH 使用密钥认证更方便。推荐使用 SSH。"
      },
      {
        question: "克隆后如何更新到最新版本？",
        answer: "使用 git pull 拉取最新变更，或 git fetch 获取更新后再 merge。"
      }
    ],
    helpLinks: [
      { title: "Git 官方文档 - git-clone", url: "https://git-scm.com/docs/git-clone" },
      { title: "GitHub 文档 - 克隆仓库", url: "https://docs.github.com/zh/repositories/creating-and-managing-repositories/cloning-a-repository" },
      { title: "GitHub Skills - 克隆实践课程", url: "https://skills.github.com/" },
      { title: "Atlassian - git clone 教程", url: "https://www.atlassian.com/zh/git/tutorials/setting-up-a-repository/git-clone" }
    ]
  },
  {
    id: "branch",
    name: "创建与切换分支",
    description: "管理开发分支，隔离不同功能的开发工作",
    steps: [
      "查看当前所有分支：git branch",
      "基于当前分支创建新分支：git branch <name>",
      "切换到新分支：git checkout <name> 或 git switch <name>",
      "（快捷方式）创建并切换：git checkout -b <name>",
      "删除分支：git branch -d <name>"
    ],
    commands: [
      "git branch",
      "git branch feature/login",
      "git checkout feature/login",
      "git switch -c feature/payment",
      "git branch -d feature/login"
    ],
    faq: [
      {
        question: "主分支应该叫 main 还是 master？",
        answer: "现代项目推荐使用 main。Git 2.28+ 可配置默认分支名：git config --global init.defaultBranch main"
      },
      {
        question: "删除分支时提示 'not fully merged' 怎么办？",
        answer: "使用 git branch -D（大写 D）强制删除，但会丢失未合并的提交，请谨慎操作。"
      }
    ],
    helpLinks: [
      { title: "Git 官方文档 - git-branch", url: "https://git-scm.com/docs/git-branch" },
      { title: "Pro Git - 分支简介", url: "https://git-scm.com/book/zh/v2/Git-%E5%88%86%E6%94%AF-%E5%88%86%E6%94%AF%E7%AE%80%E4%BB%8B" },
      { title: "Learn Git Branching 可视化教程", url: "https://learngitbranching.js.org/?locale=zh_CN" },
      { title: "Atlassian - Git 分支教程", url: "https://www.atlassian.com/zh/git/tutorials/using-branches" },
      { title: "GitHub 文档 - 关于分支", url: "https://docs.github.com/zh/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-branches" }
    ]
  },
  {
    id: "commit",
    name: "提交更改",
    description: "将工作区的修改保存到本地仓库",
    steps: [
      "查看修改状态：git status",
      "查看具体改动：git diff",
      "添加文件到暂存区：git add <file> 或 git add .",
      "提交更改：git commit -m \"描述信息\"",
      "（可选）修改上一次提交：git commit --amend"
    ],
    commands: [
      "git status",
      "git diff",
      "git add src/app.tsx",
      "git add .",
      "git commit -m \"feat: 添加用户登录功能\"",
      "git commit --amend -m \"更新提交信息\""
    ],
    faq: [
      {
        question: "写好 commit message 有什么规范？",
        answer: "推荐 Conventional Commits 格式：type(scope): description。如 feat(auth): 增加 JWT 认证"
      },
      {
        question: "不小心 commit 了错误的文件怎么办？",
        answer: "git reset --soft HEAD~1 撤销提交但保留修改；git reset --hard HEAD~1 彻底撤销（慎用）。"
      }
    ],
    helpLinks: [
      { title: "Git 官方文档 - git-commit", url: "https://git-scm.com/docs/git-commit" },
      { title: "Conventional Commits 规范", url: "https://www.conventionalcommits.org/zh-hans/v1.0.0/" },
      { title: "如何写好 Commit Message", url: "https://cbea.ms/git-commit/" },
      { title: "Oh Shit Git - 撤销提交", url: "https://ohshitgit.com/zh" },
      { title: "Atlassian - git commit 教程", url: "https://www.atlassian.com/zh/git/tutorials/saving-changes/git-commit" }
    ]
  },
  {
    id: "push",
    name: "推送到远程",
    description: "将本地提交上传到远程仓库",
    steps: [
      "确认本地已提交所有更改",
      "关联远程仓库（首次）：git remote add origin <url>",
      "首次推送并关联分支：git push -u origin <branch>",
      "后续推送：git push"
    ],
    commands: [
      "git remote add origin https://github.com/user/repo.git",
      "git push -u origin main",
      "git push",
      "git push origin feature/login",
      "git push --force-with-lease"
    ],
    faq: [
      {
        question: "推送时提示 'rejected' 怎么解决？",
        answer: "远程有你本地没有的提交，先执行 git pull 拉取合并后再推送。"
      },
      {
        question: "--force 和 --force-with-lease 区别？",
        answer: "--force 直接覆盖，可能丢失他人提交。--force-with-lease 仅在远程分支未变化时才覆盖，更安全。"
      }
    ],
    helpLinks: [
      { title: "Git 官方文档 - git-push", url: "https://git-scm.com/docs/git-push" },
      { title: "Atlassian - git push 教程", url: "https://www.atlassian.com/zh/git/tutorials/syncing/git-push" },
      { title: "GitHub 文档 - 推送提交到远程", url: "https://docs.github.com/zh/get-started/getting-started-with-git/pushing-commits-to-a-remote-repository" },
      { title: "Stack Overflow - push rejected 问题", url: "https://stackoverflow.com/questions/10298291/cant-push-to-github-because-of-remote-rejected" }
    ]
  },
  {
    id: "pull",
    name: "拉取与合并",
    description: "从远程获取最新代码并合并到本地分支",
    steps: [
      "检查当前工作区状态（git status），确保没有未提交的改动",
      "执行 git pull 获取并合并远程代码",
      "如有冲突，手动解决冲突文件",
      "解决后 git add <冲突文件> 并 git commit",
      "（可选）使用 rebase：git pull --rebase"
    ],
    commands: [
      "git status",
      "git pull",
      "git pull origin main",
      "git pull --rebase",
      "git fetch origin && git merge origin/main"
    ],
    faq: [
      {
        question: "git pull 和 git fetch 有什么区别？",
        answer: "git fetch 只下载不合并；git pull = git fetch + git merge。fetch 更安全，可以先检查再合并。"
      },
      {
        question: "pull --rebase 好还是默认 merge 好？",
        answer: "rebase 让历史更线性美观，merge 保留真实合并记录。小团队推荐 rebase，大型协作项目看团队规范。"
      }
    ],
    helpLinks: [
      { title: "Git 官方文档 - git-pull", url: "https://git-scm.com/docs/git-pull" },
      { title: "Pro Git - 分支与变基", url: "https://git-scm.com/book/zh/v2/Git-%E5%88%86%E6%94%AF-%E5%8F%98%E5%9F%BA" },
      { title: "Atlassian - git pull 教程", url: "https://www.atlassian.com/zh/git/tutorials/syncing/git-pull" },
      { title: "Atlassian - git fetch 教程", url: "https://www.atlassian.com/zh/git/tutorials/syncing/git-fetch" },
      { title: "GitHub 文档 - 同步远程仓库", url: "https://docs.github.com/zh/get-started/getting-started-with-git/syncing-a-remote-repository" }
    ]
  },
  {
    id: "merge",
    name: "合并分支",
    description: "将一个分支的更改合并到当前分支",
    steps: [
      "切换到目标分支（如 main）：git checkout main",
      "确保目标分支是最新的：git pull",
      "执行合并：git merge <源分支名>",
      "处理可能出现的冲突",
      "提交合并结果并推送"
    ],
    commands: [
      "git checkout main",
      "git pull origin main",
      "git merge feature/login",
      "git merge --no-ff feature/payment",
      "git merge --abort"
    ],
    faq: [
      {
        question: "Fast-forward 和 no-fast-forward 的区别？",
        answer: "Fast-forward 只是移动指针不留合并记录；--no-ff 强制生成合并提交，保留分支来源信息。"
      },
      {
        question: "合并出错怎么回退？",
        answer: "还没提交时用 git merge --abort；已提交用 git reset --hard <commit> 回退到合并前的状态。"
      }
    ],
    helpLinks: [
      { title: "Git 官方文档 - git-merge", url: "https://git-scm.com/docs/git-merge" },
      { title: "Pro Git - 基本分支与合并", url: "https://git-scm.com/book/zh/v2/Git-%E5%88%86%E6%94%AF-%E5%9F%BA%E6%9C%AC%E5%88%86%E6%94%AF%E4%B8%8E%E5%90%88%E5%B9%B6" },
      { title: "Learn Git Branching - 合并演练", url: "https://learngitbranching.js.org/?locale=zh_CN" },
      { title: "GitHub 文档 - 合并冲突解决", url: "https://docs.github.com/zh/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/about-merge-conflicts" },
      { title: "Atlassian - Git 合并教程", url: "https://www.atlassian.com/zh/git/tutorials/using-branches/git-merge" }
    ]
  },
  {
    id: "rebase",
    name: "变基 Rebase",
    description: "将提交历史重新应用到另一个基准上，保持提交历史线性",
    steps: [
      "切换到需要变基的分支：git checkout feature/x",
      "执行变基：git rebase main",
      "逐个解决冲突后执行 git rebase --continue",
      "完成后推送到远程（可能需要 --force-with-lease）"
    ],
    commands: [
      "git checkout feature/login",
      "git rebase main",
      "git add src/user.ts",
      "git rebase --continue",
      "git rebase --abort",
      "git push --force-with-lease"
    ],
    faq: [
      {
        question: "什么时候不要用 rebase？",
        answer: "不要 rebase 已经推送到公开仓库并被其他人拉取过的提交，会破坏他人的仓库历史。"
      },
      {
        question: "Interactive rebase 怎么用？",
        answer: "git rebase -i HEAD~N 可以修改、合并、删除最近的 N 个提交，用于整理提交历史。"
      }
    ],
    helpLinks: [
      { title: "Git 官方文档 - git-rebase", url: "https://git-scm.com/docs/git-rebase" },
      { title: "Pro Git - 变基", url: "https://git-scm.com/book/zh/v2/Git-%E5%88%86%E6%94%AF-%E5%8F%98%E5%9F%BA" },
      { title: "Learn Git Branching - Rebase 可视化", url: "https://learngitbranching.js.org/?locale=zh_CN" },
      { title: "Atlassian - Git Rebase 教程", url: "https://www.atlassian.com/zh/git/tutorials/rewriting-history/git-rebase" },
      { title: "Oh Shit Git - Rebase 补救", url: "https://ohshitgit.com/zh" }
    ]
  },
  {
    id: "stash",
    name: "暂存工作区",
    description: "临时保存未完成的修改，切换到其他工作",
    steps: [
      "需要切换分支但修改未完成时，执行 git stash",
      "查看 stash 列表：git stash list",
      "切换分支完成其他工作后切回来",
      "恢复 stash：git stash pop（应用并删除）或 git stash apply（仅应用）",
      "（可选）命名 stash：git stash push -m \"描述信息\""
    ],
    commands: [
      "git stash",
      "git stash push -m \"WIP: 用户表单验证\"",
      "git stash list",
      "git stash pop",
      "git stash apply stash@{0}",
      "git stash drop stash@{0}"
    ],
    faq: [
      {
        question: "stash 能保存未追踪的新文件吗？",
        answer: "默认不行。需要加 -u 或 --include-untracked 参数：git stash -u"
      },
      {
        question: "如何单独查看某个 stash 的内容？",
        answer: "使用 git stash show -p stash@{0} 查看详细 diff。"
      }
    ],
    helpLinks: [
      { title: "Git 官方文档 - git-stash", url: "https://git-scm.com/docs/git-stash" },
      { title: "Atlassian - Git Stash 教程", url: "https://www.atlassian.com/zh/git/tutorials/saving-changes/git-stash" },
      { title: "Pro Git - 贮藏与清理", url: "https://git-scm.com/book/zh/v2/Git-%E5%B7%A5%E5%85%B7-%E8%B4%AE%E8%97%8F%E4%B8%8E%E6%B8%85%E7%90%86" },
      { title: "Oh Shit Git - Stash 技巧", url: "https://ohshitgit.com/zh" }
    ]
  },
  {
    id: "log",
    name: "查看历史记录",
    description: "查看提交历史、对比差异和追踪变更",
    steps: [
      "查看完整提交历史：git log",
      "简洁的一行模式：git log --oneline",
      "查看图形化分支历史：git log --oneline --graph --all",
      "查看某个文件的修改历史：git log -- <filepath>",
      "查看具体提交的改动：git show <commit-hash>"
    ],
    commands: [
      "git log",
      "git log --oneline",
      "git log --oneline --graph --decorate --all",
      "git log -10",
      "git log -- src/app.tsx",
      "git show a1b2c3d"
    ],
    faq: [
      {
        question: "如何查找某行代码是谁改的？",
        answer: "使用 git blame <file>，可以看到文件每行最后一次修改的提交和作者。"
      },
      {
        question: "git log 太多了怎么过滤？",
        answer: "常用参数：--author='名字' 过滤作者、--grep='关键词' 搜索提交信息、--since='2024-01-01' 按日期。"
      }
    ],
    helpLinks: [
      { title: "Git 官方文档 - git-log", url: "https://git-scm.com/docs/git-log" },
      { title: "Pro Git - 查看提交历史", url: "https://git-scm.com/book/zh/v2/Git-%E5%9F%BA%E7%A1%80-%E6%9F%A5%E7%9C%8B%E6%8F%90%E4%BA%A4%E5%8E%86%E5%8F%B2" },
      { title: "Atlassian - Git Log 教程", url: "https://www.atlassian.com/zh/git/tutorials/comparing-workflows" },
      { title: "Stack Overflow - Git Log 技巧", url: "https://stackoverflow.com/questions/1838873/visualizing-branch-topology-in-git" }
    ]
  },
  {
    id: "reset",
    name: "撤销与回退",
    description: "撤销错误操作，回退到指定的提交状态",
    steps: [
      "确认要回退到哪个提交：git log --oneline",
      "选择回退模式：--soft（保留修改在暂存区）、--mixed（保留修改在工作区，默认）、--hard（彻底丢弃）",
      "执行回退：git reset --mode <commit-hash>",
      "如果需要推送到远程，使用 force push（谨慎）"
    ],
    commands: [
      "git reset HEAD~1",
      "git reset --soft HEAD~2",
      "git reset --hard a1b2c3d",
      "git reset HEAD src/secret.txt",
      "git revert a1b2c3d"
    ],
    faq: [
      {
        question: "reset 和 revert 有什么区别？",
        answer: "reset 是删除/移除提交，会改写历史；revert 是创建一个新提交来撤销之前的变更，更安全适合已推送的公共分支。"
      },
      {
        question: "reset --hard 后还能恢复吗？",
        answer: "通常可以，用 git reflog 查看操作记录，找到丢失的 commit hash 后再 reset 回去。"
      }
    ],
    helpLinks: [
      { title: "Git 官方文档 - git-reset", url: "https://git-scm.com/docs/git-reset" },
      { title: "Atlassian - 重置与恢复", url: "https://www.atlassian.com/zh/git/tutorials/resetting-checking-out-and-reverting" },
      { title: "Oh Shit Git - 撤销操作补救", url: "https://ohshitgit.com/zh" },
      { title: "Pro Git - 撤销操作", url: "https://git-scm.com/book/zh/v2/Git-%E5%9F%BA%E7%A1%80-%E6%92%A4%E9%94%80%E6%93%8D%E4%BD%9C" },
      { title: "Stack Overflow - Reset vs Revert", url: "https://stackoverflow.com/questions/8728043/what-are-the-differences-between-git-reset-and-git-revert" }
    ]
  },
  {
    id: "tag",
    name: "版本标签",
    description: "为特定提交打上版本号标签，常用于发布版本",
    steps: [
      "在需要打标签的提交上创建标签：git tag <版本号>",
      "（推荐）创建带注释的标签：git tag -a <版本> -m \"说明\"",
      "查看所有标签：git tag",
      "推送标签到远程：git push origin <版本号> 或全部 git push --tags",
      "删除标签：本地 git tag -d <版本>，远程 git push origin :refs/tags/<版本>"
    ],
    commands: [
      "git tag v1.0.0",
      "git tag -a v1.0.0 -m \"首个正式版本，包含登录和支付模块\"",
      "git tag",
      "git push origin v1.0.0",
      "git push --tags",
      "git checkout v1.0.0"
    ],
    faq: [
      {
        question: "轻量标签和注释标签有什么区别？",
        answer: "轻量标签只是 commit 的指针；注释标签是完整的 git 对象，包含创建者、日期、说明，推荐使用 -a 创建。"
      },
      {
        question: "如何基于标签发布版本？",
        answer: "通常在 main 分支打 tag 后推送，CI/CD 系统会自动检测 tag 并执行发布流程。"
      }
    ],
    helpLinks: [
      { title: "Git 官方文档 - git-tag", url: "https://git-scm.com/docs/git-tag" },
      { title: "Pro Git - 打标签", url: "https://git-scm.com/book/zh/v2/Git-%E5%9F%BA%E7%A1%80-%E6%89%93%E6%A0%87%E7%AD%BE" },
      { title: "Atlassian - Git Tag 教程", url: "https://www.atlassian.com/zh/git/tutorials/inspecting-a-repository/git-tag" },
      { title: "GitHub 文档 - 管理标签", url: "https://docs.github.com/zh/repositories/releasing-projects-on-github/managing-releases-in-a-repository" }
    ]
  },
  {
    id: "cherry-pick",
    name: "挑选提交",
    description: "从其他分支选择性地应用单个或多个提交",
    steps: [
      "切换到目标分支：git checkout main",
      "找到需要挑选的 commit hash（用 git log 查看）",
      "执行 cherry-pick：git cherry-pick <hash>",
      "如有冲突则解决冲突后 git cherry-pick --continue",
      "可挑选多个连续提交：git cherry-pick start..end"
    ],
    commands: [
      "git checkout main",
      "git cherry-pick a1b2c3d",
      "git cherry-pick a1b2c3d e5f6g7h",
      "git cherry-pick abc123..def456",
      "git cherry-pick --continue",
      "git cherry-pick --abort"
    ],
    faq: [
      {
        question: "cherry-pick 和 merge 的区别？",
        answer: "merge 是合并整个分支的所有提交；cherry-pick 只选择特定的提交，适合只需要某个修复或特性的场景。"
      },
      {
        question: "cherry-pick 会带来什么问题？",
        answer: "会产生内容相同但 hash 不同的重复提交，两个分支上都有这个修改。后续 merge 时可能产生冲突。"
      }
    ],
    helpLinks: [
      { title: "Git 官方文档 - git-cherry-pick", url: "https://git-scm.com/docs/git-cherry-pick" },
      { title: "Atlassian - Cherry Pick 教程", url: "https://www.atlassian.com/zh/git/tutorials/cherry-pick" },
      { title: "Pro Git - 重写历史", url: "https://git-scm.com/book/zh/v2/Git-%E5%B7%A5%E5%85%B7-%E9%87%8D%E5%86%99%E5%8E%86%E5%8F%B2" },
      { title: "Stack Overflow - Cherry Pick 用法", url: "https://stackoverflow.com/questions/12632369/how-to-git-cherry-pick-only-changes-to-certain-files" }
    ]
  },
  {
    id: "submodule",
    name: "子模块",
    description: "在一个 Git 仓库中嵌套管理其他独立仓库",
    steps: [
      "添加子模块：git submodule add <url> <path>",
      "克隆带 submodule 的仓库：git clone --recurse-submodules <url>",
      "初始化已存在的 submodule：git submodule update --init --recursive",
      "更新所有子模块：git submodule update --remote",
      "进入子模块目录进行开发，像普通仓库一样操作"
    ],
    commands: [
      "git submodule add https://github.com/user/lib.git src/lib",
      "git clone --recurse-submodules https://github.com/user/repo.git",
      "git submodule update --init --recursive",
      "git submodule update --remote",
      "git submodule foreach git pull"
    ],
    faq: [
      {
        question: "和直接复制代码有什么区别？",
        answer: "子模块保持独立的版本管理，更新只需更新引用而不是复制文件，方便追踪上游更新。"
      },
      {
        question: "删除子模块的步骤？",
        answer: "git submodule deinit path → git rm path → 删除 .git/modules/path → 提交。"
      }
    ],
    helpLinks: [
      { title: "Git 官方文档 - git-submodule", url: "https://git-scm.com/docs/git-submodule" },
      { title: "Pro Git - 子模块", url: "https://git-scm.com/book/zh/v2/Git-%E5%B7%A5%E5%85%B7-%E5%AD%90%E6%A8%A1%E5%9D%97" },
      { title: "Atlassian - Git Submodule 教程", url: "https://www.atlassian.com/zh/git/tutorials/git-submodule" },
      { title: "GitHub 文档 - 子模块最佳实践", url: "https://docs.github.com/zh/repositories/creating-and-managing-repositories/about-git-submodules" }
    ]
  },
  {
    id: "workflow",
    name: "协作工作流",
    description: "掌握 Git Flow、GitHub Flow 等常见团队协作流程",
    steps: [
      "了解团队使用的工作流规范（Git Flow / GitHub Flow / Trunk-based）",
      "GitHub Flow：从 main 创建分支 → 开发 → 提 PR → Code Review → 合并 → 删除分支",
      "Git Flow：feature 开发 → develop → release 分支 → main 打 tag → hotfix",
      "每次开始工作前先 pull 更新本地代码",
      "小步提交，频繁推送，方便协作与回滚"
    ],
    commands: [
      "git fetch origin && git rebase origin/main",
      "git checkout -b feat/user-auth",
      "git push -u origin feat/user-auth",
      "gh pr create --title \"feat: 用户认证\" --body \"实现 JWT 登录\"",
      "git branch -d feat/user-auth && git remote prune origin"
    ],
    faq: [
      {
        question: "小团队推荐什么工作流？",
        answer: "GitHub Flow 最简单实用：main 保持可发布，所有变更走 feature 分支 + PR，合并后删除。"
      },
      {
        question: "如何处理多人同时修改同一个文件？",
        answer: "小步频繁提交、及时 pull、好的模块划分减少冲突。冲突时耐心手动解决，必要时和同事沟通。"
      }
    ],
    helpLinks: [
      { title: "GitHub Flow 文档", url: "https://docs.github.com/zh/get-started/quickstart/github-flow" },
      { title: "Atlassian - Git Flow 工作流", url: "https://www.atlassian.com/zh/git/tutorials/comparing-workflows/gitflow-workflow" },
      { title: "Pro Git - 分布式工作流", url: "https://git-scm.com/book/zh/v2/%E5%88%86%E5%B8%83%E5%BC%8F-Git-%E5%88%86%E5%B8%83%E5%BC%8F%E5%B7%A5%E4%BD%9C%E6%B5%81" },
      { title: "GitHub Skills - 协作课程", url: "https://skills.github.com/" },
      { title: "Trunk Based Development", url: "https://trunkbaseddevelopment.com/" }
    ]
  }
];
