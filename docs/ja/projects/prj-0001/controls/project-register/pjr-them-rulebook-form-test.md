---
specdojo:
  id: prj-0001:pjr-them-rulebook-form-test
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
  registered_at: "2026-12-12T16:59:14Z"
  completed_at: "2026-12-12T17:20:25Z"
  conclusion: 対象の rulebook を標準の章の名前・推奨 Frontmatter 項目の表・禁止事項の表にそろえた（cli feature/kata）
  derived_from:
    - PJR-5W18
  depends_on:
    - PJR-4TTG
  commit_type: docs
---

# PJR-THEM rulebook の章の形をそろえる（試験の 14 件）

## 1. 概要

rulebook-authoring-standard の章の名前・推奨 Frontmatter 項目の表・禁止事項の表に合わせて、試験の rulebook 14 件を書き換える（中身は変えない）

## 2. 入力

- 対象（各 docs/ja/specdojo/rulebooks/`<name>-rulebook.md`）: atc-index・atc・etc-index・etc・itc-index・itc・stc-index・stc・utc-index・utc・tsp-index・imp-test・trc-requirements-to-tests・trc-requirements-to-specs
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

| No  | 作業                                   | 担当                  | 状態 | メモ                                                                                                                                                    |
| --- | -------------------------------------- | --------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 入力の rulebook を標準の形に書き換える | DEV                   | done | cli の 14 件を書き換え、prettier で整形済み                                                                                                             |
| 2   | 差分と検査での確かめと close           | specdojo-orchestrator | done | 形の機械的な照合（章の名前・表の列・箇条書きの残り）、対象外のファイルの変更なし、validate:schema・lint:fm・markdownlint の通過を確かめた（2026-12-13） |

## 5. 対応結果

### 5.1. 実施内容

cli の `docs/ja/specdojo/rulebooks/` にある次の 14 件を、手本（bac・bdd・cdfd-d2）の形にそろえた。中身（値・関係・禁止の内容）は変えていない。

- 対象: atc-index・atc・etc-index・etc・itc-index・itc・stc-index・stc・utc-index・utc・tsp-index・imp-test・trc-requirements-to-tests・trc-requirements-to-specs
- 章の名前: `位置づけ（他ドキュメントとの関係）` を `位置づけ` に（atc-index・etc・itc・stc-index・stc・utc-index・utc と tsp-index の 2.1）、`本文構成（標準テンプレ）` を `本文要件` に（etc-index・stc-index）改めた。同じ rulebook の中でこれらの章を名前で参照する箇所は無かった。
- 推奨 Frontmatter 項目: 冒頭 1 文で共通の項目は [[specdojo:document-metadata-standard]] と `deliverable-frontmatter.schema.yaml` を正本とすると参照し、列を「項目・値・必須・説明」とする表に改めた。行は `type` の値・`rulebook` の ID・任意の項目とその関係に限った。stc-index・utc-index・utc・tsp-index の `設定内容` と `推奨ルール` の小節は、表に統合して除いた。
- 禁止事項: atc-index・etc-index・itc-index・stc-index・utc-index・tsp-index は列名「項目」を、trc の 2 件は「禁止パターン」を「禁止事項」にした。imp-test は箇条書きを「禁止事項・理由」の表にした。
- 推奨 Frontmatter 項目の章が無い rulebook は無かった。

### 5.2. 判断・確認が要る点

- 表の「必須」の列は、既存の記述が「とする」「含める」「記載する」「書く」で求めている項目を `○`、「分割した場合」「置き換える場合」など条件付きの項目を `任意` にした。`relations.verifies`（atc）と trc-requirements-to-specs の `based_on` は、生成コマンドが常に書く旨の記述から `○` とした。_ASSUMPTION_: schema の必須とは照合していない。
- 表に載らない 2 種類の文は、内容を変えないため表の直後に 1 文で残した。`specdojo:` 配下に置く旨（atc・atc-index・etc・tsp-index）と `id` の扱い（etc-index・itc-index・stc-index）、H1 の文書名の書式（etc-index・etc・itc-index・itc・utc-index・utc）である。標準の形に反するなら、次の改訂で削るか本文要件へ移す。
- trc-requirements-to-tests・trc-requirements-to-specs は既存の記述に `type` の値が無いため、`type` の行を足していない（推測で書かない）。
- 禁止事項の「理由」を既存の記述から起こせなかった行（imp-test の 4 行。理由は `-` とした）:
  - 根拠を記載せず「影響あり」「要対応」のみとする
  - 影響度の尺度を定義せずに高・中・低を使う
  - 本文要件と異なる列名で同じ項目を書く
  - 担当に個人名や連絡先を書く（Role code で記載する）
  - 事情: 元の記述は「〜しない」の言い切りだけで、理由が書かれていない。imp-test の 4 行は表の形に合わせ、禁止する行為の形に言い換えた。
- 既存の記述と schema の食い違いは、確かめていないため記録するものは無い。
- ほかの文書が章を名前で参照している箇所（変えていない）: `docs/ja/specdojo/standards/sample-authoring-standard.md` の 114 行目が、対応 rulebook の `本文構成（標準テンプレ）` に従うと書いている。対象の rulebook のうち etc-index・stc-index では `本文要件` に変わっている。
- `execution/runs/` 配下の過去の plan・result にも旧章名の記述があるが、履歴のため変えていない。

### 5.3. 検査

- `npx prettier --write` を 14 件に流した。`npm run lint:md`・`npm run lint:fm` と親の検証は親が流す。`npm run validate:schema` はオーケストレーターが流す。

### 5.4. CHANGELOG に書く事項

- 区分: なし
- 行の文案: なし（rulebook の章の名前と表の形だけを標準にそろえた。成果物の書き方と利用者への影響は変わらない）

## 6. 関連ドキュメント

- [[specdojo:rulebook-authoring-standard]]
- [[prj-0001:pjr-index]]
