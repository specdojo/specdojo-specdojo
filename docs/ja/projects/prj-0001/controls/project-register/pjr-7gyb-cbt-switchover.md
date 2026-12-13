---
specdojo:
  id: prj-0001:pjr-7gyb-cbt-switchover
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: decided
  priority: high
  owner: PO
  registered_at: "2026-12-13T18:34:18Z"
  completed_at: "2026-12-13T22:18:22Z"
  conclusion: "案 A: 13 種類を deprecated にし、カタログと文書の参照を CBT の型へ切り替える。test-docs generate は今の形で残し、作り直しは別の todo"
  derived_from:
    - PJR-ZQB8
---

# PJR-7GYB Contract-Based Testing への切り替えで、今の試験の型 13 種類と test-docs generate をどう扱うか

## 1. 背景

2026-12-14 未明に、Contract-Based Testing の 5 種類の型（cbt-policy・cbt-contracts・cbt-consistency・cbt-smoke・cbt-test-code）の rulebook・sample・recipe・template が cli develop にそろい、型の grade は 20 文書すべて pass になった（major なし、`status: draft`）。epic PJR-ZQB8 の完了の判断の基準のうち、残るのは「参照元が新しい型に合っている」と「今の工程別の試験の型 13 種類が deprecated になっている」の 2 つである。

今の 13 種類（tsp-index・utc-index・utc・itc-index・itc・stc-index・stc・etc-index・etc・atc-index・atc・trc-requirements-to-tests・imp-test）は、文書だけでなく次からも参照されている。

- cli の `test-docs generate`（experimental）: テストのレポートと tag から `<level>-<term>` の文書（utc・itc など）と `trc-requirements-to-tests` を生成し、その章と列は今の rulebook に従う（`src/test-docs/render.ts`・`tags.ts`、テスト `tests/src/test-docs/generate.test.ts`）。
- 成果物カタログの雛形 `dct-test-specs-template.yaml` と、prj-0001 の `dct-test-specs.yaml`・`dct-impact-analysis.yaml`: 試験の成果物を今の 13 種類で宣言している。
- 文書: `deliverables-reference.md`・`command-reference.md`・`document-metadata-standard.md`・`pm-review-viewpoints.yaml`、sac・imp・nfr の sample の参照、prj-0001 の schedule（kata-wave-3・kata-review-all・sch-milestones）。

`test-docs generate` を新しい型に合わせるかどうかは、生成する文書の形（対象別の文書をやめ、契約一覧とレポートを正本にするか）に関わり、オーケストレーターだけでは決められない。

## 2. 入力

- PJR-ZQB8 の完了の判断の基準: 参照元が新しい型に合っている・今の 13 種類が deprecated になっている
- PJR-878A（2026-12-13、indie 承認）で工程別の 13 種類を 5 種類ほどへ組み直すと決めた。PJR-ABY4 の 13 種類は ready に上げない

## 3. 検討した選択肢

| 案  | 内容                                                                                                                                                                                                  | 利点                                                                            | 欠点                                                                    |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| A   | 13 種類を deprecated にし、カタログの雛形と文書の参照を新しい型へ切り替える。`test-docs generate` は今の形のまま experimental で残し、deprecated の型に従うと明記する。生成の作り直しは別の項目にする | 型の切り替えがすぐ終わり、0.18.0 で新しい型を案内できる。コードの変更が要らない | `test-docs generate` が deprecated の型に従う期間が残る                 |
| B   | A に加え、`test-docs generate` を新しい型に合わせて作り直す（対象別の文書をやめ、契約一覧の行とレポートの結果を突き合わせるトレースだけを生成する、など）                                             | 型と道具が揃う。cbt-test-code の「テストコードが正本」と一致する                | 生成の形の設計が要り、src・テストの変更が大きい。epic の close が遅れる |
| C   | 13 種類は deprecated にせず並べて残し、新しい型を試験的に案内する。切り替えは 0.19.0 以降に決める                                                                                                     | 既存の利用者への影響がない                                                      | 2 系統の型が並び、どちらを使うか迷う。PJR-878A の「組み直す」と合わない |

推奨は案 A。型の切り替え（文書とカタログ）と生成の道具の作り直しは独立に進められ、新しい型は draft でも grade がすべて pass している。`test-docs generate` は experimental のため、deprecated の型に従う期間を明記すれば利用者は迷わない。生成の作り直し（案 B の部分）は、新しい型を実プロジェクトで使った結果を見て別に決めるのがよい。

## 4. 決定内容

案 A を採る。

- 今の試験の型 13 種類（tsp-index・utc-index・utc・itc-index・itc・stc-index・stc・etc-index・etc・atc-index・atc・trc-requirements-to-tests・imp-test）を deprecated にする。
- 成果物カタログ（雛形 `dct-test-specs-template.yaml`、prj-0001 の `dct-test-specs.yaml`・`dct-impact-analysis.yaml`）と文書の参照を、Contract-Based Testing の 5 種類の型へ切り替える。
- `test-docs generate`（experimental）は今の形のまま残し、deprecated の型に従うことをコマンドリファレンスに明記する。新しい型に合わせた作り直しは、別の todo で扱う。

## 5. 採択理由

- 型の切り替え（文書とカタログ）と生成の道具の作り直しは独立に進められ、新しい型は draft でも grade が 20 文書すべて pass している。
- `test-docs generate` は experimental のため、deprecated の型に従う期間を明記すれば利用者は迷わない。
- 生成の形（対象別の文書をやめるかなど）は、新しい型を実プロジェクトで使った結果を見て決めるのがよい。

## 6. 承認

- 2026-12-14、indie が推奨の案 A を承認した（オーケストレーターとの対話）。

## 7. 影響範囲とフォローアップ

| 項目       | 内容   |
| ---------- | ------ |
| 影響範囲   | _TODO_ |
| 必要な対応 | _TODO_ |
| 追跡先     | _TODO_ |

## 8. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
