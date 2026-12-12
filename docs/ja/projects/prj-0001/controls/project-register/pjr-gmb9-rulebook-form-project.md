---
specdojo:
  id: prj-0001:pjr-gmb9-rulebook-form-project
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
  registered_at: "2026-12-12T17:01:33Z"
  completed_at: "2026-12-12T17:58:06Z"
  conclusion: 対象の rulebook を標準の章の名前・推奨 Frontmatter 項目の表・禁止事項の表にそろえた（cli feature/kata）。置き場の判断が要る残りは後続の todo で扱う
  derived_from:
    - PJR-5W18
  depends_on:
    - PJR-4TTG
  commit_type: docs
---

# PJR-GMB9 rulebook の章の形をそろえる（プロジェクト定義・計画の 13 件）

## 1. 概要

rulebook-authoring-standard の章の名前・推奨 Frontmatter 項目の表・禁止事項の表に合わせて、プロジェクト定義・計画の rulebook 13 件を書き換える（中身は変えない）

## 2. 入力

- 対象（各 docs/ja/specdojo/rulebooks/`<name>-rulebook.md`）: prj-assumptions-constraints-dependencies・prj-charter・prj-comparison-of-alternatives・prj-issues-and-approach・prj-overview・prj-scope・prj-stakeholder-register・prj-success-criteria-and-acceptance-criteria・sac・sch・tml・mip-index・mtp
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
| 1   | 入力の rulebook を標準の形に書き換える | DEV                   | done | 13 件を書き換え、整形と `lint:md`・`lint:fm` を確認                                                                                                                 |
| 2   | 差分と検査での確かめと close           | specdojo-orchestrator | done | 形の機械的な照合、対象外のファイルの変更なし、validate:schema・lint:fm・markdownlint の通過を確かめた（2026-12-13）。章の中の置き場の判断が要る残りは後続の todo へ |

## 5. 対応結果

### 5.1. 実施内容

cli の worktree で、次の 13 件の `docs/ja/specdojo/rulebooks/<name>-rulebook.md` を書き換えた。中身は変えず、形だけをそろえた。

- 対象: `prj-assumptions-constraints-dependencies`・`prj-charter`・`prj-comparison-of-alternatives`・`prj-issues-and-approach`・`prj-overview`・`prj-scope`・`prj-stakeholder-register`・`prj-success-criteria-and-acceptance-criteria`・`sac`・`sch`・`tml`・`mip-index`・`mtp`
- 推奨 Frontmatter 項目: 冒頭 1 文に標準とスキーマを正本とする旨を置き、表（項目・値・必須・説明）の行を `type`・`rulebook`・任意の項目に絞った。`prj-charter`・`prj-overview`・`prj-scope` の小節（設定内容・推奨ルール）は 1 つの章にまとめ、`id`・`status` の行は共通の項目のため外した。
- 章の名前: `prj-charter`・`prj-issues-and-approach`・`prj-scope`・`sch`・`tml` の「本文構成（標準テンプレ）」を「本文要件」に変えた。
- 禁止事項: 表の見出しを「禁止事項・理由」にそろえた。`sch`・`tml` は箇条書きを表にした。
- 整形は `npx prettier --write`、検査は cli で `npm run lint:md`・`npm run lint:fm` が通った。`npm run validate:schema` はオーケストレーターが流す。

### 5.2. 推奨 Frontmatter 項目の章が無い rulebook

章を足していない。`sch`・`tml` の 2 件が該当する。

### 5.3. 理由を起こせず `-` とした禁止事項

既存の記述に理由が無く、推測で書かなかった。

- `sch`: 「`depends_on` を省略する」「`pm-roles.yaml` に存在しない Role code を `owner` に書く」「`scope.catalogs[].path` に相対パスを使う」「intent の欠落などを暫定値で補って strategy を生成する」
- `tml`: 「`depends_on` を省略する」「`tracks[]` に定義されていない track id を `depends_on` に書く」「`depends_on` の向きと `order` の大小を矛盾させる」「`tml-index.yaml` を複数置く、または分割する」「`dashboard build` の生成物を直接編集する」

### 5.4. 既存の記述と schema の食い違い

見つけていない（schema との照合は行っていない）。

### 5.5. 章名を参照している他の文書

変えていない。

- `docs/ja/specdojo/standards/sample-authoring-standard.md` の「対応 rulebook の `本文構成（標準テンプレ）` に従い」は、5 件で章名が「本文要件」に変わったため食い違う。
- 過去の plan・result にも同じ章名の記述がある。履歴のため対象外とする。
- 13 件の rulebook の中の自己参照は無かった。

### 5.6. CHANGELOG に書く事項

なし（利用者への影響は無い。rulebook の章の形の整理のみ）。

### 5.7. 申し送り

- `prj-issues-and-approach` の推奨 Frontmatter 項目の章には、記述例の YAML ブロックを残した（中身を変えないため）。
- `sac` の `based_on` は必須のため、表でも必須（○）にした。

## 6. 関連ドキュメント

- [[specdojo:rulebook-authoring-standard|Rulebook 記述標準]]
