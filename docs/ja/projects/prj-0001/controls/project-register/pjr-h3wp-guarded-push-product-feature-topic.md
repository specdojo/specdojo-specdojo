---
specdojo:
  id: prj-0001:pjr-h3wp-guarded-push-product-feature-topic
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-08T23:15:05Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-09T10:38:16Z"
  conclusion: guarded-push がプロダクトリポジトリの feature/`<topic>`（1 段）を送れるようにした。dry-run で範囲の内外を確かめ、specdojo-cli の develop へ取り込んだ。保護された文書の反映は利用者の承認待ち
---

# PJR-H3WP guarded-push でプロダクトリポジトリの feature/`<topic>` を送れるようにする

## 1. 概要

`guarded-push` は、プロダクトリポジトリの feature ブランチとして `feature/<project-id>/<topic>` だけを受け付ける。公開 OSS のプロダクトリポジトリ（specdojo-cli・specdojo-vscode）では `feature/<topic>` が一般的で、`hotfix/<topic>` も project を含まないため、プロダクトリポジトリに限り `feature/<topic>` も受け付ける。project リポジトリはいまのまま。push の安全の要（統合ブランチ以外の main・release・タグを送らない、早送りだけ、dry-run と承認）は変えない。

## 2. 入力

- 現状: src/git/guarded-push.ts の assertBranchShape は統合ブランチ・feature/`<project-id>`/`<topic>`・プロダクトリポジトリの hotfix/`<topic>` だけを受け付ける
- 利用者の方針（2026-12-09、案 B）: プロダクトリポジトリでは feature/`<topic>` も送れるようにする。feature/`<project-id>`/`<topic>` も互換のため受け付け続ける。project リポジトリ（specdojo-specdojo）はいまのまま feature/`<project-id>`/`<topic>` とする
- main・release・タグを送らない、早送りの push だけ、送るたびに dry-run と承認、という安全の要は変えない
- push の範囲を書いた CLAUDE.md・オーケストレーターの定義・運用メモは保護された設定または規範の文書のため、文面を利用者に示して承認を得て specdojo-specdojo の feature ブランチで反映する
- PJR-D209 は specdojo-cli の feature/worktree-inherit-npm-link を統合先にして進める。その push はこの項目の後に行う

## 3. 完了条件

- `guarded-push` は、プロダクトリポジトリ（`--repo <name>`）に限って `feature/<topic>` を受け付ける。`feature/<project-id>/<topic>` も互換のため受け付け続ける。project リポジトリでは今までどおり `feature/<project-id>/<topic>` だけを受け付ける。
- `<topic>` の形（空でない・`/` を含んでよいか・使える文字）は executor が既存の `hotfix/<topic>` の扱いに合わせて決め、理由を個票の対応結果に書く。
- 統合ブランチ・`main`・`release/*`・`exec/*`・タグを送らない、早送りの push だけ、`--dry-run` で範囲と件数を示す、という今の安全の検査は変えない。
- 単体テストで、プロダクトリポジトリの `feature/<topic>` が通ること、project リポジトリの `feature/<topic>` が止まること、`feature/` だけや `main` などが今までどおり止まることを確かめる。
- コマンドリファレンスの `guarded-push` の説明を新しい範囲に合わせる。
- 保護された設定・規範の文書（specdojo-specdojo と specdojo-cli の CLAUDE.md・オーケストレーターの定義・運用メモの push の範囲）は executor が書き換えず、直す文面の案を個票の対応結果と報告の `handoff` に書く。反映は利用者の承認のもとオーケストレーターが feature ブランチで行う。
- 型検査・lint・単体テストを作業の中で流し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作って区分と行の文案を書く（prj-0001 の運用メモの決まり）。
- 統合の後、オーケストレーターが dist を作り直し、`npx specdojo guarded-push --project prj-0001 --repo cli --dry-run` を `feature/<topic>` のブランチで流して範囲の検査を通ることを確かめる（push は利用者の承認を得てから）。

## 4. 作業内容

| No  | 作業                                                                           | 担当                  | 状態 | メモ                                                                                          |
| --- | ------------------------------------------------------------------------------ | --------------------- | ---- | --------------------------------------------------------------------------------------------- |
| 1   | `guarded-push` の範囲の検査に、プロダクトリポジトリの `feature/<topic>` を足す | executor              | done | `cli:src/git/guarded-push.ts` に `isProductFeatureTopic` を足した                             |
| 2   | 単体テストとコマンドリファレンスを直す                                         | executor              | done | 単体・結合テスト、コマンドリファレンス、ブランチ運用標準と 2 つのガイドの push の範囲を直した |
| 3   | 保護された設定・規範の文書の push の範囲の文面の案を書く                       | executor              | done | 対応結果の「保護された文書の文面の案」に書いた                                                |
| 4   | 統合の後に `guarded-push --dry-run` で範囲の検査を確かめる                     | specdojo-orchestrator | open | 統合と dist の作り直しの後にオーケストレーターが行う。executor は push の入口を使えない       |

## 5. 対応結果

### 5.1. 実施内容

- `cli:src/git/guarded-push.ts`: プロダクトリポジトリ（`--repo <name>`）に限り `feature/<topic>` を通す。`feature/<project-id>/<topic>` は従来どおり通す。project リポジトリの範囲、統合ブランチの名前の検査、refspec 風の文字の拒否、早送りだけ・`--dry-run` の表示は変えていない。
- `cli:src/commands/guarded-push.ts`: `--repo` の説明に `feature/<topic>` を足した。
- `cli:tests/src/git/guarded-push.test.ts`: プロダクトリポジトリの `feature/topic`・`feature/worktree-inherit-npm-link`・`feature/p/topic`・`hotfix/urgent` が形の検査を通ること、project リポジトリの `feature/topic`・`feature/` が止まること、プロダクトリポジトリの `feature/`・`feature/p`・`feature/p/`・`feature/q/topic`・`main`・`release/1.0`・`exec/p-T1`・`develop/x` と refspec 風の名前が Git の起動前に止まることを確かめる。
- `cli:tests/src/git/guarded-push.integration.test.ts`: ローカルの bare リモートで、プロダクトリポジトリの `feature/login` が送れること、project リポジトリの `feature/topic` が止まることを足した。
- `cli:docs/ja/specdojo/references/command-reference.md`（guarded-push 節）、`cli:docs/ja/specdojo/standards/git-branching-standard.md`（「対話型オーケストレーターの push の範囲」）、`cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`、`cli:docs/ja/specdojo/guides/branch-workflow-guide.md` の push の範囲に `feature/<topic>` を足した。

### 5.2. `<topic>` の形の決め方

- 空でないことと使える文字は `hotfix/<topic>` と同じにした（`hasTopic` による空の拒否、空白・`:`・`+`・`*`・`?`・`[`・`\`・`~`・`^`・制御文字の拒否、残りの文法は `git check-ref-format`）。
- `/` は `hotfix/<topic>` と違い含めない（1 段に限る）。`feature/<x>/<y>` は `feature/<project-id>/<topic>` と同じ形で、`/` を許すと他 project の `feature/<other-project-id>/<topic>` が範囲に入り、「他 project の作業ブランチは送らない」という安全の要が崩れるため。
- `feature/<project-id>` そのもの（例: `feature/prj-0001`）も除く。ブランチ運用標準が `feature/<project-id>` という終端ブランチを禁じているため。

### 5.3. 保護された文書の文面の案

executor は書き換えていない。利用者の承認のもと、オーケストレーターが feature ブランチで反映する。

- specdojo-specdojo の `CLAUDE.md`（Safety）: 「`project/<project-id>/develop` と `feature/<project-id>/*` の範囲で、」を「`project/<project-id>/develop` と `feature/<project-id>/*` の範囲で（プロダクトリポジトリを `--repo <name>` で送るときは、その統合ブランチ・`feature/<project-id>/*`・`feature/<topic>`・`hotfix/<topic>` の範囲で）、」に変える。
- specdojo-cli の `CLAUDE.md`（Safety）: 「このリポジトリの統合ブランチ `develop` と `feature/<project-id>/*` の範囲で、」を「このリポジトリの統合ブランチ `develop`・`feature/<project-id>/*`・`feature/<topic>`（`/` を含まない 1 段の名前）・`hotfix/<topic>` の範囲で、」に変える。
- `.github/copilot-instructions.md`: 「limited to `project/<project-id>/develop` and `feature/<project-id>/*`」を「limited to `project/<project-id>/develop` and `feature/<project-id>/*` (for a product repository given with `--repo <name>`, its integration branch, `feature/<project-id>/*`, single-segment `feature/<topic>` and `hotfix/<topic>`)」に変える。
- オーケストレーターの定義（`.claude/agents/specdojo-orchestrator.md` と、本文をバイト一致で保つ `.github/agents/specdojo-orchestrator.md`・`.agents/specdojo-orchestrator.agent.md`・`.codex/agents/specdojo-orchestrator.toml`）: 「送れるのは `project/<project-id>/develop` と `feature/<project-id>/*` で、」を「送れるのは `project/<project-id>/develop` と `feature/<project-id>/*`、`--repo <name>` で指したプロダクトリポジトリではその統合ブランチ・`feature/<project-id>/*`・`feature/<topic>`・`hotfix/<topic>` で、」に変える。
- 運用メモ（`pm-orchestrator-playbook.md`）と `.agents/skills/prj-0001-release/SKILL.md`: push の範囲を列挙した行はなく、変更は要らない。
- 任意: ブランチ運用標準の「プロジェクトリポジトリとプロダクトリポジトリ」の表のプロダクトリポジトリの行と、「既存の `feature/<topic>` は進行中の作業が完了するまで使用できます」の行は命名の規則で、この項目では変えていない。プロダクトリポジトリで `feature/<topic>` を新規の名前として正式に認めるなら、別項目で直す。

### 5.4. CHANGELOG に書く事項

- 区分: 変更
- 行の文案: `guarded-push --repo <name>` が、プロダクトリポジトリの `feature/<topic>`（`/` を含まない 1 段の名前）も送れるようになりました。`feature/<project-id>/<topic>` も引き続き送れます。project リポジトリの範囲は変わりません。

### 5.5. 残課題

- 作業内容の 4（統合・dist の作り直しの後、`npx specdojo guarded-push --project prj-0001 --repo cli --dry-run` を `feature/<topic>` のブランチで流して範囲の検査を確かめる）はオーケストレーターが行う。
- 型検査・lint・単体テスト・結合テストは親の検証で流す。executor は変更した 2 つのテストファイルを vitest で流し、76 件が通った。

### 5.6. 統合の後の確かめ（オーケストレーター、2026-12-09）

- 統合先は `specdojo-cli` の `feature/guarded-push-product-feature-topic`（`9aa2355`・`0092c1b`）。feature を別の worktree で build し、その dist の `guarded-push --project prj-0001 --repo cli --dry-run` を流した。
  - `feature/worktree-inherit-npm-link`: 範囲に入り、送る範囲（新しいブランチ、origin の develop・main に無い 8 commit）を示して何も送らなかった。
  - `main`・`feature/prj-0002/topic`: `Branch outside guarded-push scope` で止まった。
  - project リポジトリ（`--repo` なし）の `feature/topic`: 同じく止まった。
- guarded-push は runner を通らないため JSEY の smoke は流していない。
- 確かめた後に feature を `develop` へ `--no-ff` で取り込み（`d24bdb8`）、本体の dist を作り直して、本体でも同じ dry-run が範囲に入ることを確かめた。push はしていない。
- 5.3 の保護された文書の文面の案は、利用者の承認を得てから specdojo-specdojo の feature ブランチで反映する。specdojo-cli の `CLAUDE.md` は specdojo-cli の feature ブランチで反映する。

## 6. 関連ドキュメント

- [[specdojo:git-branching-standard|Git ブランチ運用標準]]: 「対話型オーケストレーターの push の範囲」を更新した。
- [[specdojo:command-reference|CLI コマンドリファレンス]]: guarded-push 節を更新した。
- [[prj-0001:pm-orchestrator-playbook]]: CHANGELOG の決まりの根拠。
