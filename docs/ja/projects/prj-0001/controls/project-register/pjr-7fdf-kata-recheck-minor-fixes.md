---
specdojo:
  id: prj-0001:pjr-7fdf-kata-recheck-minor-fixes
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: easy
  owner: ARC
  registered_at: "2026-12-28T11:21:47Z"
  completed_at: "2026-12-28T17:35:14Z"
  conclusion: 見本とカタログの雛形の 2 件を直し、図の見本は主の型の見本を足すときに回した。0.23.0 に入る。
  derived_from:
    - PJR-P6D6
---

# PJR-7FDF 型 18 種の確かめで残った気づき 3 件を直す

## 1. 概要

進捗報告の sample の根拠 ID、カタログの雛形の cnd の名前、Mermaid の CDFD の完成例の 3 件を直す。入れる版は 0.23.0 以降。

## 2. 入力

- 直す場所と案は、PJR-P6D6 の対応結果の「直すことの一覧」の 3 件

## 3. 完了条件

- 3 件が案に沿って直っている。見送るものは、理由と見送り先を対応結果に書いてある
- 確定済み（`ready`）の型は、該当の箇所だけを直す
- 英語版を同じ内容に直し、翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                        | 担当 | 状態 | メモ                             |
| --- | ------------------------------------------- | ---- | ---- | -------------------------------- |
| 1   | 進捗報告の sample の根拠 ID を直す（日英）  | ARC  | done | 内容の側を成果物の完了に直した   |
| 2   | カタログの雛形の `cnd` の名前を直す（日英） | ARC  | done | 参照するテストも直した           |
| 3   | Mermaid の CDFD の完成例を扱う              | ARC  | done | 見送り。理由と見送り先は対応結果 |

## 5. 対応結果

変更は specdojo-cli のリポジトリで、パスはその最上位からの相対である。

- `docs/ja/specdojo/samples/pr-sample.md` と英語版: 完了事項の 2 件目を「欠品の日次記録の手順を確定した」に直し、根拠 ID（タスク `T-LAUNCH-opr-stockout-record-010`）で確かめられる内容にした。日々の記録の結果（欠品 9 回）は削った。英語版の翻訳元のハッシュを更新した。
- `docs/ja/specdojo/templates/dct-architecture-template.yaml` と英語版: `cnd-_CONTAINER_` を `cnd-_CONTEXT_NAME_` に変え、`note` を `cxd` と同じ「対象システム・文脈名の略称」にした。`cpd` の `depends_on` と `tests/src/catalog/catalog-sizes.test.ts` も合わせた。
- Mermaid の CDFD の完成例は見送る。案は「主の型の sample を足すときに入れる」であり、今回は足す sample が無い。今ある D2 の sample に Mermaid の図を併記すると、同じ図が二重になる。見送り先は、CDFD の主の型（`cdfd`・`cdfd-uc`・`cdfd-overview`）の sample を次に足す作業で、その作業はまだ起票していない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-p6d6-kata-pre-confirm-recheck]]: 3 件の場所と案（「直すことの一覧」）
