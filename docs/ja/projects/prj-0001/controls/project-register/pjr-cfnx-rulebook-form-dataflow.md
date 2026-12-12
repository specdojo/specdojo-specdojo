---
specdojo:
  id: prj-0001:pjr-cfnx-rulebook-form-dataflow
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
  registered_at: "2026-12-12T16:59:46Z"
  completed_at: "2026-12-12T17:56:05Z"
  conclusion: 対象の rulebook を標準の章の名前・推奨 Frontmatter 項目の表・禁止事項の表にそろえた（cli feature/kata）。置き場の判断が要る残りは後続の todo で扱う
  derived_from:
    - PJR-5W18
  depends_on:
    - PJR-4TTG
  commit_type: docs
---

# PJR-CFNX rulebook の章の形をそろえる（データフロー・データの 14 件）

## 1. 概要

rulebook-authoring-standard の章の名前・推奨 Frontmatter 項目の表・禁止事項の表に合わせて、データフロー・データの rulebook 14 件を書き換える（中身は変えない）

## 2. 入力

- 対象（各 docs/ja/specdojo/rulebooks/`<name>-rulebook.md`）: cdfd・cdfd-uc・cdfd-overview・cdfd-mermaid・cdfd-mermaid-sequence・cdfd-d2-sequence・cdsd・stsd・stsd-mermaid・dct-index・dct・dmd-index・dmd・dss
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
| 1   | 入力の rulebook を標準の形に書き換える | DEV                   | done | 14 件を確認し 13 件を書き換えた（dct-index は変更なし）                                                                                                             |
| 2   | 差分と検査での確かめと close           | specdojo-orchestrator | done | 形の機械的な照合、対象外のファイルの変更なし、validate:schema・lint:fm・markdownlint の通過を確かめた（2026-12-13）。章の中の置き場の判断が要る残りは後続の todo へ |

## 5. 対応結果

### 5.1. 実施内容

`cli/docs/ja/specdojo/rulebooks/` の 13 件を書き換えた。中身は移しただけで、値・関係・禁止の内容は変えていない。

- 推奨 Frontmatter 項目を「項目・値・必須・説明」の表にした（共通の `id`・`status` などは表から外し、メタ情報標準と schema の参照の 1 文にした）: `cdfd`・`cdfd-uc`・`cdfd-overview`・`cdsd`・`stsd`・`dmd-index`・`dmd`・`dss`
- 独立 YAML の型 `dct` は、`推奨メタ項目` を `推奨 Frontmatter 項目` に改名し、固有の必須キー（`project_id`・`domain` など）を残して列を直した。
- 記法の型 `stsd-mermaid` は表を置かず 1 文にした。`cdfd-mermaid`・`cdfd-mermaid-sequence`・`cdfd-d2-sequence` は既に 1 文だったため変更なし。
- 章名 `本文構成（標準テンプレ）` を `本文要件` に改名した: `dct`・`cdfd-mermaid`・`cdfd-mermaid-sequence`・`cdfd-d2-sequence`。同じ rulebook 内の参照も合わせた（`cdfd-mermaid-sequence` から `cdfd-d2-sequence` への参照を含む）。
- 禁止事項を「禁止事項・理由」の表にした: `cdfd`・`cdfd-uc`・`cdsd`・`stsd`・`stsd-mermaid`・`dmd-index`。表だった `cdfd-overview`・`cdfd-mermaid`・`cdfd-mermaid-sequence`・`cdfd-d2-sequence` は `<!-- prettier-ignore -->` を外した。`dct`・`dmd`・`dss`・`dct-index` は既に表で、変更していない。

### 5.2. 推奨 Frontmatter 項目の章が無い rulebook

- `dct-index`（章を足さず変更なし。独立 YAML の型で、本文要件の「ルート項目」の表がメタ情報を扱っている）

### 5.3. 理由を既存の記述から起こせず `-` とした行

- `cdfd`: 「「プロセス領域」で定めた文書の単位・所属の規定に反する」「物理テーブル・カラム・SQL・実装クラス・詳細 API を概念フローに書く」「「概念データフロー」で定めた内部フロー・委譲境界の規定に反する」
- `cdfd-uc`: 「名称・ID・区分の規定に反する」「引き渡し ID・引き渡しの表・概念データフロー／例外時の戻りの図の規定」「Orchestrator と担当ロールの規定」。最終行は状態の複製にだけ理由を書き、物理名・実装・画面操作の記載には理由がない
- `cdsd`: 4 行のうち 3 行（略語・物理名だけの表記、未記載の除外・未決の確定扱い、派生と正本の混同）
- `stsd`: 7 行のうち 4 行（実装識別子の状態名、物理テーブル等の業務状態化、遷移ラベルの省略、図と表の別章分け）
- `stsd-mermaid`: 9 行のうち 6 行（画面ページ間の移動、実装条件式、enum 値だけの状態名、複合状態、初期点の省略と `state_id` の重複、分割図での表示名・`state_id` の変更）
- `dmd-index`: 「対象/非対象・対応DMDの導線、`run_id` 規約、検証共通方針を欠落させる」
- 上のほかの行は、同じ rulebook の既存の記述（正本の定め、一ノード一業務目的など）から短く起こした。_ASSUMPTION_: 理由の言い換えは各 rulebook の全体方針の文に基づき、新しい根拠は足していない。

### 5.4. 既存の記述と schema の食い違い

- 確認できた食い違いはない。`dct` の推奨 Frontmatter 項目は `id`・`status` の行を外した。`dct.schema.yaml` との照合は親の `validate:schema` で行う。

### 5.5. ほかの文書の章名参照

- 今回の対象の章名を名前で参照するほかの文書は見つからなかった。`sample-authoring-standard.md` など `本文構成（標準テンプレ）` に触れる文書は残るが、対象外の rulebook や一般論の記述である。

### 5.6. CHANGELOG に書く事項

- 区分: なし
- 文案: なし（rulebook の書式の変更で、利用者の使い方に影響しない）。

## 6. 関連ドキュメント

- [[specdojo:rulebook-authoring-standard|Rulebook 記述標準]]
- [[prj-0001:pjr-4ttg-kata-frontmatter-table-standard]]
