---
specdojo:
  id: prj-0001:pjr-ek56-branch-protection-no-bypass-docs
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-17T03:48:45Z"
  due_on: null
  derived_from:
    - PJR-VD9B
    - PJR-2TX0
  commit_type: docs
  commit_scope: guide
---

# PJR-EK56 統合の標準とガイドを、保護の例外を置かない方式にそろえる

## 1. 概要

git-branching-standard をサービス名に依存しない決まりに直し、branch-workflow-guide を GitHub を正式な手順として、exec の成果は例外を置かず Pull Request で統合する方式（PJR-2TX0）に直す

## 2. 入力

- 利用者の決定（indie、2026-12-17）: 保護の例外は置かない（案 A）。決まりはサービス名に依存しない言葉で書き、サーバー側で強制できることを必須条件にする。設定の手順は GitHub を正式なものとして書く
- 利用者の決定（indie、2026-12-17）: プロダクトリポジトリは develop 1 本を推奨とし、プロダクト側に決まりがあればそれに従う
- 利用者の決定（indie、2026-12-17）: sync は人の承認なしで自動で取り込む。GitHub の自動マージには頼らず、手元で CLI が取り込み、リモートへは次の統合と一緒に入れる
- 0.19.0 に含める

## 3. 完了条件

- `cli:docs/ja/specdojo/standards/git-branching-standard.md` の統合・保護・sync の決まりが、特定のサービス名と機能名に依存しない言葉で書かれている。GitHub の機能（Pull Request・branch protection・Code Owners）は「GitHub では…」の例示に留め、設定の手順はガイドを参照する。
- 標準に、複数人・複数 actor 運用の統合ブランチと `main` では、直接の push の禁止、作成者以外のレビュー、検査の合格を**サーバー側で強制する**ことを必須条件として書いている。手元の hook や CLI の検査は補助であり、代わりにならないことも書いている。保護の例外（bypass）を置かない決まりは変えない。
- 標準の sync の決まりに、sync ブランチは人の承認なしで手元の統合ブランチへ自動で取り込むこと、リモートの統合ブランチへは次にレビューを経て統合する変更と一緒に入ること、最新の記帳が要る CI は処理の前に `specdojo register branch-merge` を流すことを書いている。
- 標準の「別リポジトリ構成のブランチ」で、プロダクトリポジトリは `develop` 1 本を推奨とし、プロダクト側に決まり（GitHub flow など）があればそれに従い `repos[].integration_branch` で宣言する、と書いている。プロジェクトリポジトリの決まりは変えない。
- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md` が GitHub を正式な手順として扱い、専用の GitHub App・service account を bypass actor にする記述（保護の設定の表、説明、確認項目）が残っていない。ほかのサービスの手順は書かず、標準の必須条件を満たす設定に読み替えることだけを書く。
- 同ガイドに、複数人の運用で exec の成果を Pull Request で統合する手順がある。runner が現在のブランチへ統合する今の実装に合わせ、実装（`src/exec/run/`・`src/git/guarded-push.ts`）を読んで動くと確かめた手順だけを書く。動かない点があれば手順に書かず、対応結果に書く。
- 同ガイドの sync の説明を、手元での自動の取り込みと、自動でない場面の `register branch-merge` の手順に直している。今の実装で自動なのは `exec run --register --worktree` だけであり、ほかの実行を自動と書かない（広げる作業は別の項目で行い、文書もそこで直す）。
- 同ガイドの採点の記録（`docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.branch-workflow-guide.yaml`）の major をすべて直している。minor は同じ箇所か、誤りが明らかなものを直す。誤った指摘は直さず、理由を対応結果に書く。
- 登録簿運用ガイドなど、ほかの文書に同じ方式と食い違う記述があれば、直さずに一覧を対応結果に書く。見出しの名前と文書 ID は変えない。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に区分と文案を書く。保護された設定は変えない。
- `npm run lint:md` と `npm run lint:fm` を親の検証で通す。executor は、流していないコマンドを検証の欄に書かない。

## 4. 作業内容

| No  | 作業                                                                  | 担当         | 状態 | メモ |
| --- | --------------------------------------------------------------------- | ------------ | ---- | ---- |
| 1   | 標準の統合・保護・sync・別リポジトリ構成の決まりを直す                | DEV          | open | -    |
| 2   | ガイドの保護・exec の統合・sync の手順と、採点の重い指摘を直す        | DEV          | open | -    |
| 3   | 差分を読み、手順を実装と照らし、両方を採点し直して develop へ取り込む | orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- [[prj-0001:pjr-2tx0-register-branch-remote-ssot|PJR-2TX0]]（保護の例外を置かず、sync だけを直接 push で共有する決定）
- [[prj-0001:pjr-cjqm-branch-protection-setup|PJR-CJQM]]（GitHub の保護の設定）
