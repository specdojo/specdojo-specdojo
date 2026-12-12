---
specdojo:
  id: prj-0001:pjr-j0wp-guarded-push-preview-branch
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
  registered_at: "2026-12-09T22:29:24Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-12T06:36:02Z"
  conclusion: guarded-push で cli の develop を site/next へ fast-forward で送れるようにし、設定・規則・運用メモへ反映した
  derived_from:
    - PJR-S3PZ
---

# PJR-J0WP guarded-push でプロダクトの統合ブランチを開発中の版の公開ブランチへ送れるようにする

## 1. 概要

文書サイトの開発中の版（/next/）を出すため、specdojo-cli の develop を site/next へ送る操作を、オーケストレーターが guarded-push で行えるようにする。設定で宣言した公開用のブランチへ、統合ブランチの先端を fast-forward だけで送る。規則（CLAUDE.md）と運用メモの範囲の更新はオーケストレーターが行う

## 2. 入力

- 利用者の判断（2026-12-10）: 案 A を採る。site/next の push は危険性が低く、オーケストレーターが guarded-push で行えるようにする。送るたびに範囲を示して承認を取る点は今と同じ
- site/next は cli の deploy.yml が /next/ として公開する開発中の版で、検索エンジンに載せない。github-pages の environment は `v*` のタグと site/next だけに公開を許している
- 今の guarded-push は、ローカルと同じ名前のリモートのブランチへ送り、範囲は統合ブランチ・feature/`<project-id>`/`<topic>`・プロダクトの feature/`<topic>`・hotfix/`<topic>`。main・タグ・`release/*`・`exec/*` は送らない（cli:src/git/guarded-push.ts）
- stable（タグ・main）と npm の公開は、引き続き利用者が行う

## 3. 完了条件

- プロダクトのリポジトリ（`--repo <name>`）で、設定で宣言した公開用のブランチ（例: `repos[].preview_branch`。キーの名前は設定の命名に合わせて決めてよい）へ、そのリポジトリの統合ブランチの先端を送れる。リモートの公開用のブランチが統合ブランチの祖先のときの fast-forward だけを許し、それ以外（巻き戻し・分岐・統合ブランチ以外を元にした送信）は送らずに止まる。
- 宣言していないブランチ、project のリポジトリ（`--repo` なし）、`main`・タグ・`release/*`・`exec/*` は、これまでどおり範囲の外として止まる。公開用のブランチを統合ブランチや `main` と同じ名前で宣言した設定は、設定の検査で止まる。
- `--dry-run` で、送る元（統合ブランチと commit）・送り先（remote と公開用のブランチ）・範囲・件数を表示する。`--expect` とライフサイクルのロックは、ほかの送信と同じく効く。
- ブランチの形の検査（refspec・オプションに見える入力の拒否）と、git の stderr を出さない扱いは変えない。
- 許す場合と止まる場合（未宣言・project のリポジトリ・fast-forward でない・統合ブランチ以外が元）をユニットテストで確かめている。
- `cli:docs/ja/specdojo/references/command-reference.md` の `guarded-push` と、`cli:docs/ja/specdojo/references/specdojo-config-reference.md` の新しいキーを書いている。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と、文書の検査が通る。
- specdojo-specdojo の設定（cli の `repos` に `site/next` を宣言する）・`CLAUDE.md`・運用メモの push の範囲は、executor が変えない。変えるべき文面の案を個票の対応結果に書く。反映はオーケストレーターが利用者の承認のもとで行う。

## 4. 作業内容

| No  | 作業                                                                             | 担当                  | 状態 | メモ                                                                                             |
| --- | -------------------------------------------------------------------------------- | --------------------- | ---- | ------------------------------------------------------------------------------------------------ |
| 1   | 公開用のブランチの設定のキーと、guarded-push の送り先の扱いを作る                | executor              | done | `repos[].preview_branch` と `--from` を追加                                                      |
| 2   | 許す場合と止まる場合のユニットテスト、コマンドと設定の文書を足す                 | executor              | done | -                                                                                                |
| 3   | 設定・CLAUDE.md・運用メモの案を対応結果に書く                                    | executor              | done | 保護された設定は変えていない                                                                     |
| 4   | cli の develop へ取り込み、設定・規則・運用メモを反映して `--dry-run` で確かめる | specdojo-orchestrator | done | 0.16.0 の公開の後に設定・規則・運用メモへ反映し（b2178661）、site/next への --dry-run で確かめた |

## 5. 対応結果

### 5.1. 実施内容

- 設定に `repos[].preview_branch` を足した（`cli:src/shared/specdojo-config.ts`・`cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`）。統合ブランチ（省略時は `develop`）と同じ名前、`main`・`master`・`develop`・`HEAD`、`main/`・`master/`・`develop/`・`release/`・`exec/`・`feature/`・`hotfix/`・`project/`・`refs/`・`tags/` で始まる名前、Git のブランチ名として不正な名前は、設定の読み込みで止まる。予約の判定は `cli:src/shared/preview-branch.ts` に置き、guarded-push と共有する。
- guarded-push（`cli:src/git/guarded-push.ts`・`cli:src/commands/guarded-push.ts`）: `--repo <name> --branch <preview_branch>` で、ローカルの統合ブランチの先端を remote の公開用のブランチへ送る。リモートの公開用のブランチが統合ブランチの先端の祖先のとき（まだ無いときは新規作成）だけ送り、巻き戻し・分岐は送らない。送る元は `--from <branch>` で明示でき、統合ブランチ以外なら止まる。`--from` は `--repo` なしと公開用でない送信では拒否する。
- 未宣言の名前・`preview_branch` を持たないリポジトリ・project のリポジトリ（`--repo` なし）の公開用のブランチは範囲の外として止まる。`main`・タグ・`release/*`・`exec/*` は、Git を起動する前の形の検査で従来どおり止まる。
- `--dry-run` と通常の実行の表示に `Source: <統合ブランチ> <commit>` の行を足した（Repository・Branch（送り先）・Remote・Range・Commits・Tip は従来どおり）。`--expect` は送る元の先端と照合し、ライフサイクルのロックはほかの送信と同じく取る。refspec・オプションに見える入力の拒否と、git の stderr を出さない扱いは変えていない。
- テスト: `cli:tests/src/git/guarded-push.test.ts`（Git 起動前の境界）、`cli:tests/src/git/guarded-push.integration.test.ts`（実際の bare remote で、許す場合と、未宣言・project のリポジトリ・fast-forward でない・統合ブランチ以外が元・設定の誤りで止まる場合）、`cli:tests/src/shared/specdojo-config-repos.test.ts`（設定の検査）。
- 文書: `cli:docs/ja/specdojo/references/command-reference.md` の guarded-push、`cli:docs/ja/specdojo/references/specdojo-config-reference.md` の `repos` のキー、`cli:docs/ja/specdojo/standards/git-branching-standard.md` の「対話型オーケストレーターの push の範囲」、`cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`、`cli:CHANGELOG.md` の Unreleased。

### 5.2. 反映の案（オーケストレーターが利用者の承認のもとで反映する）

executor は次を変えていない。

- `.specdojo/specdojo.config.json` の `projects.prj-0001.repos` の `cli` の要素に `"preview_branch": "site/next"` を足す（`integration_branch` の `develop` の次の行）。
- `CLAUDE.md` の Safety の push の文: 「`project/<project-id>/develop` と `feature/<project-id>/*` の範囲で（プロダクトリポジトリを `--repo <name>` で送るときは、その統合ブランチ・`feature/<project-id>/*`・`feature/<topic>`・`hotfix/<topic>`、および設定で宣言した公開用のブランチ（`repos[].preview_branch`、統合ブランチの先端を fast-forward で送る）の範囲で）」とする。続く「直接の `git push`、main・タグ・履歴を書き換える push は行わない。」は変えない。
- 運用メモ（`pm-orchestrator-playbook.md`）の「文書サイトの 2 つの版」: コードブロックの `git push origin develop:site/next` を `npx specdojo guarded-push --project prj-0001 --repo cli --branch site/next --dry-run` に替え、承認後は同じ引数で `--dry-run` の代わりに `--expect <Tip の SHA>` を付けて送る、と書く。「push は利用者が行う。」は「push はオーケストレーターが guarded-push で行う。送るたびに `--dry-run` の範囲を示して利用者の承認を得る。stable（タグ・`main`）と npm の公開は利用者が行う。」に替える。fast-forward できないときに利用者に確かめる文は残す。
- 各環境の権限設定は、`specdojo guarded-push` の入口がすでに承認対象なら変更は要らない。

### 5.3. 残課題

- 作業内容の 4（cli の develop への取り込み、上記の反映、`--dry-run` での確認）はオーケストレーターが行う。

### 5.4. 取り込みと反映の時期（オーケストレーター、2026-12-10）

- cli の develop へ `d1950e0` で取り込み、`9c81a3f..d1950e0` で送った。dist を作り直し、型の検査と guarded-push・設定のテストが通った。
- 公開済みの 0.15.1 は `repos` の知らないキーをエラーにするため、specdojo-specdojo の設定に `preview_branch` を足すと、npm の 0.15.x を使う specdojo-specdojo の CI が止まる。local の設定は既存の `repos` の要素に `path` 以外を足せない。
- 利用者の判断（2026-12-10）: 案 A。次の版の公開の後に、設定・`CLAUDE.md`・運用メモへ 5.2 の案を反映する。それまで `site/next` は利用者が送る。この項目は反映と `--dry-run` の確かめまで review のまま残す。

### 5.5. 反映（オーケストレーター、2026-12-12）

- 0.16.0 の公開の後、5.2 の案を反映した（`b2178661`、develop へ `a367d69b`、indie の承認のもと guarded-push で送った）。設定の cli の `repos` に `"preview_branch": "site/next"` を足し、`CLAUDE.md`・`AGENTS.md`・`.github/copilot-instructions.md` の push の範囲に公開用のブランチを足した。`AGENTS.md` は `--repo` の範囲を持たない古い文面だったため、`CLAUDE.md` と同じ範囲にそろえた。運用メモの「文書サイトの 2 つの版」を guarded-push で送る形に替えた。
- `npx specdojo guarded-push --project prj-0001 --repo cli --branch site/next --dry-run` が `Source: develop 60326b9`・`Range: fa79f64..60326b9`・`Commits: 32` を表示し、何も送らずに終わった。`site/next` への実際の送信は、必要になったときに利用者の承認を得て行う。

## 6. 関連ドキュメント

- [[specdojo:command-reference|コマンドリファレンス]]: guarded-push の節。
- [[specdojo:specdojo-config-reference|specdojo.config.json リファレンス]]: `repos` のキーの `preview_branch`。
- [[specdojo:git-branching-standard|Git ブランチ運用標準]]: 対話型オーケストレーターの push の範囲。
- [[prj-0001:pm-orchestrator-playbook|オーケストレーター運用メモ]]: 文書サイトの 2 つの版（反映先）。
