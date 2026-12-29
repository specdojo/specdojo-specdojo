---
specdojo:
  id: prj-0001:pjr-2900-standards-review-operations
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: ARC
  registered_at: "2026-12-29T03:05:56Z"
  completed_at: "2026-12-29T05:51:02Z"
  conclusion: ブランチ・job・人と組織の標準 3 件を実装と照らして直した。3 件とも確定してよいと判断し、確定は indie に伺う。
---

# PJR-2900 ブランチ・job・人と組織の標準 3 件を、確定の前にレビューする

## 1. 概要

運用の土台になる標準 3 件を、いまの CLI・schema・運用と照らして直し、確定できるか判断する。0.23.0 に入れる

## 2. 入力

- 対象は `git-branching-standard`・`job-definition-standard`・`people-and-organization-definition-standard`（日英）
- 前の見直しは PJR-VXVM・PJR-WW5X・PJR-VKDS・PJR-CVYM
- indie の方針（2026-12-29）: 0.23.0 は区切りのリリースなので、型の確定の残りをすべて入れる
- 統合先は 0.23.0 のブランチ。`status` は変えない（確定は、この項目の結果を見て indie が決める）

## 3. 完了条件

- 書いてある決まりが、いまの CLI の動き・schema・検査と合う。コマンド・設定のキー・検査の名前は、実在をコードで確かめてある
- 標準どうし、標準と規約の文書（`.github/instructions/`）、標準と確定済みの型が食い違わない
- 決まりごとに、守ったかどうかを読み手が判定できる。必須と任意の区別がある
- 実際の文書が守っていない決まりがあれば、件数と例を挙げ、決まりと文書のどちらを直すかの案を書く
- 見つけた問題を直してある。利用者が既に書いた文書の直しが要る変更（章・列・ID の決まりの変更など）は、直さずに案と影響を対応結果に挙げる
- 対応結果に、対象ごとの「確定してよい / 直しが残る」の判断と根拠、「CHANGELOG に書く事項」がある
- 英語版があるものは中身と翻訳元のハッシュを合わせる
- 検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ                                                                                            |
| --- | -------------------------------- | ---- | ---- | ----------------------------------------------------------------------------------------------- |
| 1   | 対象を型・標準・CLI と照らす     | ARC  | done | 標準 3 件（日英）を全文読み、specdojo-cli の実装・schema・rulebook・実際の job と名簿に照らした |
| 2   | 直し、確定してよいかの判断を書く | ARC  | done | 直し 7 件、文書が守っていない決まり 2 件、判断 3 件を対応結果に書いた                           |

## 5. 対応結果

### 5.1. 実施内容

- specdojo-cli の `docs/ja/specdojo/standards/` の下の対象 3 件を全文読み、書いてあるコマンド・設定のキー・検査を、この run の worktree の specdojo-cli の `src/`・`docs/specdojo/schemas/v1/`・`templates/`・`tools/` で確かめた。前の見直し（PJR-3RD4 の指摘、PJR-VXVM・PJR-WW5X・PJR-VKDS・PJR-CVYM の直し）の後に変わった実装（独自のロール、`init` の 8 ロール、`git integrate`、`release/<版>`）も含めて照らした。
- 見つけた食い違いを日本語版と英語版で直し、英語版の `translated_from` の `source_hash` と `date` を合わせた。`status` は変えていない。
- 検査とテストは流していない（親の検証で確かめる）。整形だけ Prettier で行った。

### 5.2. 判断

- `git-branching-standard`: **確定してよい**
  - 根拠: ブランチ名（`exec/<project-id>-<task-id>`、プロダクトの `feature/<topic>`）、sync の種類と既定の名前、`guarded-push` が送れる範囲、`config scaffold --lefthook --protect-main` と `tools/specdojo-pre-push.mjs`、Dev Container の mount、`register branch-merge`・`branch-check`・`branch-guard`・`branch-push`、設定のキー（`integration_branch`・`repos[].integration_branch`・`branch_template`・`preview_branch`・`worktree_base`）、参照先の章のタイトル 7 件が実物と合った。必須と任意は表の「必須」の列と運用規模の表で分かれている。食い違いは G-1 の 1 件で、直した。
- `job-definition-standard`: **確定してよい**
  - 根拠: 本文のキーと値が `job.schema.yaml` と合い、template 値、`/bin/sh -eu`、出力の上限 64 KiB、延期の終了コード 75、lock の待機の既定 3600 秒、`job validate` が nickname の登録を見ないこと、記述例の nickname が配布の名簿の member であることを実装で確かめた。直しは置き場所の 1 件（J-1）と schema の説明文 1 件（J-2）で、決まりの中身は変えていない。実際の job が守っていない決まりが 2 件あるが、どちらも文書の側を直す案である（「実際の文書が守っていない決まり」）。
- `people-and-organization-definition-standard`: **確定してよい**
  - 根拠: Role code の形（`^[A-Z][A-Z0-9]{1,7}$`）、標準の 8 ロール、`--owner` と `SPECDOJO_OWNER` の大文字へのそろえ、nickname の一意の検査、`aliases` と `disabled`、最小構成例の必須キーが schema と実装に合った。CLI の動きと合わない書き方 2 件（P-1・P-3）と、確定済みの rulebook と食い違う表 1 件（P-2）を直した。

### 5.3. 直したこと

- G-1（`git-branching-standard`「分岐・統合の規範」）: exec の統合先を「実行した現在ブランチ」とだけ書いていた。プロダクトリポジトリの統合先は、`exec run` の `--integration-branch <repo>=<branch>`、`repos[].integration_branch`、そのリポジトリの現在ブランチの順に決まる（specdojo-cli の `src/exec/` の `task-repos.ts`）。この順と、実行前に確かめることを 1 項目足した。
- J-1（`job-definition-standard`「command mode の規約」）: `task.command` の入口を 1 つに限る決まりが「`task.description` の規約」に置かれていた。「command mode の規約」へ移し、引数の組み立てのほかの手順は入口の script / CLI へ移すと書き足した。「判断と手順の切り分け基準」の表と同じ内容で、決まりの範囲は変えていない。
- J-2（`job.schema.yaml`）: `task.agent` の説明文が nickname の出どころを `pm-members.yaml` と書いていた。`agent-members.yaml` に直した。説明文だけで、検査の内容は変わらない。
- P-1（`people-and-organization-definition-standard`「独自のロールを足す」）: 「`pm-roles.yaml` に無い code は、標準ロールを除いて使えない」とだけ書いていた。Schedule の戦略の生成は `pm-roles.yaml` に書いた code だけを受け付け、外した標準ロールを拒む（`src/schedule/` の `strategy-generate-scope.ts`）。`--owner` と `catalog validate` は標準ロールも受け付ける（`src/shared/` の `project-roles.ts`）。この違いを表に 1 行足し、設定に `roles_path` が無いと戦略の `owner` を CLI が照合しないことも書いた。
- P-2（同「`pm-organization.md`」）: 「記載する内容」の表が、確定済みの `pm-organization-rulebook` の「本文要件」（体制の設計・ロールの採用判断・使用可能な `owner`・正本への参照・体制の見直し）と項目の名前と数が違い、二重の定義になっていた。表を外し、rulebook の「本文要件」を参照させた。
- P-3（同「整合性ルール」）: 1 行目の確かめ方に、照合が `roles_path` を設定したプロジェクトに限ることを足した。
- C-1（specdojo-cli の `CONTRIBUTING.md`「パッチを出す」）: パッチに入れるものを「不具合の修正だけ」と書いていた。標準の「マイナーとパッチのリリースのブランチ」は experimental への小さな追加と変更も認めるため、標準に従うという書き方に合わせた。

### 5.4. 実際の文書が守っていない決まり

- D-1: nickname を登録済みの member と完全一致させる決まり（`job-definition-standard`「agent 指名の規約」）
  - 件数と例: prj-0001 の job 3 件・6 か所。`job-grade-kata.yaml`・`job-grade-deliverable.yaml`・`job-night-approved-register.yaml` の `task.review.agent` が、別名の `claude-expert-review-executor`・`claude-reporter` を書いている。名簿の `aliases` で `opus-review-executor`・`sonnet-reporter` へつながるため、動作はする。
  - 案: 文書を直す。別名は古い名前を読み続けるための仕組みで、新しく書く値にする理由が無い。決まりは変えない。この項目では直していない（運用中の job の変更で、対象の外のため）。
- D-2: `task.command` の入口を 1 つに限る決まり（同「command mode の規約」）
  - 件数と例: prj-0001 の job 2 件。`job-grade-kata.yaml` と `job-grade-deliverable.yaml` の `task.command` と `task.precondition` が、`grade list` を条件ごとに呼んで和集合を作り、上限で切り、`grade run` へ渡す 70 行ほどの shell を持つ。ほかの command Job（`job-exec-cycle.yaml`・`job-register-sweep.yaml` など）は引数の組み立てだけで、決まりに合う。
  - 案: 文書を直す。選択条件の和集合と上限を `grade list`・`grade run` のオプションで受けられるようにし、job からはその入口だけを呼ぶ。CLI の変更が要るため、別の項目にする。決まりを緩めると、手順を runner と CLI に持たせる標準の目的が崩れる。
- 人と組織の定義標準は、prj-0001 の `pm-members.yaml`（人 2 名とも `roles` が 1 件以上）と、`init` が作る `pm-roles.yaml`・名簿（PJR-CVYM）が決まりに合っていた。Git ブランチ運用標準は、ブランチ名と統合の向きを実装（`src/shared/` の `branch-template.ts`、`src/git/` の `guarded-push.ts`・`integrate.ts`）が守っていた。

### 5.5. 直さずに挙げる案

- `pm-members-rulebook`（日本語版は `ready`）の「上位の人と組織の定義標準では任意の `roles`」という文は、標準が「人間は 1 件以上」と定めている今は合わない。決まりの中身（必須かつ 1 件以上）は同じで、利用者の文書への影響は無い。確定済みの型のため直していない。案: この 1 文を「上位標準と同じく」に改める。
- specdojo-cli の `AGENTS.md` は、送る範囲の表示を `guarded-push` の `--dry-run` と書いている。標準とオーケストレーター運用ガイドは `push-range` である。agent 向けの指示のファイルのため直していない。案: `push-range` に改める。
- _ASSUMPTION_: 完了条件の「規約の文書（`.github/instructions/`）」は、specdojo-cli の `.github/instructions/` の 6 件と、`AGENTS.md`・`CONTRIBUTING.md` を指すと読んだ。`.github/instructions/` の 6 件には、3 つの標準と重なる決まりは無かった。

### 5.6. CHANGELOG に書く事項

- 区分: 変更（文書）
- 行の文案: Git ブランチ運用標準に、プロダクトリポジトリの exec の統合先が決まる順（`--integration-branch`、`repos[].integration_branch`、現在ブランチ）を足しました。Job 定義標準の、`task.command` の入口を 1 つに限る決まりを「command mode の規約」へ移しました。人と組織の定義標準に、Schedule の戦略の `owner` には `pm-roles.yaml` に書いたロールだけを使えることを足し、`pm-organization.md` に書く項目の表を外して組織定義の rulebook を参照するようにしました。利用者の文書の直しは要りません。

### 5.7. 確かめられなかったこと

- 英語版が翻訳の構造の検査を通ること、変えた文書が lint を通ることは、親の検証に任せる。
- `main` のサーバー側の保護など、GitHub の設定に当たる決まりは、設定を見られないため確かめていない。

### 5.8. 残課題

- D-1・D-2 と「直さずに挙げる案」の 2 件は、この項目では直していない。直すときは別の項目にする。
- 3 件の `status` を `ready` に上げるかは、indie が決める。

## 6. 関連ドキュメント

- [[specdojo:git-branching-standard|Git ブランチ運用標準]]
- [[specdojo:job-definition-standard|Job 定義標準]]
- [[specdojo:people-and-organization-definition-standard|人と組織の定義標準]]
- [[specdojo:standard-authoring-standard|Standard 記述標準]]
- [[specdojo:pm-organization-rulebook|組織定義 作成ルール]]
- [[specdojo:pm-members-rulebook|プロジェクトメンバー定義 作成ルール]]
- [[prj-0001:pjr-3rd4-standards-confirm-review-operation|PJR-3RD4]]
- [[prj-0001:pjr-vxvm-standards-review-fixes|PJR-VXVM]]
- [[prj-0001:pjr-cvym-config-init-empty-human-roles|PJR-CVYM]]
