---
specdojo:
  id: prj-0001:pjr-19y8-audit-grade-kata-update-spec-conformance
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
  registered_at: "2026-12-25T15:29:19Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T19:29:19Z"
  conclusion: 採点・型・更新の道具の食い違い 16 件を挙げた。重いものは無く、中は A-01・A-04・B-01・B-02・B-03 の 5 件。直すかは indie が決める
  derived_from:
    - PJR-NGHM
  commit_type: docs
  commit_scope: audit
---

# PJR-19Y8 採点・型・更新・文書サイトの、文書と実装の食い違いを監査する

## 1. 概要

リファレンス・ガイド・外部仕様の約束を実装と照らす。直しはしない

## 2. 入力

- indie が 2026-12-26 の就寝前に、朝までの自律的な作業と claude の枠の活用を依頼した
- indie が 2026-12-26 の就寝前に「もっとできるのでは？」と述べ、朝までの作業を足した
- オーケストレーターの用意した資料（2026-12-26）: 作業ツリーの `project/tmp/materials/` にある。`diff-src.patch`・`diff-tests.patch`・`diff-packages-tools-ci.patch`（0.20.0 から 0.21.0 の差分）、`changed-files.txt`、`commits.txt`、`changelog.md`、`release-facts.md`（GitHub Actions・npm・日英のファイル数）、`trial-ja.log`・`trial-en.log`（npm の 0.21.0 を空のリポジトリに入れて通した記録）。git 管理外なので、参照先として本文に書くときはファイル名だけを書く
- executor の権限では、別のリポジトリの Git の履歴・`npm install`・`gh`・作業ツリーの外の一時の場所は使えない。資料と現在のコードで調べ、足りないものを理由に途中で止めない
- 再現が要るものは、手順と期待する結果を書いて「再現は未実施」とする。オーケストレーターが後で確かめる

## 3. 完了条件

- 対象: 採点（`grade`）、文書の索引と参照、型の扱い（`kata`・`catalog`）、更新（`update`）、文書サイトと文書の検査の package。
- コマンドリファレンス・ガイド・外部仕様の約束と、実装・`--help` の食い違いを、両方の場所とともに挙げてある。
- 調べるだけで、コード・文書・設定・`CHANGELOG.md`・ほかの個票は変えない。書くのは本書の対応結果だけとする。
- 見つけたものは、場所（ファイルと行、または章）・起きること・再現の手順・重さ・直し方の案を表にする。実際に確かめたものと、読んで推測したものを分ける。
- 開いている登録簿の項目・本文に明示した未決と重なるものは、重なると書く。言い回しの好みは挙げない。
- 重いもの（記録を失う・二重に動く・誤って成功とする・利用者の編集を失うなど）は、再現の手順と期待する結果を書いてある。再現そのものはオーケストレーターが行う。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                                       |
| --- | -------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | リファレンス・ガイド・package の README と、0.21.0 の実装・`--help` を照らした。直し方は案として表に書いた |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | 完了条件により本項目は調べるだけで直さない。直しは、採る指摘ごとに別の項目で行う                           |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 実測できるものは導入済みの 0.21.0 で流して確かめ、対応結果に 2 つの表でまとめた                            |

## 5. 対応結果

### 5.1. 調べた範囲と方法

- 版: `cli` の作業ツリー（`package.json` が 0.21.0）と、project に導入済みの `specdojo` 0.21.0。`@specdojo/update` 0.1.2、`@specdojo/docs-site` 0.13.1、`@specdojo/docs-lint` 0.10.0。
- 約束の側: `cli:docs/ja/specdojo/references/` の `command-reference.md`・`command-reference-grade.md`・`command-reference-setup.md`（`kata`・`update`・notice）・`command-reference-deliverables.md`（`catalog`・`deliverable`・`index`・`build`）、`guides/kata-guide.md`、業務仕様 `bps-deliverable-evaluation.md`、`cli:packages/` の 3 つの `README.md`。
- 実装の側: `cli:src/grade/`・`src/kata/command.ts`・`src/docs/index-command.ts`・`src/docs/translation-staleness.ts`・`src/update/`・`src/commands/update.ts`、`cli:packages/update/src/`・`packages/docs-site/bin/`・`packages/docs-lint/bin/` と `src/` の一部。
- 「確かめた」は、project の作業ツリーで `npx specdojo <コマンド>`（読むだけのもの）を流した結果である。「読んで推測した」は、コードを読んだだけで流していない。agent の起動・書き込みを伴うもの・`specdojo-docs-site` は流していない。
- 食い違いがなかったもの: ガイドとリファレンスの実行例（`grade`・`kata`・`catalog`・`index`・`deliverable`・`update`・`notice` の約 90 行）のオプションは、すべて `--help` にある。`grade run` の終了コード（1・2・75・76）、`--parallel` と `--by` の関係、再開時の照合、`--changed-only`・`--unreviewed`・`--rubric-outdated`・`--standard-changed`・`--doc-type` の選び方、`index kata-column --check`・`index history`・`index stale-translations --strict`、`@specdojo/update` の終了コードと段の順、`docs-lint` の `changed`・`active-content`・`history-links` の終了コードは、文書どおりだった。
- 見ていないもの: `grade apply` の変換・点の計算（`apply.ts`・`core.ts`）、前回の指摘の扱い（`previous-findings.ts`）、`catalog validate`・`catalog rewrite-repo-paths`・`catalog scaffold` の中身、文書サイトの `.vitepress/` の実装（grade の要約・wikilink の解決・サイドバー）、`docs-lint` の `translation-structure`・`mermaid`・`d2`、英語版の文書。別の項目で調べる。

### 5.2. 確かめたもの

重さは、重（記録を失う・二重に動く・誤って成功とする・利用者の編集を失う）・中（頼んだ範囲と違う範囲で動く、案内どおりに動かない）・軽（表示や説明の食い違い）で付けた。重に当たるものは見つからなかった。

| ID   | 場所                                                                                                                                                       | 起きること                                                                                                                                                                                                                                            | 再現の手順と結果                                                                                                                                                                                                                         | 重さ | 直し方の案                                                                                                                               |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| A-01 | `cli:src/grade/command-inspect.ts` 28〜43 行、`cli:src/grade/command-plan.ts` の `plan` の action、`cli:src/grade/command-shared.ts` 86〜91 行（`--kata`） | `grade validate` と `grade plan` は `--kata` を受け付けるが、対象の選び方へ渡さず無視する。名指しした型ではなく、型の全件を対象にする。`grade plan` は全件の plan を書く。リファレンスの「対象の選択」は `--kata` を選択の条件として説明している      | `npx specdojo grade list --target kata --kata pjr --project prj-0001` は 1 件。`npx specdojo grade validate --target kata --kata pjr --project prj-0001` は `Validated: 352 document(s)`（`--kata` なしの `grade list` の 352 件と同じ） | 中   | `plan`・`validate` に `kata`（と `plan` には `kind`）を渡す。渡さないコマンドでは、オプションを外すか、指定されたらエラーにする          |
| A-02 | `cli:src/grade/command-shared.ts` 93〜102 行、`cli:docs/ja/specdojo/references/command-reference-grade.md` の「対象の選択」                                | `--dependency-changed` と `--rulebook-changed` の `--help` は「より新しく採点された依存先・rulebook を持つ文書を選ぶ」と書く。実装とリファレンスは内容の hash で比べ、再評価しただけでは選ばない（`target-discovery.ts` 321〜342 行）                 | `npx specdojo grade list --help` の 2 つの説明を、リファレンスの同じオプションの段落と読み比べる                                                                                                                                         | 軽   | `--help` の文を「評価の後に内容が変わった依存先・rulebook を持つ文書」に改める                                                           |
| A-03 | `cli:src/grade/command-plan.ts` の `list` の action、`cli:src/grade/targets.ts` 1154〜1156 行                                                              | `--kata` で名指しした型に `--kind` の種類がないとき、リファレンスは「標準エラーにその旨を出します」と書くが、`grade list` は何も出さず終了コード 0 で終わる。`resolveKataBatchTargets` の `notes` を出すのは `grade run` だけである                   | `npx specdojo grade list --target kata --kind template --kata pjr --project prj-0001` は、標準出力・標準エラーとも空で終わる                                                                                                             | 軽   | `grade list` でも `notes` を標準エラーに出す                                                                                             |
| A-04 | `cli:src/commands/update.ts`、`cli:src/update/command.ts` 12〜43 行、`cli:docs/ja/specdojo/references/command-reference.md` の「コマンドの区分」           | `update` は stable だが、`--help` に `[stable]` の印がなく、道具（`specdojo-update`）の使い方だけが出る。本体のオプション `--files-only`・`--no-interactive`・`--apply-unmodified` はどの `--help` にも出ず、オプションのスナップショットにも入らない | `npx specdojo update --help` は `Usage: specdojo-update [options]` を出す。`npx specdojo update --files-only --help` は `Unknown option '--help'` を出して終了コード 1                                                                   | 中   | `update --help` を本体で受け、道具へ渡すオプションと `--files-only` の組を示す。`--files-only` の 3 つを commander のオプションに載せる  |
| A-05 | `cli:src/kata/command.ts` 616〜619 行、`cli:src/docs/index-command.ts` 36〜40 行と `ID not found` の 2 か所                                                | `kata` と `index` の各サブコマンドは、エラーを標準出力に書く（ほかのコマンドは標準エラー）。`kata show <id> > file` や `path=$(specdojo index lookup <id>)` は、失敗の文をそのまま受け取る                                                            | `npx specdojo index lookup no-such-id 2>/dev/null` は `ID not found: no-such-id` を出して終了コード 1。`npx specdojo kata show no-such-kata 2>/dev/null` も同じ形                                                                        | 軽   | 2 つの `printCommandError` と `ID not found` の出力を標準エラーへ移す。stable の `kata` は表示の文面を約束していないため、パッチで直せる |
| A-06 | `cli:src/kata/command.ts` 667 行、`cli:docs/ja/specdojo/references/command-reference-setup.md` 366 行                                                      | `kata show --help` は `--kind` の値を 5 種類（rulebook・standard・recipe・sample・template）と示す。リファレンスは「`show` は種別を問わず参照できます」と書き、実装も `exec-template`・`schema` を受け付ける                                          | `npx specdojo kata show --help` の `--kind` の説明を見る                                                                                                                                                                                 | 軽   | `show`（と `status`）の説明に `ALL_LIST_KINDS` を使う                                                                                    |
| A-07 | `cli:src/grade/command-inspect.ts` 82 行、`cli:docs/ja/specdojo/references/command-reference-grade.md` の「grade state」                                   | `grade state` の `--stage-total` の既定が 3 のまま残る。`grade run` は 1 段だけを扱い、段数の違う state は使わない。リファレンスも state の更新を「文書単位の実行 script が担い」と書き、`grade run` が更新することに触れない                         | `npx specdojo grade state --help` の `--stage-total` の既定を見る                                                                                                                                                                        | 軽   | 既定を 1 にするか必須にする。リファレンスの節を `grade run` を主に書き直す                                                               |
| A-08 | `cli:src/grade/command-apply.ts` 68 行、`cli:docs/ja/specdojo/references/command-reference-grade.md` の「grade plan」                                      | `grade apply --help` の説明は「update documents」と書く。リファレンスは「適用結果は最新サイドカーへ上書きされ、成果物本文は変更しません」と書く                                                                                                       | `npx specdojo grade apply --help` の先頭の説明を見る                                                                                                                                                                                     | 軽   | 説明を「update grade results」に改める                                                                                                   |
| A-09 | `cli:src/grade/result.ts` 271 行                                                                                                                           | task worktree では製品のリポジトリが別の名前のフォルダー（`../cli`）に置かれ、記録の `path`（`../specdojo-cli/...`）と合わないため、`grade validate` が製品のリポジトリの文書をすべてエラーにする。リファレンスは置き場の条件を書いていない           | task worktree で `npx specdojo grade validate --target kata --project prj-0001` を流すと `Validated: 352 document(s), 388 error(s)`、各行は `grade result path=../specdojo-cli/...`                                                      | 軽   | 記録の `path` を、宣言したリポジトリの名前で解いてから比べる。直すまでは、リファレンスに主の作業ツリーで流すと書く                       |

- A-01 は、`grade apply`・`grade translation-plan`・`grade localize` の `--help` にも同じ `--kata` が出る。これらは `--path` を 1 件だけ受け付けるため、害は表示にとどまる。
- A-09 は hook・job からは呼ばれない（`grade validate` を呼ぶ雛形はない）ため、手で流したときだけ起きる。PJR-B8M4（作業フォルダの名前で記録が無効になる）と原因の形は似るが、箇所は別である。

### 5.3. 読んで推測したもの

再現は未実施である。手順と期待する結果を書いた。

| ID   | 場所                                                                                                                                                 | 起きること（推測）                                                                                                                                                                                                                                         | 再現の手順と期待する結果                                                                                                                                                                                    | 重さ | 直し方の案                                                                                                              |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | ----------------------------------------------------------------------------------------------------------------------- |
| B-01 | `cli:packages/docs-site/bin/specdojo-docs-site.js` 23 行、40〜57 行、`cli:docs/ja/specdojo/references/command-reference-deliverables.md` の「build」 | `specdojo-docs-site generate` は、作業ツリーの `dist/specdojo.js` か `src/specdojo.ts` を流す。どちらも本体のリポジトリにしかないため、利用リポジトリでは起動できない。使い方の表示とリファレンスは、公開のコマンドとして書いている                        | 利用リポジトリ（`src/` と `dist/` がない）で `npx specdojo-docs-site generate .` を流す。期待: `dist is missing or older than src, using tsx` の後、`src/specdojo.ts` が見つからないエラーで終了コード 1    | 中   | 導入済みの `specdojo` の bin を探して流す。本体のリポジトリ専用とするなら、使い方の表示から外し、リファレンスにそう書く |
| B-02 | `cli:src/grade/run.ts` 134〜150 行                                                                                                                   | `--reference-per-kind` の比べる先を `docs/ja/specdojo/<種類>/prj-overview-<種類>.md` に固定し、利用リポジトリの直下だけを見る。型を `docs/en/specdojo/` に置く project と、型を eject していない利用リポジトリでは、警告を出してリファレンスなしで評価する | 型を eject していない利用リポジトリで `npx specdojo grade run --target kata --path <rulebook> --run-id t1 --reference-per-kind --dry-run` を流す。期待: 標準エラーに `same-kind reference not found` が出る | 中   | 対象選択と同じ `gradeKataBases` と、宣言した本体のリポジトリの順で探す                                                  |
| B-03 | `cli:src/grade/run.ts` 369〜376 行、`cli:docs/ja/specdojo/references/command-reference-grade.md` 145 行                                              | `--kata` を指定した run は `--limit` を当てない。リファレンスは「`--limit` は初回の選択件数を制限します」と書く。件数を絞ったつもりで全件を評価し、採点の枠を使う                                                                                          | `npx specdojo grade run --target kata --kata pjr --kata sld --run-id t2 --limit 1 --dry-run` を流す。期待: `[dry-run]` の文書の行が 2 件以上出る                                                            | 中   | `--kata` の経路でも `slice` する。当てないなら、併用をエラーにする                                                      |
| B-04 | `cli:src/grade/command-run.ts` 78〜95 行、`cli:src/grade/run.ts` 337〜357 行                                                                         | 再開の照合に `stage1Executor` のキーが入る。`--stage-1-executor` で始めた run を、警告の案内どおり `--by` に置き換えて再開すると、`Run configuration changed` で止まる                                                                                     | `--stage-1-executor <nickname>` で run を始めて途中で止め、同じ `--run-id` を `--by <nickname>` で流す。期待: `Run configuration changed or invalid run state` で終了コード 1                               | 軽   | 照合の前に `stage1Executor` を `by` へまとめる。直さないなら、警告に「再開は同じ指定で」と足す                          |
| B-05 | `cli:src/grade/target-discovery.ts` 158〜181 行、`cli:docs/ja/specdojo/references/command-reference-grade.md` 58 行                                  | `--kind` で絞った結果が 0 件のとき、設定の誤りと同じ `No kata documents to grade were found` で終了コード 1 になる。リファレンスは「絞り込みで 0 件になる場合は従来どおり成功」と書く                                                                      | rulebook だけを置いた利用リポジトリで `npx specdojo grade list --target kata --kind sample` を流す。期待: 終了コード 1 と上の文                                                                             | 軽   | 0 件の判定を `--kind` の絞り込みの前に移す。または、リファレンスに `--kind` は例外と書く                                |
| B-06 | `cli:src/grade/run.ts` 923 行、1028〜1035 行、`cli:docs/ja/specdojo/references/command-reference-grade.md` の「実行場所と中断」                      | worktree の run で、run 記録の置き場が Git の管理外でないとき（`--work-dir` で追跡する場所を指した場合）、run 記録を今の作業ツリーへ写さない。成功すると worktree ごと消え、同じ `--run-id` の再実行は全件を評価し直す。リファレンスは条件を書いていない   | `npx specdojo grade run --target kata --worktree --work-dir <追跡する場所> --run-id t3 --path <文書>` を成功させ、同じコマンドを流す。期待: `resumed complete` が出ず、もう一度評価する                     | 軽   | `--worktree` と、管理外でない `--work-dir` の併用を始める前にエラーにする                                               |
| B-07 | `cli:src/docs/translation-staleness.ts` 88〜91 行、`cli:docs/ja/specdojo/references/command-reference-deliverables.md` 283 行                        | 比べる側は改行を LF にそろえてから hash を取る。リファレンスは「`sha256sum <正本のパス>` で求めた値」を記録するよう書くため、CRLF で checkout した環境で記録した値は、いつも `stale` になる                                                                | CRLF の checkout で正本の `sha256sum` を `source_hash` に記録し、`npx specdojo index stale-translations` を流す。期待: その翻訳が `stale` に出る                                                            | 軽   | リファレンスに LF にそろえた値を記録すると書く。または、hash を出すコマンドを足す                                       |

- B-01 は、`npm run docs:dev`（本体のリポジトリの script）の中でだけ使われている。利用リポジトリの雛形からは呼ばれない。

### 5.4. 重なりと残り

- 開いている登録簿の項目（55 件の題）と照らし、同じ指摘を扱う項目は見つからなかった。A-09 だけ、PJR-B8M4 と原因の形が似る。
- package の README が触れていないコマンド（`specdojo-docs-site` の `preview`・`generate`、`specdojo-docs-lint` の `glossary-references`・`remark`）は、約束との食い違いではないため表に入れていない。
- オーケストレーターに頼むこと: 「読んで推測したもの」の B-01〜B-07 の再現と、採る指摘の起票。「調べた範囲と方法」の「見ていないもの」は、別の監査の項目にする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-nghm-release-0-21-0]]
