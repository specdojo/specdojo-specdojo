---
specdojo:
  id: prj-0001:pjr-gbbn-docs-only-test-scope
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
  registered_at: "2026-12-29T06:46:38Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-29T09:21:20Z"
  conclusion: 型の文書だけの commit では、その文書を読むテストだけを流す（ファイルの数で全件の約 54%）。コードが混ざる commit と判断できない commit は全件を流す。
---

# PJR-GBBN 文書だけの commit で全件のテストを流さない

## 1. 概要

specdojo-cli で template だけを変えた commit でも、hook が全件のテストを 5〜15 分流し、その間は記帳や統合が待つ。文書だけの変更では、文書を読むテストだけを流す。

## 2. 入力

- hook の対象は `cli:lefthook.yml` の pre-commit の test にある。src・tests・vitest の設定が 1 つでも入る commit は、今までどおり全件を流す。
- template と exec-template を読むテストの一覧は、手で保守すると漏れる。読むテストを機械的に見つけるか、漏れを検査で見つける形にする。判断に迷う変更は全件を流す側に倒す。
- GitHub の検査と `check:release` は全件のまま変えない。守りを弱めた分が無いことを対応結果に書く。

## 3. 完了条件

- 文書だけの commit では、その文書を読むテストだけが流れる。流すテストの件数と、全件との比を対応結果に書く
- コードかテストが入る commit と、判断できない commit では全件が流れる
- 文書を読む新しいテストを足したときに、対象から漏れない仕組みがあり、テストがある
- 検査とテストは親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                               | 担当 | 状態 | メモ                                                                                        |
| --- | -------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------- |
| 1   | `cli:tools/` で流す範囲を選ぶ                      | DEV  | done | `cli:tools/test-for-commit.mjs` を足した                                                    |
| 2   | `cli:tests/tools/` にテストを足す                  | DEV  | done | `cli:tests/tools/test-for-commit.test.ts` を足した                                          |
| 3   | `cli:lefthook.yml` の test から 1 の道具を呼び出す | DEV  | open | 保護された設定のため executor は変えられない。対応結果の「残る作業」の 1 行を人が置き換える |

## 5. 対応結果

型の文書（`docs/<ja|en>/specdojo/<種類>/`）だけの commit で、その種類の文書を読むテストだけを流す道具を作った。`cli:lefthook.yml` を置き換えるまでは、hook は今までどおり全件を流す。

### 5.1. 流す範囲の決め方

- stage した変更がすべて型の文書のときだけ絞る。それ以外のファイル（コード、テスト、設定、schema、product の文書など）が 1 つでも入る commit、変更を取れない commit、選ぶ処理が失敗した commit では全件を流し、理由を表示する。
- 読むテストの一覧は持たず、commit のたびにコードから求める。文書の置き場所を表す文字列を持つ関数・定数へ、テストから参照をたどって届くものと、文書のディレクトリを列挙するもの（`cli:src/exec/source-scans.ts` の見分け方）を選ぶ。選ぶ処理は 3〜4 秒かかる。
- 文書を読む新しいテストは、足した時点で対象に入る。仮のリポジトリに書き方の違うテストを足して選ばれることと、実際のリポジトリの文書を読むテストが選ばれることを、テストで確かめる。

### 5.2. 件数

件数はテストのファイルの数で、全件は 679 である。

| 変わった文書     | 流す件数 | 全件との比 | 単体 | 統合 |
| ---------------- | -------- | ---------- | ---- | ---- |
| `templates`      | 365      | 54%        | 227  | 138  |
| `exec-templates` | 352      | 52%        | 218  | 134  |

- 時間の短縮は測っていない。時間のかかる統合テストは 188 件のうち 7 割ほどが残るため、短縮は件数の比より小さい見込みである。
- 半分が残るのは、文書の索引づくりや plan の生成など、配布物の文書を読みうる処理に多くのテストが届くためである。実際には読まないテストも含む。迷うものは流す側に倒した。

### 5.3. 守りへの影響

- GitHub の検査、`check:release`、`npm test` は変えていない。どれも全件のままである。
- 弱まるのは、文書だけの commit の hook だけである。パスの組み立て方によっては、文書を読むテストを見落としうる。その場合は commit の時には見つからず、GitHub の検査か `check:release` で見つかる。

### 5.4. 残る作業

`cli:lefthook.yml` の pre-commit の `test` で、`run` を次のように置き換える。`glob` は変えない。

```yaml
run: node --import tsx tools/test-for-commit.mjs
```

置き換えた後に、template だけを stage して `node --import tsx tools/test-for-commit.mjs --list` を流すと、テストを動かさずに選ばれる一覧を確かめられる。

さらに減らすには、テストが実際に開いた文書を全件の実行の時に記録し、その記録で選ぶ方法がある。置き換えた後の時間を見て、足りなければ別の項目で扱う。

indie の承認を得て、`cli:lefthook.yml` の pre-commit の test を `tools/test-for-commit.mjs` に切り替え、0.23.0 のブランチへ取り込んだ（2026-12-29）。

## 6. 関連ドキュメント

- `cli:tools/test-for-commit.mjs`、`cli:tests/tools/test-for-commit.test.ts`、`cli:lefthook.yml`
- `cli:src/exec/related-tests.ts`: 親の検証で、コードの変更に関係するテストを選ぶ仕組み
