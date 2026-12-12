---
specdojo:
  id: prj-0001:pjr-785s-rulebook-form-concept-if
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-12T17:00:03Z"
  completed_at: "2026-12-12T17:56:35Z"
  conclusion: 対象の rulebook を標準の章の名前・推奨 Frontmatter 項目の表・禁止事項の表にそろえた（cli feature/kata）。置き場の判断が要る残りは後続の todo で扱う
  derived_from:
    - PJR-5W18
  depends_on:
    - PJR-4TTG
  commit_type: docs
---

# PJR-785S rulebook の章の形をそろえる（概念図・インタフェースの 14 件）

## 1. 概要

rulebook-authoring-standard の章の名前・推奨 Frontmatter 項目の表・禁止事項の表に合わせて、概念図・インタフェースの rulebook 14 件を書き換える（中身は変えない）

## 2. 入力

- 対象（各 docs/ja/specdojo/rulebooks/`<name>-rulebook.md`）: cnd・cnd-mermaid・cpd・cpd-mermaid・cxd・cxd-mermaid・ifd-mermaid・ifx-api・ifx-cmd・ifx-file・ifx-index・ifx-msg・cop-index・cop
- 手本は PJR-4TTG で書き換えた bac・bdd・cdfd-d2 の rulebook。統合先は cli の feature/kata

## 3. 完了条件

- 入力に挙げた rulebook をすべて、rulebook-authoring-standard の「章の名前」「推奨 Frontmatter 項目の章の形」「禁止事項の章の形」に合わせて書き換えている。形は PJR-4TTG の手本（bac・bdd・cdfd-d2 の rulebook）にそろえる。
- 中身は変えない。値・関係・禁止の内容は既存の記述から移すだけとし、禁止事項の「理由」の列は既存の記述から起こす。既存の記述に理由が無く起こせない行は、理由を推測で書かず、行と事情を個票の対応結果に列挙する。既存の記述と schema の食い違いは直さずに対応結果に記録する。
- 推奨 Frontmatter 項目の章が無い rulebook は章を足さず、名前を対応結果に列挙する。記法の型は表を置かず 1 文にし、独立 YAML の型は固有の必須キーを表に残す。
- 章の名前を変えた場合は、同じ rulebook の中でその章を名前で参照する箇所も合わせる。ほかの文書がその章を名前で参照していれば、変えずに対応結果に列挙する。
- 入力に挙げた rulebook 以外のファイルは変えない。
- `npm run lint:md`・`npm run lint:fm` と親の検証が通っている。`npm run validate:schema` はオーケストレーターが流して確かめる。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作って区分と行の文案を書く。利用者への影響が無ければ『なし』と書く。

## 4. 作業内容

| No  | 作業                                   | 担当                  | 状態 | メモ                                                                                                                                                                |
| --- | -------------------------------------- | --------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 入力の rulebook を標準の形に書き換える | DEV                   | done | 14 件を書き換え済み。詳細は対応結果                                                                                                                                 |
| 2   | 差分と検査での確かめと close           | specdojo-orchestrator | done | 形の機械的な照合、対象外のファイルの変更なし、validate:schema・lint:fm・markdownlint の通過を確かめた（2026-12-13）。章の中の置き場の判断が要る残りは後続の todo へ |

## 5. 対応結果

### 5.1. 実施内容

`cli` の `docs/ja/specdojo/rulebooks/` にある 14 件を、rulebook-authoring-standard の「章の名前」「推奨 Frontmatter 項目の章の形」「禁止事項の章の形」に合わせて書き換えた。中身は変えず、値・関係・禁止の内容は既存の記述から移した。

| 変更                                                                                           | 対象                                                                                       |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 章の名前を `推奨 Frontmatter 項目` へ（`先頭メタ項目`・`推奨 Frontmatter・メタ情報項目` から） | ifx-api・ifx-cmd・ifx-index・ifx-msg・ifx-file                                             |
| 推奨 Frontmatter 項目を「項目・値・必須・説明」の表へ（箇条書きや別の列構成から）              | cnd・cpd・cxd・ifd-mermaid・ifx-api・ifx-cmd・ifx-file・ifx-index・ifx-msg・cop・cop-index |
| 禁止事項の表の列を「禁止事項・理由」へ（`項目`・`禁止する記述` から）                          | cnd-mermaid・cpd-mermaid・cxd-mermaid・cxd・ifx-file                                       |
| 禁止事項を箇条書きから「禁止事項・理由」の表へ                                                 | cnd・cpd・ifd-mermaid・ifx-cmd・ifx-index                                                  |

- 独立 YAML の型（ifx-api・ifx-cmd・ifx-file・ifx-index・ifx-msg）は、メタ情報の置き場を 1 文で示し、固有の必須キー（`id`・`status`・`title` など）を同じ表に残した。
- 同じ rulebook の中で章を名前で参照していた箇所（ifx-api・ifx-msg の `x-spec-meta` の行の `先頭メタ項目の表のキー`）は `推奨 Frontmatter 項目の表のキー` に合わせた。
- ほかの文書で、章 `先頭メタ項目`・`推奨 Frontmatter・メタ情報項目` を名前で参照しているものは見つからなかった（rulebook-authoring-standard・sample-authoring-standard の `先頭メタ項目` は一般語で章の参照ではないため変えていない）。
- 入力に挙げた rulebook 以外は変えていない。`CHANGELOG.md` も変えていない。

### 5.2. 推奨 Frontmatter 項目の章が無い rulebook（章は足していない）

- cnd-mermaid
- cpd-mermaid
- cxd-mermaid

### 5.3. 理由を起こせず `-` とした行

既存の記述に理由が無く、推測で書かなかった。

- cnd の禁止事項: 「ストアのファイル群と、Git の履歴操作、リモート共有サービスを一つの実行単位として混同する」「構築時だけの関係を常時接続として示す、根拠のない配置・再試行・保存保証を確定事項として書く」
- cpd の禁止事項: 「複数の実行・配備単位を一つのコンテナとして描く、コンポーネントを別サービスと根拠なく断定する」「ラベルのない関係、方向の意味が混在する矢印、図と表で対応しない名称・接続を書く」「未確認の依存・物理配置・障害回復保証を確定事項として記載する」
- ifd-mermaid の禁止事項: 「上位図の責務を変更する、業務判断・公開可否・製品採択を根拠なく確定する」「論理ゾーンやトンネルの存在だけから、隔離・認証・情報非保持を保証する」「秘密値や個人固有の接続先を載せる」
- ifx-cmd の禁止事項: 「stdout / stderr、プロセス終了 / 業務完了、CLI の生成物 / 呼び出し元の記録を混同する」「追加信号のない終了コードだけで原因を断定する、副作用の回復条件がないまま自動再試行する」
- ifx-index の禁止事項: 「schema にない担当・期限・進捗・リスクのキーを追加する、Schedule・管理簿・決定記録を一覧へ複製する」

禁止事項の複数の項目が 1 つの文にまとまっていた行は、そのまま 1 行にした。

### 5.4. 既存の記述と schema の食い違い・確認事項

- 食い違いは見つけなかった（直していない）。
- 既存の記述に値や必須の明示が無く、周辺の記述や `ifx-index.schema.yaml`・`ifx-cmd.schema.yaml` から補った箇所がある。確認が要る。
  - cop・cop-index の `specdojo.based_on` の必須を `任意` とした。
  - ifx-cmd の `command.reference` を `○`（本文要件の「必ず示す」から）、`version`・`command.version_constraint` を `任意` とした。`id`・`status` の値は `-` とした。
  - ifx-index の `type` の値 `api` は schema の `const` から補った。
- ifd-mermaid は記法の rulebook だが、`recipe`・`sample`・`template` を持つ主の rulebook として扱い、表を残した。

### 5.5. CHANGELOG に書く事項

なし（利用者に見える動作は変わらない。rulebook の章の名前と表の形の整理のみ）。

### 5.6. 検証

- `npx prettier --write` で 14 件を整形した。`npm run lint:md`・`npm run lint:fm` は親の検証で確かめる。`npm run validate:schema` はオーケストレーターが流す。

## 6. 関連ドキュメント

- `specdojo:rulebook-authoring-standard`: 書き換えの基準。
- `prj-0001:pjr-4ttg-kata-frontmatter-table-standard`: 手本の書き換え元。
