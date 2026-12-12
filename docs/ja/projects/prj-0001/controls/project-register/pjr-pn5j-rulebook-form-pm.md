---
specdojo:
  id: prj-0001:pjr-pn5j-rulebook-form-pm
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
  registered_at: "2026-12-12T17:00:40Z"
  completed_at: "2026-12-12T17:57:35Z"
  conclusion: 対象の rulebook を標準の章の名前・推奨 Frontmatter 項目の表・禁止事項の表にそろえた（cli feature/kata）。置き場の判断が要る残りは後続の todo で扱う
  derived_from:
    - PJR-5W18
  depends_on:
    - PJR-4TTG
  commit_type: docs
---

# PJR-PN5J rulebook の章の形をそろえる（プロジェクト管理の 13 件）

## 1. 概要

rulebook-authoring-standard の章の名前・推奨 Frontmatter 項目の表・禁止事項の表に合わせて、プロジェクト管理の rulebook 13 件を書き換える（中身は変えない）

## 2. 入力

- 対象（各 docs/ja/specdojo/rulebooks/`<name>-rulebook.md`）: pm-change-request-log・pm-communication-plan・pm-issue-log・pm-members・pm-orchestrator-playbook・pm-organization・pm-plan・pm-quality-management-plan・pm-raci・pm-risk-register・pm-roles・pjr・pr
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
| 1   | 入力の rulebook を標準の形に書き換える | DEV                   | done | cli の 13 件を書き換え済み                                                                                                                                          |
| 2   | 差分と検査での確かめと close           | specdojo-orchestrator | done | 形の機械的な照合、対象外のファイルの変更なし、validate:schema・lint:fm・markdownlint の通過を確かめた（2026-12-13）。章の中の置き場の判断が要る残りは後続の todo へ |

## 5. 対応結果

### 5.1. 実施内容

cli の `docs/ja/specdojo/rulebooks/` の 13 件を書き換えた（中身は変えていない）。

- 推奨 Frontmatter 項目の章を、冒頭 1 文（共通項目は標準と schema が正本）と「項目・値・必須・説明」の表に統一した。Markdown の型は `type`・`rulebook`・任意項目の行だけにした。`pm-members`・`pm-roles` は独立 YAML のため、章名を `推奨 Frontmatter 項目` に直し、固有の必須キーを表に残した。
- `本文構成（標準テンプレ）` を `本文要件` に改めた（`pjr`・`pm-change-request-log`・`pm-communication-plan`）。`pjr` 内の参照も合わせた。
- 禁止事項が箇条書きだった `pjr`・`pm-roles`・`pr` を「禁止事項・理由」の表にした。

### 5.2. 理由を起こせなかった禁止事項の行

既存の記述に理由が無い行は、理由を `-` とした。

- `pjr`: 一覧と個票の同期・書き戻しを設けない／文書 ID から `<topic>` を省略しない／必須節を空欄のまま終端にしない／実行していない主体を actor にしない
- `pr`: 担当か期日のない次期予定を `ready` にしない／個人名・顧客情報・認証情報を書かない

### 5.3. 推奨 Frontmatter 項目の章が無い rulebook

章は足していない。`pr-rulebook` が該当する。

### 5.4. 食い違い・他文書の参照

- `pjr` の表から `id`・`status` の行を除き、冒頭の文に移した（共通項目を表に載せない決まりのため）。
- schema との食い違いは見つけていない（`validate:schema` は未実行）。
- `docs/ja/specdojo/standards/sample-authoring-standard.md` の 114 行目が、対応 rulebook の `本文構成（標準テンプレ）` を名前で参照している。変えずに列挙する。ほかに `sch-rulebook` など対象外の rulebook が同名の章を持つ。

### 5.5. CHANGELOG に書く事項

- 区分: Changed
- 文案: プロジェクト管理の rulebook 13 件の章の名前・推奨 Frontmatter 項目の表・禁止事項の表を rulebook 記述標準にそろえた（内容は変えていない）。

### 5.6. 確かめられなかった検査

`prettier` での表の桁そろえは、実行の承認が得られず流せなかった。親の `lint:md`・`lint:fm` で確かめる。

## 6. 関連ドキュメント

- [[specdojo:rulebook-authoring-standard]]
- [[prj-0001:pjr-index]]
