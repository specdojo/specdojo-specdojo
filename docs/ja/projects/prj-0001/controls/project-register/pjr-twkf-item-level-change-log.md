---
specdojo:
  id: prj-0001:pjr-twkf-item-level-change-log
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T03:58:19Z"
  due_on: "2026-12-30"
  block_reason: "parent validation failed: cli:lint-ts"
  commit_type: feat
---

# PJR-TWKF 記帳の commit を除き、項目ごとに 1 行で変更を追える表示を足す

## 1. 概要

細かい記帳を除いて、何がいつどう変わったかを 1 項目 1 行で見られるようにする。

## 2. 入力

- 利用者の意見（2026-12-27）: プロジェクトリポジトリの commit は多く、細かすぎて追うのが大変。題名を分かりやすくし、回数を減らし、同じ commit はまとめたい。案を示して承認を得た
- 計測（2026-12-27、直近 7 日）: 3,830 件。sync の取り込みの merge 779、exec の結果と同じ題名の merge 709、start 404、review 309、対応結果の転記 307

## 3. 完了条件

- 記帳の細かい commit を除き、項目ごとに 1 行で変更を追える読み取り専用の表示がある。1 行に、日付・ID・種類・題名・結論（または今の状態）・変えたリポジトリと commit が出る。期間・件数・状態で絞れ、JSON でも出せる。
- 既存のコマンド（`register history`・`register changes`・`exec status` など）と目的を比べ、オプションを足すか新しいコマンドにするかを決めて理由を書く。
- 今までの commit の形と、これから変わる形（PJR の commit をまとめる改善）の両方を読める。commit の題名の形だけに頼らず、個票のイベントと `Refs:` を使う。
- 個票のイベントが数千件あるリポジトリで、実用になる速さで動く。測った時間を書く。
- 登録簿に項目の無い commit（人が直接書いた変更）も、別の区分で件数と題名が分かる。
- 記帳を除いた `git log` の見方も、ガイドに 1 つ載せる。
- agent の環境での扱い（読み取りとして通すか）を決める。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。利用者の手順や連携が変わるときは「移行の注意」も書く。
- 日英の文書を同じ内容に直し、翻訳元のハッシュを更新する。`index stale-translations --strict` で古い翻訳が 0 件であることを確かめる。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。確かめは一時のリポジトリだけで行う。迷った点は選んだ理由を対応結果に書く。

- （2 回目の直し）実際のリポジトリ（個票とイベントが約 4,200 ファイル、登録簿の ref が 3 本、直近 7 日の commit が 3,800 件）で `register log --since` の 7 日分が 40〜44 秒かかる。そのうち `git cat-file --batch` 3 回が計 37 秒だった。期間内に変わった項目だけを読む、ref の間で同じ blob を 1 回だけ読むなどで、5 秒以内を目安に速くする。出す内容は変えない。実リポジトリの時間は、オーケストレーターが確かめる。executor は一時のリポジトリで、読む blob の数が項目の総数でなく対象の数に比例することをテストで固定する。
- （2 回目の直し）速さの測定に使った `tests/src/register/tmp-perf.integration.test.ts` は、上のテストに置き換えるか、内容の分かる名前にする。消せないときは、消してよいファイルとして対応結果に書く（オーケストレーターが消す）。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                                         |
| --- | ------------------------------------ | ---- | ---- | ---------------------------------------------------------------------------- |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | done | 既存のコマンドと、今の commit・merge・個票のイベントの形を調べた             |
| 2   | 直してテストを足す                   | DEV  | done | `register log` と単体・結合テスト、日英の文書を足した                        |
| 3   | 検証し、対応結果にまとめる           | DEV  | done | 変えた範囲のテスト・型検査・整形が合格。全件のテストと lint は親の検証で見る |
| 4   | 2 回目の直し（実際の量での速さ）     | -    | open | -                                                                            |

## 5. 対応結果

記帳の commit を除き、1 項目 1 行で変更を示す読み取り専用のコマンド `specdojo register log` を足した。日付・ID・種類・今の状態・変えたリポジトリと commit・題名・結論を出し、登録項目の無い commit は別の一覧に、除いた commit は件数だけを示す。`--since`・`--until`・`--status`・`--limit`・`--json` を持つ。

### 5.1. 決めたことと理由

- 新しいコマンドにした。`register history` は event ごとの監査で、`--limit` は調べる commit の数、JSON は event の配列であり、項目ごとの行を混ぜると stable の約束を変えることになる。`register changes` は前に読んだ位置からの差で、カーソルを進める。`exec status` は今の状態だけを示す。
- 区分は experimental にした。記帳の commit のまとめ方が PJR-797D・PJR-CRMQ で変わる途中のため。
- 記帳かどうかは題名でなく、変えたパス（登録簿と実行記録だけか）で決める。項目との対応は `Refs:`、`Refs:` のある merge の範囲、個票・event・実行記録のパス、題名の ID の順に見る。結果の commit と merge が別の今の形と、成果物を merge や 1 件の commit にまとめた形の両方をテストした。PJR-797D の実物の commit は、まだ無いため確かめていない。
- 個票と event は作業ツリーでなく、統合ブランチと sync のブランチから読む。取り込みの merge が減っても、最新の状態が見える。
- 期間の既定は直近 30 日にした。全期間では、登録項目の無い commit の一覧が長くなり読めないため。期間は出力の 1 行目に出る。
- agent の環境では、読み取りとして通す。ファイル・Git・カーソルを変えないため。
- `git log` での見方は、登録簿運用ガイドの「台帳の変更を追う」に載せた。登録簿と実行記録のディレクトリを除く指定で、手元の実リポジトリでも記帳が消えることを確かめた。

### 5.2. 速さ

一時のリポジトリ（2,000 項目、event 8,000 件、2 つのリポジトリの commit が計 14,002 件）で、結果を作る処理の時間を 1 回ずつ測った。CLI の起動の時間は含まない。

| 期間          | 載る項目 | 登録簿の ref が 1 本 | 登録簿の ref が 3 本（sync あり相当） |
| ------------- | -------- | -------------------- | ------------------------------------- |
| 7 日          | 163      | 0.7 秒               | 0.9 秒                                |
| 30 日（既定） | 675      | 1.6 秒               | 1.9 秒                                |
| 90 日（全部） | 2,000    | 2.9 秒               | 3.5 秒                                |

### 5.3. 検証

- `register log` の単体・結合テスト、`tests/src/shared`、agent の環境のガード、`register changes` の結合テストが合格した。
- 型検査、変えた TypeScript の eslint、prettier、変えた文書の markdownlint（`command-reference-orchestrator.md` と英語の `command-reference.md` を除く）が合格した。残りは親の検証で確かめる。
- `index stale-translations --strict` は、翻訳 469 件のうち古いものが 0 件だった。

### 5.4. 残課題

- `cli:tests/src/register/tmp-perf.integration.test.ts` は、速さを測る一時のファイルとして作った。executor の権限で削除できなかったため、event 2,000 件で件数を確かめるテストに書き直して残した。`log-volume.integration.test.ts` などへの改名か、削除が要る。
- 実リポジトリでの `register log` の実行は、executor の環境で許可されず、していない。統合の後に 1 度流し、一覧と時間を見る。

### 5.5. CHANGELOG に書く事項

- 追加: `specdojo register log` を足した。記帳の commit を除き、登録項目ごとに 1 行で、日付・状態・結論と、変えたリポジトリの commit を示す。登録項目の無い commit は別に一覧にする。期間・状態・件数で絞れ、`--json` でも出せる（experimental）。
- 移行の注意: なし。既存のコマンドの動きは変わらない。

## 6. 関連ドキュメント

- [[specdojo:command-reference-register|CLIコマンドリファレンス（register）]]: `register log` の仕様
- [[specdojo:register-operation-guide|登録簿運用ガイド]]: 使い分けと `git log` での見方
- [[prj-0001:pjr-797d-exec-bookkeeping-commit-consolidation|PJR-797D]]、[[prj-0001:pjr-crmq-register-sync-merge-consolidation|PJR-CRMQ]]: 記帳の commit と merge をまとめる改善
