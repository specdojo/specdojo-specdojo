---
specdojo:
  id: prj-0001:pjr-tdcd-notice-apply-prettier-table
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-13T05:39:30Z"
  completed_at: "2026-12-13T06:24:42Z"
  conclusion: 個票へ書く章の表を prettier の整形どおりにそろえるようにした（cli develop へ取り込み済み）。0.17.1 で公開する
  commit_type: fix
---

# PJR-TDCD notice apply --commit が作る個票の作業内容の表が prettier の整形どおりでなく commit が止まる

## 1. 課題内容

0.17.0 の notice apply --commit で records-migration-0-15 を起票すると、個票の作業内容の表の列幅が prettier の整形どおりでなく、pre-commit の prettier の検査で commit が止まる。個票とイベントは書かれたまま残る

## 2. 入力

- 起きた場所: coderdojo-lessons-specdojo（naoji3x/coderdojo-lessons-specdojo）の prj-0001 の PJR-BBBS。specdojo 0.17.0。project ID が本家と同じ prj-0001 のため、起票元を --from ではなくここに書く
- 起票元の pre-commit（lefthook）は npx prettier --check `{staged_files}` を流している。notice apply --commit は「Register commit failed for PJR-BBBS」で止まり、個票とイベントは未 commit のまま残った
- npx prettier --write で個票を整形すると、作業内容の表の列幅だけが直り、commit が通った（起票元の commit 20736f8）

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                             |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | `cli:src/notice/notice.ts` の `noticeBatchItem` が作業内容の表を列幅をそろえずに組み立て、`register add --batch` がそのまま個票へ書くため、prettier の整形と食い違う。`cli:src/register/ticket-edit.ts` の表の整形を通っていない |
| 対応策   | 次の「対応策」の一覧のとおり                                                                                                                                                                                                     |
| 依存事項 | なし                                                                                                                                                                                                                             |
| 完了条件 | 次の「完了条件」の一覧のとおり                                                                                                                                                                                                   |

対応策:

- 個票へ書く表を、`ticket-edit.ts` の表の整形（列幅を prettier と同じ規則でそろえる）で整える。notice の表だけで直すか、`register add` が `--section`・`--batch` の節を書くときに表を整える共通の箇所で直すかは executor が決め、理由を対応結果に書く。

完了条件:

- `notice apply --commit`（records-migration-0-15 など、作業内容の表を持つお知らせ）が作る個票が、`npx prettier --check` を通る。テストで、作った個票を prettier の `check` で確かめる。
- `register add` の `--section`・`--section-file`・`--batch` で表を含む節を書いたときも個票が `prettier --check` を通るかを確かめ、通らない形があれば同じ整形で直す。直さないものは理由を対応結果に書く。
- 日本語を含むセル（全角の文字）でも、prettier と同じ列幅になる。
- 既にある個票の書き換えの動き（`register update --work-row` など）は変えない。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と文書の検査が通る。

## 5. 対応結果

### 5.1. 解決内容

- 表の整形を `cli:src/register/table-format.ts` へ切り出し（`formatTable`）、本文中の表をそろえる `formatMarkdownTables` を足した。コードブロックの中と表でない行は変えない。列幅は `displayWidth` で測るため、全角の文字でも prettier と同じになる。
- `cli:src/register/section.ts` の `replaceTicketSections` が、章の本文を書く前に `formatMarkdownTables` を通す。
- 共通の箇所で直した理由: `notice` だけを直すと、`register add` と `register update` の `--section`・`--section-file`・`--batch` で表を含む節を書く形が同じ食い違いを残す。`noticeBatchItem` は `--batch` の節を通るので、これで直る。
- `register update --work-row` などの `applyWorkEdit` は `replaceTicketSection`（単数）を通らず、整形も変えていないため動きは同じ。

### 5.2. 確認結果

- `cli:tests/src/register/table-format.test.ts` を追加した。日本語を含む表、コードブロック内の表、`noticeBatchItem` の作業内容の表を、`prettier.check` で確かめる。
- `npx vitest run tests/src/register tests/src/notice` が 47 ファイル・733 件で通った。

### 5.3. CHANGELOG に書く事項

- 区分: Fixed
- 行の文案: `notice apply --commit` と、`register add`・`register update` の `--section`・`--section-file`・`--batch` が、表を含む節を prettier の整形どおりの列幅で書くようにした（pre-commit の prettier の検査で commit が止まる問題を直した）。

### 5.4. 申し送り

- `typecheck`・`lint-ts`・`test-integration` は親の検証で確かめる。

### 5.5. オーケストレーターの確かめ

- 差分を読み、`register add`（`applyTicketSections`）・`register update`・`--batch`（notice の起票を含む）がすべて `replaceTicketSections` を通って表を整えることを確かめた。親の検証（cli の `typecheck`・`lint-ts`・`test-unit`・`test-integration`）は通った。cli の `feature/prj-0001/notice-table-format` を develop へ `--no-ff` で取り込んだ。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
